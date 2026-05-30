package com.mediroute77.dto;

import lombok.Data;
import java.util.List;

@Data
public class RouteDTO {
    private String vehicleId;
    private String vehicleName;
    private String driverId;
    private String driverName;
    private List<RouteStopDTO> stops;
    private double totalDistance;
    private int totalTime;
    private double totalCost;
    private double totalCo2;
    private double totalLoadKg;
    private double totalLoadLiters;
    private boolean feasible;
    private List<String> violations;
}
