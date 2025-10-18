-- Campus Security Database Schema
-- Create tables for sensors, incidents, alerts, and analytics

-- Sensor data table for various campus sensors
CREATE TABLE IF NOT EXISTS sensors (
    id SERIAL PRIMARY KEY,
    sensor_id VARCHAR(50) UNIQUE NOT NULL,
    sensor_type VARCHAR(50) NOT NULL, -- 'camera', 'motion', 'door', 'fire', 'panic_button'
    location VARCHAR(100) NOT NULL,
    building VARCHAR(50) NOT NULL,
    floor INTEGER,
    coordinates JSONB, -- {lat, lng, x, y}
    status VARCHAR(20) DEFAULT 'active', -- 'active', 'inactive', 'maintenance'
    installed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    last_maintenance TIMESTAMP,
    metadata JSONB -- Additional sensor-specific data
);

-- Real-time sensor readings
CREATE TABLE IF NOT EXISTS sensor_readings (
    id SERIAL PRIMARY KEY,
    sensor_id VARCHAR(50) REFERENCES sensors(sensor_id),
    reading_type VARCHAR(50) NOT NULL, -- 'motion_detected', 'door_opened', 'temperature', 'smoke_level'
    value JSONB NOT NULL, -- Flexible data structure for different reading types
    confidence_score DECIMAL(3,2), -- AI confidence in reading accuracy
    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    processed BOOLEAN DEFAULT FALSE
);

-- Security incidents
CREATE TABLE IF NOT EXISTS incidents (
    id SERIAL PRIMARY KEY,
    incident_id VARCHAR(50) UNIQUE NOT NULL,
    incident_type VARCHAR(50) NOT NULL, -- 'intrusion', 'fire', 'medical', 'suspicious_activity'
    severity VARCHAR(20) NOT NULL, -- 'low', 'medium', 'high', 'critical'
    status VARCHAR(20) DEFAULT 'open', -- 'open', 'investigating', 'resolved', 'false_alarm'
    location VARCHAR(100) NOT NULL,
    building VARCHAR(50) NOT NULL,
    description TEXT,
    ai_analysis JSONB, -- AI-generated analysis and recommendations
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    resolved_at TIMESTAMP,
    assigned_to VARCHAR(100) -- Security personnel assigned
);

-- Security alerts
CREATE TABLE IF NOT EXISTS alerts (
    id SERIAL PRIMARY KEY,
    alert_id VARCHAR(50) UNIQUE NOT NULL,
    incident_id VARCHAR(50) REFERENCES incidents(incident_id),
    alert_type VARCHAR(50) NOT NULL, -- 'immediate', 'predictive', 'maintenance'
    priority VARCHAR(20) NOT NULL, -- 'low', 'medium', 'high', 'critical'
    title VARCHAR(200) NOT NULL,
    message TEXT NOT NULL,
    recipients JSONB, -- Array of personnel to notify
    channels JSONB, -- Notification channels: email, sms, dashboard, mobile
    status VARCHAR(20) DEFAULT 'pending', -- 'pending', 'sent', 'acknowledged', 'dismissed'
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    acknowledged_at TIMESTAMP,
    acknowledged_by VARCHAR(100)
);

-- Predictive analytics patterns
CREATE TABLE IF NOT EXISTS security_patterns (
    id SERIAL PRIMARY KEY,
    pattern_id VARCHAR(50) UNIQUE NOT NULL,
    pattern_type VARCHAR(50) NOT NULL, -- 'temporal', 'spatial', 'behavioral'
    pattern_data JSONB NOT NULL, -- Pattern details and parameters
    confidence_score DECIMAL(3,2) NOT NULL,
    risk_level VARCHAR(20) NOT NULL, -- 'low', 'medium', 'high'
    locations JSONB, -- Affected locations
    time_patterns JSONB, -- Time-based patterns
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    last_updated TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    active BOOLEAN DEFAULT TRUE
);

-- Security personnel and their assignments
CREATE TABLE IF NOT EXISTS security_personnel (
    id SERIAL PRIMARY KEY,
    personnel_id VARCHAR(50) UNIQUE NOT NULL,
    name VARCHAR(100) NOT NULL,
    role VARCHAR(50) NOT NULL, -- 'guard', 'supervisor', 'admin', 'responder'
    contact_info JSONB, -- Phone, email, radio frequency
    shift_schedule JSONB, -- Work schedule
    current_location VARCHAR(100),
    status VARCHAR(20) DEFAULT 'available', -- 'available', 'busy', 'off_duty'
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_sensor_readings_timestamp ON sensor_readings(timestamp DESC);
CREATE INDEX IF NOT EXISTS idx_sensor_readings_sensor_id ON sensor_readings(sensor_id);
CREATE INDEX IF NOT EXISTS idx_incidents_created_at ON incidents(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_incidents_status ON incidents(status);
CREATE INDEX IF NOT EXISTS idx_alerts_created_at ON alerts(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_alerts_status ON alerts(status);
CREATE INDEX IF NOT EXISTS idx_sensors_location ON sensors(building, location);
