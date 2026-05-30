-- ============================================================================
-- MediRoute77 — Database Schema (PostgreSQL / H2 compatible)
-- ============================================================================

-- Users table for authentication
CREATE TABLE IF NOT EXISTS app_users (
    id BIGSERIAL PRIMARY KEY,
    username VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(50) DEFAULT 'dispatcher',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Delivery points
CREATE TABLE IF NOT EXISTS delivery_points (
    id VARCHAR(10) PRIMARY KEY,
    name VARCHAR(200) NOT NULL,
    lat DOUBLE PRECISION NOT NULL,
    lon DOUBLE PRECISION NOT NULL,
    priority VARCHAR(10) NOT NULL CHECK (priority IN ('LOW', 'MEDIUM', 'URGENT')),
    window_open_minutes INT NOT NULL,
    window_close_minutes INT NOT NULL,
    service_time INT NOT NULL,
    demand_kg DOUBLE PRECISION NOT NULL,
    demand_liters DOUBLE PRECISION NOT NULL,
    cold_chain VARCHAR(10) NOT NULL CHECK (cold_chain IN ('NONE', 'COOL', 'FROZEN'))
);

-- Vehicles
CREATE TABLE IF NOT EXISTS vehicles (
    id VARCHAR(10) PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    max_payload_kg DOUBLE PRECISION NOT NULL,
    max_volume_liters DOUBLE PRECISION NOT NULL,
    cold_chain_capable VARCHAR(50) NOT NULL,
    fuel_cost_per_km DOUBLE PRECISION NOT NULL,
    co2_per_km DOUBLE PRECISION NOT NULL,
    avg_speed_kmh DOUBLE PRECISION NOT NULL,
    range_km DOUBLE PRECISION NOT NULL,
    requires_permit_c BOOLEAN DEFAULT FALSE,
    zfe_compliant BOOLEAN DEFAULT TRUE
);

-- Drivers
CREATE TABLE IF NOT EXISTS drivers (
    id VARCHAR(10) PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    shift_start_minutes INT NOT NULL,
    shift_end_minutes INT NOT NULL,
    max_driving_minutes INT NOT NULL,
    has_permit_c BOOLEAN DEFAULT FALSE,
    has_cold_chain_cert BOOLEAN DEFAULT FALSE,
    has_adr_cert BOOLEAN DEFAULT FALSE
);

-- Optimization history (for analytics)
CREATE TABLE IF NOT EXISTS optimization_runs (
    id BIGSERIAL PRIMARY KEY,
    run_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    mode VARCHAR(20) NOT NULL,
    naive_distance DOUBLE PRECISION,
    naive_cost DOUBLE PRECISION,
    naive_co2 DOUBLE PRECISION,
    naive_on_time_rate DOUBLE PRECISION,
    advanced_distance DOUBLE PRECISION,
    advanced_cost DOUBLE PRECISION,
    advanced_co2 DOUBLE PRECISION,
    advanced_on_time_rate DOUBLE PRECISION,
    improvement_pct DOUBLE PRECISION,
    solve_time_ms BIGINT,
    run_by VARCHAR(100)
);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_delivery_priority ON delivery_points(priority);
CREATE INDEX IF NOT EXISTS idx_delivery_cold_chain ON delivery_points(cold_chain);
CREATE INDEX IF NOT EXISTS idx_users_username ON app_users(username);

-- ============================================================================
-- SEED DATA
-- ============================================================================

-- Default users (passwords are bcrypt hashed)
-- admin / mediroute2024
-- dispatcher / dispatch77
INSERT INTO app_users (username, password, role) VALUES
    ('admin', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', 'admin'),
    ('dispatcher', '$2a$10$dXJ3SW6G7P50lGmMQgel3u/Nv.FNnVWGhBdkXGNLKnePgQOHUr2FG', 'dispatcher');

-- Delivery points
INSERT INTO delivery_points (id, name, lat, lon, priority, window_open_minutes, window_close_minutes, service_time, demand_kg, demand_liters, cold_chain) VALUES
    ('DP01', 'CH Meaux', 48.9606, 2.8773, 'URGENT', 420, 540, 20, 48.0, 62.0, 'COOL'),
    ('DP02', 'Pharmacie Lagny', 48.8726, 2.7199, 'MEDIUM', 540, 720, 10, 12.5, 18.0, 'COOL'),
    ('DP03', 'Clinique du Bois', 48.7980, 2.6042, 'URGENT', 450, 570, 15, 22.0, 28.5, 'NONE'),
    ('DP04', 'EHPAD Korian', 48.8762, 2.6521, 'LOW', 600, 960, 12, 9.0, 14.0, 'NONE'),
    ('DP05', 'CH Coulommiers', 48.8131, 3.0807, 'MEDIUM', 480, 660, 25, 65.0, 85.0, 'FROZEN'),
    ('DP06', 'Pharmacie Chelles', 48.8835, 2.5972, 'MEDIUM', 570, 750, 8, 8.0, 11.0, 'COOL'),
    ('DP07', 'Cabinet St-Thibault', 48.8591, 2.7029, 'LOW', 660, 1020, 7, 4.5, 6.5, 'NONE'),
    ('DP08', 'Synlab Torcy', 48.8509, 2.6501, 'URGENT', 420, 510, 10, 5.5, 7.0, 'COOL'),
    ('DP09', 'Polyclinique Lagny', 48.8701, 2.7153, 'MEDIUM', 510, 690, 18, 31.0, 42.0, 'COOL'),
    ('DP10', 'DomusVi Noisiel', 48.8472, 2.6228, 'LOW', 600, 900, 10, 7.0, 10.5, 'NONE');

-- Vehicles
INSERT INTO vehicles (id, name, max_payload_kg, max_volume_liters, cold_chain_capable, fuel_cost_per_km, co2_per_km, avg_speed_kmh, range_km, requires_permit_c, zfe_compliant) VALUES
    ('VEH01', 'Kangoo (Small)', 650, 750, 'NONE,COOL', 0.18, 178.0, 38.0, 580, FALSE, TRUE),
    ('VEH02', 'Boxer (Medium)', 1400, 3300, 'NONE,COOL,FROZEN', 0.29, 293.0, 34.0, 640, FALSE, TRUE),
    ('VEH03', 'Sprinter (Large)', 3500, 8100, 'NONE,COOL,FROZEN', 0.38, 380.0, 30.0, 520, TRUE, FALSE),
    ('VEH04', 'e-Berlingo (Electric)', 800, 1050, 'NONE,COOL', 0.10, 0.0, 40.0, 275, FALSE, TRUE);

-- Drivers
INSERT INTO drivers (id, name, shift_start_minutes, shift_end_minutes, max_driving_minutes, has_permit_c, has_cold_chain_cert, has_adr_cert) VALUES
    ('DRV01', 'Karim B.', 390, 900, 540, FALSE, TRUE, TRUE),
    ('DRV02', 'Marie-Claire O.', 420, 930, 540, TRUE, TRUE, FALSE),
    ('DRV03', 'Thomas G.', 450, 960, 540, FALSE, FALSE, TRUE),
    ('DRV04', 'Sandra P.', 480, 990, 480, FALSE, TRUE, FALSE),
    ('DRV05', 'Lionel M.', 360, 870, 540, TRUE, TRUE, TRUE);
