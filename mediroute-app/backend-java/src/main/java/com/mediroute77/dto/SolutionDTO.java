package com.mediroute77.dto;

import lombok.Data;
import java.util.List;

@Data
public class SolutionDTO {
    private List<RouteDTO> routes;
    private double totalDistance;
    private double totalCost;
    private double totalCo2;
    private int onTimeCount;
    private int lateCount;
    private double onTimeRate;
    private int numVehiclesUsed;
    private List<String> unserved;
}
