package com.mediroute77.dto;

import com.mediroute77.model.Location;
import lombok.Data;

@Data
public class RouteStopDTO {
    private String deliveryId;
    private String deliveryName;
    private Location location;
    private String priority;
    private String arrivalTime;
    private String departureTime;
    private int waitingTime;
    private int lateness;
    private double cumulativeDistance;
}
