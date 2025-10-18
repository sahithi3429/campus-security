-- Seed data for campus security system

-- Insert sample sensors across campus
INSERT INTO sensors (sensor_id, sensor_type, location, building, floor, coordinates, metadata) VALUES
-- Main Academic Building
('CAM_001', 'camera', 'Main Entrance', 'Academic Building', 1, '{"lat": 40.7128, "lng": -74.0060, "x": 100, "y": 50}', '{"resolution": "4K", "night_vision": true}'),
('MOT_001', 'motion', 'Hallway A1', 'Academic Building', 1, '{"lat": 40.7129, "lng": -74.0061, "x": 150, "y": 75}', '{"sensitivity": "high", "range": "15m"}'),
('DOOR_001', 'door', 'Room 101', 'Academic Building', 1, '{"lat": 40.7130, "lng": -74.0062, "x": 200, "y": 100}', '{"access_level": "faculty", "magnetic_lock": true}'),

-- Library Building
('CAM_002', 'camera', 'Library Entrance', 'Library', 1, '{"lat": 40.7131, "lng": -74.0063, "x": 300, "y": 150}', '{"resolution": "4K", "facial_recognition": true}'),
('MOT_002', 'motion', 'Reading Room', 'Library', 2, '{"lat": 40.7132, "lng": -74.0064, "x": 350, "y": 200}', '{"sensitivity": "medium", "range": "20m"}'),
('FIRE_001', 'fire', 'Library Storage', 'Library', 1, '{"lat": 40.7133, "lng": -74.0065, "x": 400, "y": 250}', '{"smoke_detection": true, "heat_detection": true}'),

-- Student Center
('CAM_003', 'camera', 'Food Court', 'Student Center', 1, '{"lat": 40.7134, "lng": -74.0066, "x": 500, "y": 300}', '{"resolution": "4K", "audio_recording": true}'),
('PANIC_001', 'panic_button', 'Reception Desk', 'Student Center', 1, '{"lat": 40.7135, "lng": -74.0067, "x": 550, "y": 350}', '{"silent_alarm": true, "direct_police": true}'),

-- Dormitory
('CAM_004', 'camera', 'Dorm Entrance', 'East Dormitory', 1, '{"lat": 40.7136, "lng": -74.0068, "x": 600, "y": 400}', '{"resolution": "4K", "night_vision": true}'),
('DOOR_002', 'door', 'Dorm Main Door', 'East Dormitory', 1, '{"lat": 40.7137, "lng": -74.0069, "x": 650, "y": 450}', '{"keycard_access": true, "time_restrictions": true}'),

-- Parking Areas
('CAM_005', 'camera', 'Parking Lot A', 'Parking', 0, '{"lat": 40.7138, "lng": -74.0070, "x": 700, "y": 500}', '{"resolution": "4K", "license_plate_recognition": true}'),
('MOT_003', 'motion', 'Parking Garage', 'Parking', 0, '{"lat": 40.7139, "lng": -74.0071, "x": 750, "y": 550}', '{"sensitivity": "high", "vehicle_detection": true}');

-- Insert sample security personnel
INSERT INTO security_personnel (personnel_id, name, role, contact_info, shift_schedule, current_location, status) VALUES
('SEC_001', 'John Martinez', 'supervisor', '{"phone": "+1-555-0101", "email": "j.martinez@campus.edu", "radio": "CH1"}', '{"shift": "day", "hours": "06:00-14:00"}', 'Security Office', 'available'),
('SEC_002', 'Sarah Chen', 'guard', '{"phone": "+1-555-0102", "email": "s.chen@campus.edu", "radio": "CH2"}', '{"shift": "day", "hours": "08:00-16:00"}', 'Academic Building', 'available'),
('SEC_003', 'Mike Johnson', 'guard', '{"phone": "+1-555-0103", "email": "m.johnson@campus.edu", "radio": "CH3"}', '{"shift": "night", "hours": "22:00-06:00"}', 'Library', 'available'),
('SEC_004', 'Lisa Rodriguez', 'responder', '{"phone": "+1-555-0104", "email": "l.rodriguez@campus.edu", "radio": "CH4"}', '{"shift": "day", "hours": "09:00-17:00"}', 'Student Center', 'available');

