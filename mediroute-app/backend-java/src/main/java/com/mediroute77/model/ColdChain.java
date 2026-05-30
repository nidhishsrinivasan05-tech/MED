package com.mediroute77.model;

public enum ColdChain {
    NONE(0), COOL(1), FROZEN(2);

    private final int level;

    ColdChain(int level) {
        this.level = level;
    }

    public int getLevel() {
        return level;
    }
}
