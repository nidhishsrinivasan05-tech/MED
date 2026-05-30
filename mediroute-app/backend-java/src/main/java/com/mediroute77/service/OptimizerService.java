package com.mediroute77.service;

import com.mediroute77.dto.OptimizeResponse;
import com.mediroute77.dto.RouteDTO;
import com.mediroute77.dto.RouteStopDTO;
import com.mediroute77.dto.SolutionDTO;
import com.mediroute77.model.*;
import com.mediroute77.repository.DeliveryPointRepository;
import com.mediroute77.repository.DriverRepository;
import com.mediroute77.repository.VehicleRepository;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Service;

import java.util.*;
import java.util.stream.Collectors;

/**
 * Core optimization service implementing naive (greedy + nearest neighbor)
 * and advanced (genetic algorithm + 2-opt) solvers.
 */
@Service
public class OptimizerService {

    private final DeliveryPointRepository deliveryRepo;
    private final VehicleRepository vehicleRepo;
    private final DriverRepository driverRepo;
    private final DistanceService distanceService;

    // Depot location (ZA Les Bordes, Brou-sur-Chantereine)
    private static final Location DEPOT = new Location(48.8747, 2.6452);

    public OptimizerService(DeliveryPointRepository deliveryRepo,
                            VehicleRepository vehicleRepo,
                            DriverRepository driverRepo,
                            DistanceService distanceService) {
        this.deliveryRepo = deliveryRepo;
        this.vehicleRepo = vehicleRepo;
        this.driverRepo = driverRepo;
        this.distanceService = distanceService;
    }

    @Cacheable(value = "optimization", key = "#mode")
    public OptimizeResponse optimize(String mode) {
        List<DeliveryPoint> deliveries = deliveryRepo.findAll();
        List<Vehicle> vehicles = vehicleRepo.findAll();
        List<Driver> drivers = driverRepo.findAll();

        OptimizeResponse response = new OptimizeResponse();

        if ("naive".equals(mode) || "both".equals(mode)) {
            long start = System.currentTimeMillis();
            SolutionDTO naive = solveNaive(deliveries, vehicles, drivers);
            response.setNaive(naive);
            response.setSolveTimeNaiveMs(System.currentTimeMillis() - start);
        }

        if ("advanced".equals(mode) || "both".equals(mode)) {
            long start = System.currentTimeMillis();
            SolutionDTO advanced = solveAdvanced(deliveries, vehicles, drivers);
            response.setAdvanced(advanced);
            response.setSolveTimeAdvancedMs(System.currentTimeMillis() - start);
        }

        // Calculate improvements
        if (response.getNaive() != null && response.getAdvanced() != null
                && response.getNaive().getTotalDistance() > 0) {
            double nd = response.getNaive().getTotalDistance();
            double ad = response.getAdvanced().getTotalDistance();
            response.setImprovementDistancePct(Math.round((nd - ad) / nd * 1000.0) / 10.0);
            double nc = response.getNaive().getTotalCost();
            double ac = response.getAdvanced().getTotalCost();
            response.setImprovementCostPct(Math.round((nc - ac) / nc * 1000.0) / 10.0);
            double nco2 = response.getNaive().getTotalCo2();
            double aco2 = response.getAdvanced().getTotalCo2();
            if (nco2 > 0) {
                response.setImprovementCo2Pct(Math.round((nco2 - aco2) / nco2 * 1000.0) / 10.0);
            }
        }

        return response;
    }

    // --- Naive Solver ---