-- Insert sample recent sensor readings
INSERT INTO sensor_readings (sensor_id, reading_type, value, confidence_score, timestamp) VALUES
-- Recent normal activity
('CAM_001', 'person_detected', '{"count": 15, "activity": "normal", "faces_recognized": 12}', 0.95, NOW() - INTERVAL '5 minutes'),
('MOT_001', 'motion_detected', '{"intensity": "low", "duration": 3, "direction": "east"}', 0.88, NOW() - INTERVAL '3 minutes'),
('DOOR_001', 'access_granted', '{"user_id": "PROF_123", "method": "keycard", "authorized": true}', 1.00, NOW() - INTERVAL '10 minutes'),

-- Some anomalous readings for testing
('CAM_002', 'person_detected', '{"count": 1, "activity": "suspicious", "loitering_time": 900}', 0.82, NOW() - INTERVAL '15 minutes'),
('MOT_002', 'motion_detected', '{"intensity": "high", "duration": 45, "after_hours": true}', 0.91, NOW() - INTERVAL '20 minutes'),
('FIRE_001', 'smoke_detected', '{"level": "low", "location": "storage_room", "temperature": 85}', 0.76, NOW() - INTERVAL '30 minutes');

-- Insert sample incidents
INSERT INTO incidents (incident_id, incident_type, severity, location, building, description, ai_analysis) VALUES
('INC_001', 'suspicious_activity', 'medium', 'Library Entrance', 'Library', 'Individual loitering near entrance for extended period', '{"risk_assessment": "medium", "recommended_action": "investigate", "similar_patterns": 2}'),
('INC_002', 'fire', 'high', 'Library Storage', 'Library', 'Smoke detected in storage area', '{"risk_assessment": "high", "recommended_action": "immediate_response", "evacuation_needed": true}'),
('INC_003', 'intrusion', 'low', 'Reading Room', 'Library', 'Motion detected after hours', '{"risk_assessment": "low", "recommended_action": "patrol_check", "likely_cause": "cleaning_staff"}');

-- Insert corresponding alerts
INSERT INTO alerts (alert_id, incident_id, alert_type, priority, title, message, recipients, channels) VALUES
('ALT_001', 'INC_001', 'predictive', 'medium', 'Suspicious Activity Detected', 'AI has detected suspicious loitering behavior at Library Entrance. Recommend investigation.', '["SEC_001", "SEC_003"]', '["dashboard", "mobile"]'),
('ALT_002', 'INC_002', 'immediate', 'critical', 'FIRE ALERT - Library Storage', 'Smoke detected in Library storage area. Immediate response required. Consider evacuation.', '["SEC_001", "SEC_002", "SEC_003", "SEC_004"]', '["dashboard", "mobile", "sms", "email"]'),
('ALT_003', 'INC_003', 'immediate', 'low', 'After Hours Motion - Library', 'Motion detected in Library Reading Room after hours. Likely cleaning staff but requires verification.', '["SEC_003"]', '["dashboard"]');

-- Insert sample security patterns identified by AI
INSERT INTO security_patterns (pattern_id, pattern_type, pattern_data, confidence_score, risk_level, locations, time_patterns) VALUES
('PAT_001', 'temporal', '{"pattern": "increased_activity", "days": ["monday", "wednesday", "friday"], "peak_hours": ["10:00-12:00", "14:00-16:00"]}', 0.87, 'low', '["Academic Building", "Library"]', '{"recurring": true, "frequency": "weekly"}'),
('PAT_002', 'spatial', '{"pattern": "movement_correlation", "sensors": ["CAM_001", "MOT_001", "DOOR_001"], "sequence": "entrance_to_hallway_to_room"}', 0.92, 'low', '["Academic Building"]', '{"duration": "5-15 minutes", "frequency": "daily"}'),
('PAT_003', 'behavioral', '{"pattern": "anomalous_loitering", "threshold": 600, "locations": ["entrances", "exits"], "risk_indicators": ["after_hours", "no_access_attempt"]}', 0.78, 'medium', '["Library", "Student Center"]', '{"time_threshold": "10+ minutes", "risk_hours": "after 22:00"}');
