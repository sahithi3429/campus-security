"use client"

import { useState, useEffect, useCallback } from "react"

interface SensorReading {
  sensor_id: string
  reading_type: string
  value: any
  confidence_score: number
  timestamp: string
  processed: boolean
}

interface SensorData {
  readings: SensorReading[]
  timestamp: string
  total_sensors: number
  active_sensors: number
}

export function useSensorData() {
  const [sensorData, setSensorData] = useState<SensorData | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchSensorData = useCallback(async () => {
    try {
      const response = await fetch("/api/sensor-simulation")
      if (!response.ok) {
        throw new Error("Failed to fetch sensor data")
      }
      const data = await response.json()
      setSensorData(data)
      setError(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error")
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    // Initial fetch
    fetchSensorData()

    // Set up polling for real-time updates
    const interval = setInterval(fetchSensorData, 5000) // Update every 5 seconds

    return () => clearInterval(interval)
  }, [fetchSensorData])

  return {
    sensorData,
    isLoading,
    error,
    refetch: fetchSensorData,
  }
}
