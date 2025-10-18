"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Activity, Zap, AlertCircle } from "lucide-react"
import { useSensorData } from "@/hooks/use-sensor-data"

export function LiveDataFeed() {
  const { sensorData, isLoading, error } = useSensorData()
  const [recentReadings, setRecentReadings] = useState<any[]>([])

  useEffect(() => {
    if (sensorData?.readings) {
      // Keep only the most recent 20 readings
      setRecentReadings((prev) => {
        const combined = [...sensorData.readings, ...prev]
        return combined.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()).slice(0, 20)
      })
    }
  }, [sensorData])

  const getReadingIcon = (readingType: string) => {
    if (readingType.includes("alert") || readingType.includes("emergency")) {
      return <AlertCircle className="h-3 w-3 text-red-500" />
    }
    return <Activity className="h-3 w-3 text-green-500" />
  }

  const getReadingColor = (reading: any) => {
    if (reading.reading_type.includes("alert") || reading.reading_type.includes("emergency")) {
      return "border-red-500/20 bg-red-500/5"
    }
    if (reading.confidence_score < 0.8) {
      return "border-yellow-500/20 bg-yellow-500/5"
    }
    return "border-border"
  }

  if (error) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-red-500">
            <AlertCircle className="h-5 w-5" />
            Data Feed Error
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">{error}</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Zap className="h-5 w-5" />
          Live Sensor Data Feed
        </CardTitle>
        <CardDescription>
          Real-time sensor readings from across campus
          {sensorData && (
            <span className="ml-2">
              ({sensorData.active_sensors}/{sensorData.total_sensors} sensors active)
            </span>
          )}
        </CardDescription>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="flex items-center justify-center h-32">
            <div className="flex items-center gap-2 text-muted-foreground">
              <div className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
              Loading sensor data...
            </div>
          </div>
        ) : (
          <ScrollArea className="h-[400px]">
            <div className="space-y-2">
              {recentReadings.map((reading, index) => (
                <div
                  key={`${reading.sensor_id}-${reading.timestamp}-${index}`}
                  className={`p-3 rounded-lg border transition-colors ${getReadingColor(reading)}`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-2">
                      {getReadingIcon(reading.reading_type)}
                      <div>
                        <p className="text-sm font-medium">{reading.sensor_id}</p>
                        <p className="text-xs text-muted-foreground">{reading.reading_type}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <Badge variant="outline" className="text-xs">
                        {Math.round(reading.confidence_score * 100)}%
                      </Badge>
                      <p className="text-xs text-muted-foreground mt-1">
                        {new Date(reading.timestamp).toLocaleTimeString()}
                      </p>
                    </div>
                  </div>

                  <div className="mt-2 text-xs text-muted-foreground">
                    {typeof reading.value === "object" ? (
                      <div className="space-y-1">
                        {Object.entries(reading.value)
                          .slice(0, 3)
                          .map(([key, value]) => (
                            <div key={key} className="flex justify-between">
                              <span>{key.replace("_", " ")}:</span>
                              <span>{String(value)}</span>
                            </div>
                          ))}
                      </div>
                    ) : (
                      <span>{String(reading.value)}</span>
                    )}
                  </div>
                </div>
              ))}

              {recentReadings.length === 0 && (
                <div className="flex items-center justify-center h-32 text-muted-foreground">
                  <div className="text-center">
                    <Activity className="h-8 w-8 mx-auto mb-2 opacity-50" />
                    <p>Waiting for sensor data...</p>
                  </div>
                </div>
              )}
            </div>
          </ScrollArea>
        )}
      </CardContent>
    </Card>
  )
}