    private SolutionDTO solveNaive(List<DeliveryPoint> deliveries, List<Vehicle> vehicles, List<Driver> drivers) {
        // Phase 1: Greedy assignment
        List<DeliveryPoint> sorted = deliveries.stream()
                .sorted(Comparator.comparingInt((DeliveryPoint d) -> -d.getPriority().getWeight())
                        .thenComparingInt(d -> d.getWindowCloseMinutes() - d.getWindowOpenMinutes()))
                .collect(Collectors.toList());

        Map<String, Double> remainingKg = new HashMap<>();
        Map<String, Double> remainingL = new HashMap<>();
        vehicles.forEach(v -> {
            remainingKg.put(v.getId(), v.getMaxPayloadKg());
            remainingL.put(v.getId(), v.getMaxVolumeLiters());
        });

        // Key: vehicleId_driverId -> list of deliveries
        Map<String, List<DeliveryPoint>> assignments = new LinkedHashMap<>();
        Map<String, Vehicle> vehicleMap = vehicles.stream().collect(Collectors.toMap(Vehicle::getId, v -> v));
        Map<String, Driver> driverMap = drivers.stream().collect(Collectors.toMap(Driver::getId, d -> d));

        for (DeliveryPoint dp : sorted) {
            boolean assigned = false;
            for (Vehicle v : vehicles) {
                if (!v.supportsColdChain(dp.getColdChain())) continue;
                if (dp.getDemandKg() > remainingKg.get(v.getId())) continue;
                if (dp.getDemandLiters() > remainingL.get(v.getId())) continue;

                for (Driver d : drivers) {
                    if (v.isRequiresPermitC() && !d.isHasPermitC()) continue;
                    if (dp.getColdChain() != ColdChain.NONE && !d.isHasColdChainCert()) continue;
                    if (d.getShiftEndMinutes() < dp.getWindowOpenMinutes()) continue;

                    String key = v.getId() + "_" + d.getId();
                    assignments.computeIfAbsent(key, k -> new ArrayList<>()).add(dp);
                    remainingKg.put(v.getId(), remainingKg.get(v.getId()) - dp.getDemandKg());
                    remainingL.put(v.getId(), remainingL.get(v.getId()) - dp.getDemandLiters());
                    assigned = true;
                    break;
                }
                if (assigned) break;
            }
        }

        // Phase 2: Nearest neighbor route construction
        SolutionDTO solution = new SolutionDTO();
        List<RouteDTO> routes = new ArrayList<>();
        double totalDist = 0, totalCost = 0, totalCo2 = 0;
        int onTime = 0, late = 0;

        for (Map.Entry<String, List<DeliveryPoint>> entry : assignments.entrySet()) {
            String[] ids = entry.getKey().split("_");
            Vehicle vehicle = vehicleMap.get(ids[0]);
            Driver driver = driverMap.get(ids[1]);
            List<DeliveryPoint> dps = entry.getValue();

            RouteDTO route = buildNearestNeighborRoute(dps, vehicle, driver);
            routes.add(route);
            totalDist += route.getTotalDistance();
            totalCost += route.getTotalCost();
            totalCo2 += route.getTotalCo2();
            for (RouteStopDTO stop : route.getStops()) {
                if (stop.getLateness() == 0) onTime++;
                else late++;
            }
        }

        solution.setRoutes(routes);
        solution.setTotalDistance(Math.round(totalDist * 100.0) / 100.0);
        solution.setTotalCost(Math.round(totalCost * 100.0) / 100.0);
        solution.setTotalCo2(Math.round(totalCo2 * 10.0) / 10.0);
        solution.setOnTimeCount(onTime);
        solution.setLateCount(late);
        solution.setOnTimeRate(onTime + late > 0 ? Math.round((double) onTime / (onTime + late) * 10000.0) / 10000.0 : 0);
        solution.setNumVehiclesUsed((int) routes.stream().filter(r -> !r.getStops().isEmpty()).count());
        return solution;
    }

