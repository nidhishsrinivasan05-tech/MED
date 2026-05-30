package com.mediroute77.dto;

import com.mediroute77.model.Location;
import lombok.Data;

@Data
public class DashboardStats {
    private int totalDeliveries;
    private int urgentCount;
    private int mediumCount;
    private int lowCount;
    private double totalDemandKg;
    private double totalDemandLiters;
    private int coldChainCount;
    private int vehiclesAvailable;
    private int driversAvailable;
    private Location depotLocation;
}
