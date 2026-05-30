package com.mediroute77.controller;

import com.mediroute77.dto.DashboardStats;
import com.mediroute77.model.*;
import com.mediroute77.repository.DeliveryPointRepository;
import com.mediroute77.repository.DriverRepository;
import com.mediroute77.repository.VehicleRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api")
public class DashboardController {

    private final DeliveryPointRepository deliveryRepo;
    private final VehicleRepository vehicleRepo;
    private final DriverRepository driverRepo;

    public DashboardController(DeliveryPointRepository deliveryRepo,
                               VehicleRepository vehicleRepo,
                               DriverRepository driverRepo) {
        this.deliveryRepo = deliveryRepo;
        this.vehicleRepo = vehicleRepo;
        this.driverRepo = driverRepo;
    }

    @GetMapping("/dashboard")
    public ResponseEntity<DashboardStats> getDashboard() {
        List<DeliveryPoint> deliveries = deliveryRepo.findAll();

        DashboardStats stats = new DashboardStats();
        stats.setTotalDeliveries(deliveries.size());
        stats.setUrgentCount((int) deliveries.stream().filter(d -> d.getPriority() == Priority.URGENT).count());
        stats.setMediumCount((int) deliveries.stream().filter(d -> d.getPriority() == Priority.MEDIUM).count());
        stats.setLowCount((int) deliveries.stream().filter(d -> d.getPriority() == Priority.LOW).count());
        stats.setTotalDemandKg(deliveries.stream().mapToDouble(DeliveryPoint::getDemandKg).sum());
        stats.setTotalDemandLiters(deliveries.stream().mapToDouble(DeliveryPoint::getDemandLiters).sum());
        stats.setColdChainCount((int) deliveries.stream().filter(d -> d.getColdChain() != ColdChain.NONE).count());
        stats.setVehiclesAvailable((int) vehicleRepo.count());
        stats.setDriversAvailable((int) driverRepo.count());
        stats.setDepotLocation(new Location(48.8747, 2.6452));

        return ResponseEntity.ok(stats);
    }

    @GetMapping("/deliveries")
    public ResponseEntity<List<DeliveryPoint>> getDeliveries() {
        return ResponseEntity.ok(deliveryRepo.findAll());
    }

    @GetMapping("/vehicles")
    public ResponseEntity<List<Vehicle>> getVehicles() {
        return ResponseEntity.ok(vehicleRepo.findAll());
    }

    @GetMapping("/drivers")
    public ResponseEntity<List<Driver>> getDrivers() {
        return ResponseEntity.ok(driverRepo.findAll());
    }

    @GetMapping("/health")
    public ResponseEntity<?> health() {
        return ResponseEntity.ok(java.util.Map.of(
                "status", "healthy",
                "version", "2.0.0",
                "service", "MediRoute77"
        ));
    }
}