    private RouteDTO buildNearestNeighborRoute(List<DeliveryPoint> deliveries, Vehicle vehicle, Driver driver) {
        RouteDTO route = new RouteDTO();
        route.setVehicleId(vehicle.getId());
        route.setVehicleName(vehicle.getName());
        route.setDriverId(driver.getId());
        route.setDriverName(driver.getName());
        route.setFeasible(true);
        route.setViolations(new ArrayList<>());

        if (deliveries.isEmpty()) {
            route.setStops(new ArrayList<>());
            return route;
        }

        List<DeliveryPoint> unvisited = new ArrayList<>(deliveries);
        Location currentLoc = DEPOT;
        int currentTime = driver.getShiftStartMinutes();
        double cumulDist = 0;
        List<RouteStopDTO> stops = new ArrayList<>();

        while (!unvisited.isEmpty()) {
            DeliveryPoint best = null;
            double bestDist = Double.MAX_VALUE;

            for (DeliveryPoint dp : unvisited) {
                double dist = distanceService.roadDistanceKm(currentLoc, dp.getLocation());
                double effective = dist;
                if (dp.getPriority() == Priority.URGENT) effective *= 0.7;
                else if (dp.getPriority() == Priority.MEDIUM) effective *= 0.85;
                if (effective < bestDist) {
                    bestDist = effective;
                    best = dp;
                }
            }

            double actualDist = distanceService.roadDistanceKm(currentLoc, best.getLocation());
            int travelTime = distanceService.travelTimeMinutes(actualDist, vehicle.getAvgSpeedKmh());
            int arrivalTime = currentTime + travelTime;

            int waiting = 0, lateness = 0;
            if (arrivalTime < best.getWindowOpenMinutes()) {
                waiting = best.getWindowOpenMinutes() - arrivalTime;
                arrivalTime = best.getWindowOpenMinutes();
            } else if (arrivalTime > best.getWindowCloseMinutes()) {
                lateness = arrivalTime - best.getWindowCloseMinutes();
            }

            cumulDist += actualDist;
            int departureTime = arrivalTime + best.getServiceTime();

            RouteStopDTO stop = new RouteStopDTO();
            stop.setDeliveryId(best.getId());
            stop.setDeliveryName(best.getName());
            stop.setLocation(best.getLocation());
            stop.setPriority(best.getPriority().name());
            stop.setArrivalTime(formatTime(arrivalTime));
            stop.setDepartureTime(formatTime(departureTime));
            stop.setWaitingTime(waiting);
            stop.setLateness(lateness);
            stop.setCumulativeDistance(Math.round(cumulDist * 100.0) / 100.0);
            stops.add(stop);

            currentLoc = best.getLocation();
            currentTime = departureTime;
            unvisited.remove(best);
        }

        // Return to depot
        double returnDist = distanceService.roadDistanceKm(currentLoc, DEPOT);
        cumulDist += returnDist;

        route.setStops(stops);
        route.setTotalDistance(Math.round(cumulDist * 100.0) / 100.0);
        route.setTotalTime(currentTime - driver.getShiftStartMinutes());
        route.setTotalCost(Math.round(cumulDist * vehicle.getFuelCostPerKm() * 100.0) / 100.0);
        route.setTotalCo2(Math.round(cumulDist * vehicle.getCo2PerKm() * 10.0) / 10.0);
        route.setTotalLoadKg(deliveries.stream().mapToDouble(DeliveryPoint::getDemandKg).sum());
        route.setTotalLoadLiters(deliveries.stream().mapToDouble(DeliveryPoint::getDemandLiters).sum());

        if (currentTime > driver.getShiftEndMinutes()) {
            route.setFeasible(false);
            route.getViolations().add("Driver " + driver.getId() + " overtime");
        }

        return route;
    }

    // --- Advanced Solver (Simplified GA for Java) ---

