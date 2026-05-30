package com.mediroute77.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "delivery_points")
@Data
@AllArgsConstructor
@NoArgsConstructor
public class DeliveryPoint {

    @Id
    private String id;

    private String name;

    private double lat;
    private double lon;

    @Enumerated(EnumType.STRING)
    private Priority priority;

    private int windowOpenMinutes;
    private int windowCloseMinutes;
    private int serviceTime;
    private double demandKg;
    private double demandLiters;

    @Enumerated(EnumType.STRING)
    private ColdChain coldChain;

    // Transient helper for time formatting
    @Transient
    public String getWindowOpen() {
        return String.format("%02d:%02d", windowOpenMinutes / 60, windowOpenMinutes % 60);
    }

    @Transient
    public String getWindowClose() {
        return String.format("%02d:%02d", windowCloseMinutes / 60, windowCloseMinutes % 60);
    }

    @Transient
    public Location getLocation() {
        return new Location(lat, lon);
    }
}
