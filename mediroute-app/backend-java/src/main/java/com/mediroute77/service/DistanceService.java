package com.mediroute77.service;

import com.mediroute77.model.Location;
import org.springframework.stereotype.Service;

/**
 * Provides distance and travel time calculations using Haversine formula.
 */
@Service
public class DistanceService {

    private static final double EARTH_RADIUS_KM = 6371.0;
    private static final double ROAD_CORRECTION_FACTOR = 1.35;

    public double haversineKm(Location a, Location b) {
        double lat1 = Math.toRadians(a.getLat());
        double lon1 = Math.toRadians(a.getLon());
        double lat2 = Math.toRadians(b.getLat());
        double lon2 = Math.toRadians(b.getLon());

        double dlat = lat2 - lat1;
        double dlon = lon2 - lon1;

        double h = Math.sin(dlat / 2) * Math.sin(dlat / 2)
                + Math.cos(lat1) * Math.cos(lat2) * Math.sin(dlon / 2) * Math.sin(dlon / 2);
        double c = 2 * Math.atan2(Math.sqrt(h), Math.sqrt(1 - h));

        return EARTH_RADIUS_KM * c;
    }

    public double roadDistanceKm(Location a, Location b) {
        return haversineKm(a, b) * ROAD_CORRECTION_FACTOR;
    }

    public int travelTimeMinutes(double distanceKm, double speedKmh) {
        if (speedKmh <= 0) return 9999;
        return (int) Math.ceil((distanceKm / speedKmh) * 60);
    }
}