    private SolutionDTO solveAdvanced(List<DeliveryPoint> deliveries, List<Vehicle> vehicles, List<Driver> drivers) {
        // Genetic Algorithm with 2-opt local search
        int popSize = 60;
        int maxGen = 200;
        int stagnationLimit = 30;
        Random rng = new Random(42);
        int n = deliveries.size();

        // Initialize population
        List<int[]> population = new ArrayList<>();
        for (int i = 0; i < popSize; i++) {
            int[] perm = new int[n];
            for (int j = 0; j < n; j++) perm[j] = j;
            shuffle(perm, rng);
            population.add(perm);
        }

        double[] fitness = new double[popSize];
        int[] bestEver = population.get(0).clone();
        double bestFitness = Double.MAX_VALUE;
        int stagnation = 0;

        for (int gen = 0; gen < maxGen; gen++) {
            // Evaluate
            for (int i = 0; i < popSize; i++) {
                fitness[i] = evaluatePermutation(population.get(i), deliveries, vehicles, drivers);
            }

            // Track best
            for (int i = 0; i < popSize; i++) {
                if (fitness[i] < bestFitness) {
                    bestFitness = fitness[i];
                    bestEver = population.get(i).clone();
                    stagnation = 0;
                }
            }
            stagnation++;
            if (stagnation >= stagnationLimit) break;

            // Selection + crossover + mutation
            List<int[]> newPop = new ArrayList<>();
            newPop.add(bestEver.clone()); // elitism

            while (newPop.size() < popSize) {
                int[] p1 = tournamentSelect(population, fitness, rng);
                int[] p2 = tournamentSelect(population, fitness, rng);
                int[] child = orderCrossover(p1, p2, rng);
                mutate(child, rng);
                newPop.add(child);
            }
            population = newPop;
        }

        // Apply 2-opt to best
        bestEver = twoOpt(bestEver, deliveries);

        // Decode best permutation into solution
        return decodeSolution(bestEver, deliveries, vehicles, drivers);
    }

    private double evaluatePermutation(int[] perm, List<DeliveryPoint> deliveries,
                                       List<Vehicle> vehicles, List<Driver> drivers) {
        // Simple evaluation: total route distance for the permutation
        double totalDist = 0;
        Location prev = DEPOT;
        for (int idx : perm) {
            Location loc = deliveries.get(idx).getLocation();
            totalDist += distanceService.roadDistanceKm(prev, loc);
            prev = loc;
        }
        totalDist += distanceService.roadDistanceKm(prev, DEPOT);

        // Penalty for time window violations
        double penalty = 0;
        int currentTime = 390; // 06:30
        prev = DEPOT;
        for (int idx : perm) {
            DeliveryPoint dp = deliveries.get(idx);
            double dist = distanceService.roadDistanceKm(prev, dp.getLocation());
            int travel = distanceService.travelTimeMinutes(dist, 36.0);
            currentTime += travel;
            if (currentTime > dp.getWindowCloseMinutes()) {
                int late = currentTime - dp.getWindowCloseMinutes();
                penalty += late * (dp.getPriority() == Priority.URGENT ? 10 : 3);
            } else if (currentTime < dp.getWindowOpenMinutes()) {
                currentTime = dp.getWindowOpenMinutes();
            }
            currentTime += dp.getServiceTime();
            prev = dp.getLocation();
        }

        return totalDist + penalty * 0.5;
    }

    private int[] tournamentSelect(List<int[]> pop, double[] fitness, Random rng) {
        int a = rng.nextInt(pop.size());
        int b = rng.nextInt(pop.size());
        int c = rng.nextInt(pop.size());
        int best = a;
        if (fitness[b] < fitness[best]) best = b;
        if (fitness[c] < fitness[best]) best = c;
        return pop.get(best).clone();
    }

    private int[] orderCrossover(int[] p1, int[] p2, Random rng) {
        int n = p1.length;
        int i = rng.nextInt(n);
        int j = rng.nextInt(n);
        if (i > j) { int tmp = i; i = j; j = tmp; }

        int[] child = new int[n];
        Arrays.fill(child, -1);
        Set<Integer> used = new HashSet<>();
        for (int k = i; k <= j; k++) {
            child[k] = p1[k];
            used.add(p1[k]);
        }
        int pos = (j + 1) % n;
        for (int k = 0; k < n; k++) {
            int idx = (j + 1 + k) % n;
            if (!used.contains(p2[idx])) {
                child[pos] = p2[idx];
                pos = (pos + 1) % n;
            }
        }
        return child;
    }

    private void mutate(int[] perm, Random rng) {
        if (rng.nextDouble() > 0.2) return;
        int n = perm.length;
        int i = rng.nextInt(n);
        int j = rng.nextInt(n);
        int tmp = perm[i];
        perm[i] = perm[j];
        perm[j] = tmp;
    }

