package com.mediroute77.model;

public enum Priority {
    LOW(1), MEDIUM(2), URGENT(3);

    private final int weight;

    Priority(int weight) {
        this.weight = weight;
    }

    public int getWeight() {
        return weight;
    }
}
