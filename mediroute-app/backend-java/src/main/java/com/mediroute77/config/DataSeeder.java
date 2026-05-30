package com.mediroute77.config;

import com.mediroute77.model.*;
import com.mediroute77.repository.DeliveryPointRepository;
import com.mediroute77.repository.DriverRepository;
import com.mediroute77.repository.UserRepository;
import com.mediroute77.repository.VehicleRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

/**
 * Seeds the database with initial data on application startup.
 */
@Component
public class DataSeeder implements CommandLineRunner {

    private final DeliveryPointRepository deliveryRepo;
    private final VehicleRepository vehicleRepo;
    private final DriverRepository driverRepo;
    private final UserRepository userRepo;
    private final PasswordEncoder passwordEncoder;

    public DataSeeder(DeliveryPointRepository deliveryRepo, VehicleRepository vehicleRepo,
                      DriverRepository driverRepo, UserRepository userRepo, PasswordEncoder passwordEncoder) {
        this.deliveryRepo = deliveryRepo;
        this.vehicleRepo = vehicleRepo;
        this.driverRepo = driverRepo;
        this.userRepo = userRepo;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) {
        seedUsers();
        seedDeliveryPoints();
        seedVehicles();
        seedDrivers();
    }

    private void seedUsers() {
        if (userRepo.count() == 0) {
            userRepo.save(new AppUser(null, "admin", passwordEncoder.encode("mediroute2024"), "admin"));
            userRepo.save(new AppUser(null, "dispatcher", passwordEncoder.encode("dispatch77"), "dispatcher"));
        }
    }

    private void seedDeliveryPoints() {
        if (deliveryRepo.count() > 0) return;

        deliveryRepo.save(new DeliveryPoint("DP01", "CH Meaux", 48.9606, 2.8773, Priority.URGENT, 420, 540, 20, 48.0, 62.0, ColdChain.COOL));
        deliveryRepo.save(new DeliveryPoint("DP02", "Pharmacie Lagny", 48.8726, 2.7199, Priority.MEDIUM, 540, 720, 10, 12.5, 18.0, ColdChain.COOL));
        deliveryRepo.save(new DeliveryPoint("DP03", "Clinique du Bois", 48.7980, 2.6042, Priority.URGENT, 450, 570, 15, 22.0, 28.5, ColdChain.NONE));
        deliveryRepo.save(new DeliveryPoint("DP04", "EHPAD Korian", 48.8762, 2.6521, Priority.LOW, 600, 960, 12, 9.0, 14.0, ColdChain.NONE));
        deliveryRepo.save(new DeliveryPoint("DP05", "CH Coulommiers", 48.8131, 3.0807, Priority.MEDIUM, 480, 660, 25, 65.0, 85.0, ColdChain.FROZEN));
        deliveryRepo.save(new DeliveryPoint("DP06", "Pharmacie Chelles", 48.8835, 2.5972, Priority.MEDIUM, 570, 750, 8, 8.0, 11.0, ColdChain.COOL));
        deliveryRepo.save(new DeliveryPoint("DP07", "Cabinet St-Thibault", 48.8591, 2.7029, Priority.LOW, 660, 1020, 7, 4.5, 6.5, ColdChain.NONE));
        deliveryRepo.save(new DeliveryPoint("DP08", "Synlab Torcy", 48.8509, 2.6501, Priority.URGENT, 420, 510, 10, 5.5, 7.0, ColdChain.COOL));
        deliveryRepo.save(new DeliveryPoint("DP09", "Polyclinique Lagny", 48.8701, 2.7153, Priority.MEDIUM, 510, 690, 18, 31.0, 42.0, ColdChain.COOL));
        deliveryRepo.save(new DeliveryPoint("DP10", "DomusVi Noisiel", 48.8472, 2.6228, Priority.LOW, 600, 900, 10, 7.0, 10.5, ColdChain.NONE));
    }

    private void seedVehicles() {
        if (vehicleRepo.count() > 0) return;

        vehicleRepo.save(new Vehicle("VEH01", "Kangoo (Small)", 650, 750, "NONE,COOL", 0.18, 178.0, 38.0, 580, false, true));
        vehicleRepo.save(new Vehicle("VEH02", "Boxer (Medium)", 1400, 3300, "NONE,COOL,FROZEN", 0.29, 293.0, 34.0, 640, false, true));
        vehicleRepo.save(new Vehicle("VEH03", "Sprinter (Large)", 3500, 8100, "NONE,COOL,FROZEN", 0.38, 380.0, 30.0, 520, true, false));
        vehicleRepo.save(new Vehicle("VEH04", "e-Berlingo (Electric)", 800, 1050, "NONE,COOL", 0.10, 0.0, 40.0, 275, false, true));
    }

    private void seedDrivers() {
        if (driverRepo.count() > 0) return;

        driverRepo.save(new Driver("DRV01", "Karim B.", 390, 900, 540, false, true, true));
        driverRepo.save(new Driver("DRV02", "Marie-Claire O.", 420, 930, 540, true, true, false));
        driverRepo.save(new Driver("DRV03", "Thomas G.", 450, 960, 540, false, false, true));
        driverRepo.save(new Driver("DRV04", "Sandra P.", 480, 990, 480, false, true, false));
        driverRepo.save(new Driver("DRV05", "Lionel M.", 360, 870, 540, true, true, true));
    }
}