    private int[] twoOpt(int[] perm, List<DeliveryPoint> deliveries) {
        int n = perm.length;
        boolean improved = true;
        while (improved) {
            improved = false;
            for (int i = 0; i < n - 1; i++) {
                for (int j = i + 1; j < n; j++) {
                    double oldDist = segmentDistance(perm, i, j, deliveries);
                    reverse(perm, i, j);
                    double newDist = segmentDistance(perm, i, j, deliveries);
                    if (newDist < oldDist - 0.01) {
                        improved = true;
                    } else {
                        reverse(perm, i, j); // revert
                    }
                }
            }
        }
        return perm;
    }

    private double segmentDistance(int[] perm, int i, int j, List<DeliveryPoint> deliveries) {
        double dist = 0;
        Location prev = (i == 0) ? DEPOT : deliveries.get(perm[i - 1]).getLocation();
        for (int k = i; k <= j; k++) {
            Location loc = deliveries.get(perm[k]).getLocation();
            dist += distanceService.roadDistanceKm(prev, loc);
            prev = loc;
        }
        if (j == perm.length - 1) {
            dist += distanceService.roadDistanceKm(prev, DEPOT);
        }
        return dist;
    }

    private void reverse(int[] arr, int i, int j) {
        while (i < j) {
            int tmp = arr[i]; arr[i] = arr[j]; arr[j] = tmp;
            i++; j--;
        }
    }

    private void shuffle(int[] arr, Random rng) {
        for (int i = arr.length - 1; i > 0; i--) {
            int j = rng.nextInt(i + 1);
            int tmp = arr[i]; arr[i] = arr[j]; arr[j] = tmp;
        }
    }

    private SolutionDTO decodeSolution(int[] perm, List<DeliveryPoint> deliveries,
                                       List<Vehicle> vehicles, List<Driver> drivers) {
        // Split permutation into routes based on vehicle capacity
        List<List<DeliveryPoint>> routeGroups = new ArrayList<>();
        List<DeliveryPoint> current = new ArrayList<>();
        double currentKg = 0;

        Vehicle defaultVehicle = vehicles.get(0);
        for (int idx : perm) {
            DeliveryPoint dp = deliveries.get(idx);
            if (currentKg + dp.getDemandKg() > defaultVehicle.getMaxPayloadKg() && !current.isEmpty()) {
                routeGroups.add(current);
                current = new ArrayList<>();
                currentKg = 0;
            }
            current.add(dp);
            currentKg += dp.getDemandKg();
        }
        if (!current.isEmpty()) routeGroups.add(current);

        // Build routes
        SolutionDTO solution = new SolutionDTO();
        List<RouteDTO> routes = new ArrayList<>();
        double totalDist = 0, totalCost = 0, totalCo2 = 0;
        int onTime = 0, late = 0;
        int vIdx = 0, dIdx = 0;

        for (List<DeliveryPoint> group : routeGroups) {
            Vehicle v = vehicles.get(Math.min(vIdx, vehicles.size() - 1));
            Driver d = drivers.get(Math.min(dIdx, drivers.size() - 1));
            RouteDTO route = buildNearestNeighborRoute(group, v, d);
            routes.add(route);
            totalDist += route.getTotalDistance();
            totalCost += route.getTotalCost();
            totalCo2 += route.getTotalCo2();
            for (RouteStopDTO stop : route.getStops()) {
                if (stop.getLateness() == 0) onTime++;
                else late++;
            }
            vIdx++;
            dIdx++;
        }

        solution.setRoutes(routes);
        solution.setTotalDistance(Math.round(totalDist * 100.0) / 100.0);
        solution.setTotalCost(Math.round(totalCost * 100.0) / 100.0);
        solution.setTotalCo2(Math.round(totalCo2 * 10.0) / 10.0);
        solution.setOnTimeCount(onTime);
        solution.setLateCount(late);
        solution.setOnTimeRate(onTime + late > 0 ? Math.round((double) onTime / (onTime + late) * 10000.0) / 10000.0 : 0);
        solution.setNumVehiclesUsed((int) routes.stream().filter(r -> !r.getStops().isEmpty()).count());
        return solution;
    }

    private String formatTime(int minutes) {
        return String.format("%02d:%02d", minutes / 60, minutes % 60);
    }
}
