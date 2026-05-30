package com.mediroute77.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "drivers")
@Data
@AllArgsConstructor
@NoArgsConstructor
public class Driver {

    @Id
    private String id;

    private String name;
    private int shiftStartMinutes;
    private int shiftEndMinutes;
    private int maxDrivingMinutes;
    private boolean hasPermitC;
    private boolean hasColdChainCert;
    private boolean hasAdrCert;

    @Transient
    public String getShiftStart() {
        return String.format("%02d:%02d", shiftStartMinutes / 60, shiftStartMinutes % 60);
    }

    @Transient
    public String getShiftEnd() {
        return String.format("%02d:%02d", shiftEndMinutes / 60, shiftEndMinutes % 60);
    }
}
