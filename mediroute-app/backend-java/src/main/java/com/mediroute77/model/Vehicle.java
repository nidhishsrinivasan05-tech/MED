package com.mediroute77.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "vehicles")
@Data
@AllArgsConstructor
@NoArgsConstructor
public class Vehicle {

    @Id
    private String id;

    private String name;
    private double maxPayloadKg;
    private double maxVolumeLiters;
    private String coldChainCapable; // comma-separated: "NONE,COOL,FROZEN"
    private double fuelCostPerKm;
    private double co2PerKm;
    private double avgSpeedKmh;
    private double rangeKm;
    private boolean requiresPermitC;
    private boolean zfeCompliant;

    @Transient
    public boolean supportsColdChain(ColdChain required) {
        if (coldChainCapable == null) return false;
        return coldChainCapable.contains(required.name());
    }
}
