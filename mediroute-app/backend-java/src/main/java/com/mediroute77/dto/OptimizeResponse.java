package com.mediroute77.dto;

import lombok.Data;

@Data
public class OptimizeResponse {
    private SolutionDTO naive;
    private SolutionDTO advanced;
    private Long solveTimeNaiveMs;
    private Long solveTimeAdvancedMs;
    private Double improvementDistancePct;
    private Double improvementCostPct;
    private Double improvementCo2Pct;
}
