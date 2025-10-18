export async function GET() {
  try {
    // Simulate real-time sensor data
    const sensors = [
      "CAM_001",
      "MOT_001",
      "DOOR_001",
      "CAM_002",
      "MOT_002",
      "FIRE_001",
      "CAM_003",
      "PANIC_001",
      "CAM_004",
      "DOOR_002",
      "CAM_005",
      "MOT_003",
    ]

    const sensorReadings = sensors.map((sensorId) => ({
      sensor_id: sensorId,
      reading_type: getRandomReadingType(sensorId),
      value: generateSensorValue(sensorId),
      confidence_score: Math.random() * 0.3 + 0.7, // 70-100%
      timestamp: new Date().toISOString(),
      processed: false,
    }))

    return Response.json({
      readings: sensorReadings,
      timestamp: new Date().toISOString(),
      total_sensors: sensors.length,
      active_sensors: sensorReadings.filter((r) => r.confidence_score > 0.8).length,
    })
  } catch (error) {
    console.error("Sensor Simulation Error:", error)
    return Response.json({ error: "Failed to generate sensor data" }, { status: 500 })
  }
}

function getRandomReadingType(sensorId: string): string {
  if (sensorId.startsWith("CAM")) {
    return ["person_detected", "vehicle_detected", "motion_detected"][Math.floor(Math.random() * 3)]
  } else if (sensorId.startsWith("MOT")) {
    return "motion_detected"
  } else if (sensorId.startsWith("DOOR")) {
    return ["access_granted", "access_denied", "door_opened"][Math.floor(Math.random() * 3)]
  } else if (sensorId.startsWith("FIRE")) {
    return ["smoke_detected", "temperature_reading", "air_quality"][Math.floor(Math.random() * 3)]
  } else if (sensorId.startsWith("PANIC")) {
    return "button_status"
  }
  return "unknown"
}

function generateSensorValue(sensorId: string): any {
  if (sensorId.startsWith("CAM")) {
    return {
      count: Math.floor(Math.random() * 20),
      activity: Math.random() > 0.9 ? "suspicious" : "normal",
      faces_recognized: Math.floor(Math.random() * 15),
    }
  } else if (sensorId.startsWith("MOT")) {
    return {
      intensity: ["low", "medium", "high"][Math.floor(Math.random() * 3)],
      duration: Math.floor(Math.random() * 60) + 1,
      direction: ["north", "south", "east", "west"][Math.floor(Math.random() * 4)],
    }
  } else if (sensorId.startsWith("DOOR")) {
    return {
      user_id: `USER_${Math.floor(Math.random() * 1000)}`,
      method: ["keycard", "biometric", "manual"][Math.floor(Math.random() * 3)],
      authorized: Math.random() > 0.1,
    }
  } else if (sensorId.startsWith("FIRE")) {
    return {
      level: Math.random() > 0.95 ? "high" : "normal",
      temperature: Math.floor(Math.random() * 40) + 60,
      location: "sensor_area",
    }
  }
  return { status: "active" }
}
