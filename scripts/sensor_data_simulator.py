import json
import random
import time
from datetime import datetime, timedelta
from typing import Dict, List, Any
import math

class CampusSecuritySimulator:
    """
    Advanced campus security sensor data simulator
    Generates realistic sensor readings with patterns, anomalies, and AI-detectable behaviors
    """
    
    def __init__(self):
        self.sensors = {
            'CAM_001': {'type': 'camera', 'location': 'Main Entrance', 'building': 'Academic', 'reliability': 0.98},
            'MOT_001': {'type': 'motion', 'location': 'Hallway A1', 'building': 'Academic', 'reliability': 0.95},
            'DOOR_001': {'type': 'door', 'location': 'Room 101', 'building': 'Academic', 'reliability': 1.0},
            'CAM_002': {'type': 'camera', 'location': 'Library Entrance', 'building': 'Library', 'reliability': 0.87},
            'MOT_002': {'type': 'motion', 'location': 'Reading Room', 'building': 'Library', 'reliability': 0.92},
            'FIRE_001': {'type': 'fire', 'location': 'Storage Room', 'building': 'Library', 'reliability': 0.96},
            'CAM_003': {'type': 'camera', 'location': 'Food Court', 'building': 'Student Center', 'reliability': 0.96},
            'PANIC_001': {'type': 'panic_button', 'location': 'Reception', 'building': 'Student Center', 'reliability': 1.0},
            'CAM_004': {'type': 'camera', 'location': 'Dorm Entrance', 'building': 'East Dorm', 'reliability': 0.94},
            'DOOR_002': {'type': 'door', 'location': 'Main Door', 'building': 'East Dorm', 'reliability': 0.99},
            'CAM_005': {'type': 'camera', 'location': 'Parking Lot A', 'building': 'Parking', 'reliability': 0.0},  # Maintenance
            'MOT_003': {'type': 'motion', 'location': 'Parking Garage', 'building': 'Parking', 'reliability': 0.89}
        }
        
        self.time_patterns = {
            'morning_rush': (7, 9),    # 7-9 AM
            'lunch_peak': (11, 13),    # 11 AM - 1 PM
            'evening_rush': (17, 19),  # 5-7 PM
            'night_quiet': (22, 6),    # 10 PM - 6 AM
        }
        
        self.behavior_patterns = {
            'normal_traffic': 0.7,
            'suspicious_loitering': 0.05,
            'after_hours_access': 0.03,
            'maintenance_activity': 0.02,
            'emergency_situation': 0.001
        }
        
    def get_time_factor(self, current_hour: int) -> float:
        """Calculate activity multiplier based on time of day"""
        if 7 <= current_hour <= 9 or 11 <= current_hour <= 13 or 17 <= current_hour <= 19:
            return 1.5  # Peak hours
        elif 22 <= current_hour or current_hour <= 6:
            return 0.3  # Night hours
        else:
            return 1.0  # Normal hours
    
    def generate_camera_reading(self, sensor_id: str, current_time: datetime) -> Dict[str, Any]:
        """Generate realistic camera sensor readings"""
        sensor = self.sensors[sensor_id]
        hour = current_time.hour
        time_factor = self.get_time_factor(hour)
        
        # Base person count with time-based variation
        base_count = random.randint(0, 20)
        person_count = max(0, int(base_count * time_factor))
        
        # Determine activity type
        activity_type = 'normal'
        confidence = sensor['reliability']
        
        # Introduce anomalies
        if random.random() < 0.05:  # 5% chance of suspicious activity
            activity_type = 'suspicious'
            confidence *= 0.85
            
        if random.random() < 0.02:  # 2% chance of after-hours activity
            if hour < 6 or hour > 22:
                activity_type = 'after_hours'
                confidence *= 0.9
        
        # Face recognition simulation
        faces_recognized = min(person_count, random.randint(0, int(person_count * 0.8)))
        
        return {
            'sensor_id': sensor_id,
            'reading_type': 'person_detected',
            'value': {
                'count': person_count,
                'activity': activity_type,
                'faces_recognized': faces_recognized,
                'avg_dwell_time': random.randint(30, 300),  # seconds
                'movement_direction': random.choice(['north', 'south', 'east', 'west', 'stationary'])
            },
            'confidence_score': round(confidence, 2),
            'timestamp': current_time.isoformat(),
            'processed': False
        }
    
    def generate_motion_reading(self, sensor_id: str, current_time: datetime) -> Dict[str, Any]:
        """Generate realistic motion sensor readings"""
        sensor = self.sensors[sensor_id]
        hour = current_time.hour
        time_factor = self.get_time_factor(hour)
        
        # Motion intensity based on time
        intensity_levels = ['low', 'medium', 'high']
        if time_factor > 1.2:
            intensity = random.choice(['medium', 'high'])
        elif time_factor < 0.5:
            intensity = random.choice(['low', 'medium'])
        else:
            intensity = random.choice(intensity_levels)
        
        # Duration varies by intensity
        duration_map = {'low': (1, 10), 'medium': (5, 30), 'high': (15, 60)}
        duration = random.randint(*duration_map[intensity])
        
        # After hours detection
        after_hours = hour < 6 or hour > 22
        
        return {
            'sensor_id': sensor_id,
            'reading_type': 'motion_detected',
            'value': {
                'intensity': intensity,
                'duration': duration,
                'direction': random.choice(['north', 'south', 'east', 'west']),
                'after_hours': after_hours,
                'pattern': 'irregular' if random.random() < 0.1 else 'regular'
            },
            'confidence_score': round(sensor['reliability'], 2),
            'timestamp': current_time.isoformat(),
            'processed': False
        }
    
    def generate_door_reading(self, sensor_id: str, current_time: datetime) -> Dict[str, Any]:
        """Generate realistic door access readings"""
        sensor = self.sensors[sensor_id]
        hour = current_time.hour
        
        # Access patterns
        access_types = ['keycard', 'biometric', 'manual', 'emergency']
        access_method = random.choice(access_types[:2])  # Mostly keycard/biometric
        
        # Authorization success rate
        authorized = random.random() > 0.05  # 95% success rate
        
        # Generate user ID
        user_types = ['STUD', 'PROF', 'STAFF', 'MAINT', 'GUEST']
        user_type = random.choice(user_types)
        user_id = f"{user_type}_{random.randint(1000, 9999)}"
        
        # After hours access
        after_hours = hour < 6 or hour > 22
        if after_hours and user_type in ['STUD', 'GUEST']:
            authorized = random.random() > 0.3  # Lower success rate after hours
        
        return {
            'sensor_id': sensor_id,
            'reading_type': 'access_attempt',
            'value': {
                'user_id': user_id,
                'method': access_method,
                'authorized': authorized,
                'after_hours': after_hours,
                'duration_held': random.randint(2, 15),  # seconds door was open
                'tailgating_detected': random.random() < 0.02  # 2% chance
            },
            'confidence_score': round(sensor['reliability'], 2),
            'timestamp': current_time.isoformat(),
            'processed': False
        }
    
    def generate_fire_reading(self, sensor_id: str, current_time: datetime) -> Dict[str, Any]:
        """Generate realistic fire sensor readings"""
        sensor = self.sensors[sensor_id]
        
        # Normal readings most of the time
        smoke_level = 'normal'
        temperature = random.randint(68, 75)  # Normal room temperature
        
        # Occasional anomalies
        if random.random() < 0.01:  # 1% chance of elevated readings
            smoke_level = 'elevated'
            temperature = random.randint(80, 95)
            
        if random.random() < 0.001:  # 0.1% chance of high readings
            smoke_level = 'high'
            temperature = random.randint(100, 120)
        
        return {
            'sensor_id': sensor_id,
            'reading_type': 'environmental_reading',
            'value': {
                'smoke_level': smoke_level,
                'temperature': temperature,
                'humidity': random.randint(30, 70),
                'air_quality_index': random.randint(20, 100),
                'co_level': random.randint(0, 10)  # ppm
            },
            'confidence_score': round(sensor['reliability'], 2),
            'timestamp': current_time.isoformat(),
            'processed': False
        }
    
    def generate_panic_reading(self, sensor_id: str, current_time: datetime) -> Dict[str, Any]:
        """Generate panic button readings"""
        sensor = self.sensors[sensor_id]
        
        # Panic buttons are mostly inactive
        status = 'inactive'
        if random.random() < 0.0001:  # Very rare activation
            status = 'activated'
        
        return {
            'sensor_id': sensor_id,
            'reading_type': 'panic_status',
            'value': {
                'status': status,
                'battery_level': random.randint(85, 100),
                'last_test': (current_time - timedelta(days=random.randint(1, 30))).isoformat(),
                'signal_strength': random.randint(90, 100)
            },
            'confidence_score': round(sensor['reliability'], 2),
            'timestamp': current_time.isoformat(),
            'processed': False
        }
    
    def generate_sensor_reading(self, sensor_id: str, current_time: datetime) -> Dict[str, Any]:
        """Generate a reading for any sensor type"""
        sensor = self.sensors[sensor_id]
        sensor_type = sensor['type']
        
        # Skip offline sensors
        if sensor['reliability'] == 0:
            return None
        
        generators = {
            'camera': self.generate_camera_reading,
            'motion': self.generate_motion_reading,
            'door': self.generate_door_reading,
            'fire': self.generate_fire_reading,
            'panic_button': self.generate_panic_reading
        }
        
        generator = generators.get(sensor_type)
        if generator:
            return generator(sensor_id, current_time)
        
        return None
    
    def generate_batch_readings(self, count: int = 50) -> List[Dict[str, Any]]:
        """Generate a batch of sensor readings"""
        readings = []
        current_time = datetime.now()
        
        for _ in range(count):
            # Select random sensor
            sensor_id = random.choice(list(self.sensors.keys()))
            
            # Generate reading with some time variation
            reading_time = current_time - timedelta(seconds=random.randint(0, 300))
            reading = self.generate_sensor_reading(sensor_id, reading_time)
            
            if reading:
                readings.append(reading)
        
        return readings
    
    def simulate_security_incident(self, incident_type: str) -> List[Dict[str, Any]]:
        """Simulate sensor readings during a security incident"""
        readings = []
        current_time = datetime.now()
        
        if incident_type == 'fire_emergency':
            # Fire sensors show elevated readings
            fire_sensors = [sid for sid, s in self.sensors.items() if s['type'] == 'fire']
            for sensor_id in fire_sensors:
                reading = {
                    'sensor_id': sensor_id,
                    'reading_type': 'fire_alert',
                    'value': {
                        'smoke_level': 'critical',
                        'temperature': random.randint(120, 150),
                        'alert_triggered': True
                    },
                    'confidence_score': 0.95,
                    'timestamp': current_time.isoformat(),
                    'processed': False
                }
                readings.append(reading)
        
        elif incident_type == 'intrusion':
            # Motion and camera sensors detect unusual activity
            affected_sensors = ['CAM_002', 'MOT_002']  # Library sensors
            for sensor_id in affected_sensors:
                if self.sensors[sensor_id]['type'] == 'camera':
                    reading = {
                        'sensor_id': sensor_id,
                        'reading_type': 'intrusion_detected',
                        'value': {
                            'count': random.randint(1, 3),
                            'activity': 'suspicious',
                            'unauthorized_access': True,
                            'faces_recognized': 0
                        },
                        'confidence_score': 0.88,
                        'timestamp': current_time.isoformat(),
                        'processed': False
                    }
                    readings.append(reading)
        
        return readings
    
    def run_continuous_simulation(self, duration_minutes: int = 60):
        """Run continuous sensor simulation"""
        print(f"Starting campus security simulation for {duration_minutes} minutes...")
        
        start_time = time.time()
        end_time = start_time + (duration_minutes * 60)
        
        while time.time() < end_time:
            # Generate batch of readings
            readings = self.generate_batch_readings(20)
            
            # Occasionally simulate incidents
            if random.random() < 0.01:  # 1% chance per cycle
                incident_type = random.choice(['fire_emergency', 'intrusion'])
                incident_readings = self.simulate_security_incident(incident_type)
                readings.extend(incident_readings)
                print(f"[INCIDENT SIMULATION] Generated {incident_type} with {len(incident_readings)} readings")
            
            # Output readings (in real system, these would go to database)
            print(f"[SENSOR DATA] Generated {len(readings)} readings at {datetime.now().strftime('%H:%M:%S')}")
            
            # Save to file for analysis
            with open('sensor_readings.json', 'a') as f:
                for reading in readings:
                    f.write(json.dumps(reading) + '\n')
            
            # Wait before next batch
            time.sleep(10)  # 10 second intervals
        
        print("Simulation completed.")

# Run the simulation
if __name__ == "__main__":
    simulator = CampusSecuritySimulator()
    
    # Generate sample data
    print("Generating sample sensor data...")
    sample_readings = simulator.generate_batch_readings(100)
    
    # Save sample data
    with open('sample_sensor_data.json', 'w') as f:
        json.dump(sample_readings, f, indent=2)
    
    print(f"Generated {len(sample_readings)} sample readings")
    
    # Show some examples
    print("\nSample readings:")
    for i, reading in enumerate(sample_readings[:5]):
        print(f"{i+1}. {reading['sensor_id']}: {reading['reading_type']} - {reading['value']}")
    
    # Uncomment to run continuous simulation
    # simulator.run_continuous_simulation(30)  # Run for 30 minutes
