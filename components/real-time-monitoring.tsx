"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, AreaChart, Area } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Camera, Activity, WifiOff, AlertCircle, CheckCircle, Clock } from "lucide-react"

// Simulated real-time data
const generateRealtimeData = () => {
  const now = new Date()
  const data = []
  for (let i = 29; i >= 0; i--) {
    const time = new Date(now.getTime() - i * 60000) // Every minute
    data.push({
      time: time.toLocaleTimeString("en-US", { hour12: false, hour: "2-digit", minute: "2-digit" }),
      activity: Math.floor(Math.random() * 50) + 20,
      alerts: Math.floor(Math.random() * 5),
      sensors: 47 + Math.floor(Math.random() * 3),
    })
  }
  return data
}

const sensorStatus = [
  {
    id: "CAM_001",
    type: "Camera",
    location: "Main Entrance",
    building: "Academic",
    status: "active",
    lastUpdate: "2s ago",
    confidence: 98,
  },
  {
    id: "MOT_001",
    type: "Motion",
    location: "Hallway A1",
    building: "Academic",
    status: "active",
    lastUpdate: "5s ago",
    confidence: 95,
  },
  {
    id: "DOOR_001",
    type: "Door",
    location: "Room 101",
    building: "Academic",
    status: "active",
    lastUpdate: "1s ago",
    confidence: 100,
  },
  {
    id: "CAM_002",
    type: "Camera",
    location: "Library Entrance",
    building: "Library",
    status: "alert",
    lastUpdate: "3s ago",
    confidence: 87,
  },
  {
    id: "MOT_002",
    type: "Motion",
    location: "Reading Room",
    building: "Library",
    status: "active",
    lastUpdate: "7s ago",
    confidence: 92,
  },
  {
    id: "FIRE_001",
    type: "Fire",
    location: "Storage Room",
    building: "Library",
    status: "warning",
    lastUpdate: "12s ago",
    confidence: 76,
  },
  {
    id: "CAM_003",
    type: "Camera",
    location: "Food Court",
    building: "Student Center",
    status: "active",
    lastUpdate: "4s ago",
    confidence: 96,
  },
  {
    id: "PANIC_001",
    type: "Panic Button",
    location: "Reception",
    building: "Student Center",
    status: "active",
    lastUpdate: "15s ago",
    confidence: 100,
  },
  {
    id: "CAM_004",
    type: "Camera",
    location: "Dorm Entrance",
    building: "East Dorm",
    status: "active",
    lastUpdate: "6s ago",
    confidence: 94,
  },
  {
    id: "DOOR_002",
    type: "Door",
    location: "Main Door",
    building: "East Dorm",
    status: "active",
    lastUpdate: "2s ago",
    confidence: 99,
  },
  {
    id: "CAM_005",
    type: "Camera",
    location: "Parking Lot A",
    building: "Parking",
    status: "maintenance",
    lastUpdate: "2h ago",
    confidence: 0,
  },
  {
    id: "MOT_003",
    type: "Motion",
    location: "Parking Garage",
    building: "Parking",
    status: "active",
    lastUpdate: "8s ago",
    confidence: 89,
  },
]

const liveEvents = [
  {
    id: 1,
    time: "14:32:15",
    type: "Motion Detected",
    location: "Academic Building - Hallway A1",
    severity: "info",
    details: "Normal pedestrian traffic",
  },
  {
    id: 2,
    time: "14:31:58",
    type: "Door Access",
    location: "Academic Building - Room 101",
    severity: "info",
    details: "Faculty keycard access granted",
  },
  {
    id: 3,
    time: "14:31:42",
    type: "Suspicious Activity",
    location: "Library - Main Entrance",
    severity: "warning",
    details: "Individual loitering detected by AI",
  },
  {
    id: 4,
    time: "14:31:28",
    type: "Camera Alert",
    location: "Student Center - Food Court",
    severity: "info",
    details: "High occupancy detected",
  },
  {
    id: 5,
    time: "14:31:15",
    type: "Fire Sensor",
    location: "Library - Storage Room",
    severity: "warning",
    details: "Elevated temperature reading",
  },
  {
    id: 6,
    time: "14:30:59",
    type: "Motion Detected",
    location: "East Dorm - Entrance",
    severity: "info",
    details: "Student entry detected",
  },
  {
    id: 7,
    time: "14:30:44",
    type: "System Check",
    location: "All Buildings",
    severity: "info",
    details: "Automated sensor health check completed",
  },
  {
    id: 8,
    time: "14:30:31",
    type: "Door Access",
    location: "East Dorm - Main Door",
    severity: "info",
    details: "Student keycard access granted",
  },
]

export function RealTimeMonitoring() {
  const [realtimeData, setRealtimeData] = useState(generateRealtimeData())
  const [events, setEvents] = useState(liveEvents)
  const [selectedBuilding, setSelectedBuilding] = useState("All")

  useEffect(() => {
    const interval = setInterval(() => {
      setRealtimeData(generateRealtimeData())

      // Simulate new events
      if (Math.random() > 0.7) {
        const newEvent = {
          id: Date.now(),
          time: new Date().toLocaleTimeString("en-US", { hour12: false }),
          type: ["Motion Detected", "Door Access", "Camera Alert", "System Check"][Math.floor(Math.random() * 4)],
          location:
            ["Academic Building", "Library", "Student Center", "East Dorm"][Math.floor(Math.random() * 4)] +
            " - Various",
          severity: Math.random() > 0.8 ? "warning" : "info",
          details: "Real-time event simulation",
        }
        setEvents((prev) => [newEvent, ...prev.slice(0, 19)]) // Keep last 20 events
      }
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  const buildings = ["All", "Academic", "Library", "Student Center", "East Dorm", "Parking"]
  const filteredSensors =
    selectedBuilding === "All"
      ? sensorStatus
      : sensorStatus.filter((sensor) => sensor.building.includes(selectedBuilding))

  return (
    <div className="grid gap-4 md:grid-cols-3">
      {/* Real-time Activity Chart */}
      <Card className="col-span-2">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="h-5 w-5" />
            Live Activity Monitor
          </CardTitle>
          <CardDescription>Real-time campus activity and sensor data</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer
            config={{
              activity: {
                label: "Activity Level",
                color: "hsl(var(--chart-1))",
              },
              alerts: {
                label: "Active Alerts",
                color: "hsl(var(--chart-2))",
              },
              sensors: {
                label: "Active Sensors",
                color: "hsl(var(--chart-3))",
              },
            }}
            className="h-[300px]"
          >
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={realtimeData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="time" />
                <YAxis />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Area
                  type="monotone"
                  dataKey="activity"
                  stackId="1"
                  stroke="var(--color-activity)"
                  fill="var(--color-activity)"
                  fillOpacity={0.3}
                />
                <Area
                  type="monotone"
                  dataKey="alerts"
                  stackId="2"
                  stroke="var(--color-alerts)"
                  fill="var(--color-alerts)"
                  fillOpacity={0.3}
                />
                <Line type="monotone" dataKey="sensors" stroke="var(--color-sensors)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>

      {/* Live Event Feed */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="h-5 w-5" />
            Live Event Feed
          </CardTitle>
          <CardDescription>Real-time security events</CardDescription>
        </CardHeader>
        <CardContent>
          <ScrollArea className="h-[300px]">
            <div className="space-y-2">
              {events.map((event) => (
                <div
                  key={event.id}
                  className="flex items-start space-x-3 p-2 rounded-lg border border-border hover:bg-muted/50 transition-colors"
                >
                  <div
                    className={`h-2 w-2 rounded-full mt-2 flex-shrink-0 ${
                      event.severity === "warning"
                        ? "bg-yellow-500"
                        : event.severity === "error"
                          ? "bg-red-500"
                          : "bg-green-500"
                    }`}
                  />
                  <div className="flex-1 space-y-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <p className="text-xs font-medium truncate">{event.type}</p>
                      <span className="text-xs text-muted-foreground flex-shrink-0">{event.time}</span>
                    </div>
                    <p className="text-xs text-muted-foreground truncate">{event.location}</p>
                    <p className="text-xs text-muted-foreground">{event.details}</p>
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>
        </CardContent>
      </Card>

      {/* Sensor Status Grid */}
      <Card className="col-span-3">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Camera className="h-5 w-5" />
                Sensor Network Status
              </CardTitle>
              <CardDescription>Real-time status of all security sensors</CardDescription>
            </div>
            <div className="flex gap-2">
              {buildings.map((building) => (
                <Button
                  key={building}
                  variant={selectedBuilding === building ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedBuilding(building)}
                >
                  {building}
                </Button>
              ))}
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredSensors.map((sensor) => (
              <div key={sensor.id} className="flex items-center space-x-3 p-3 rounded-lg border border-border">
                <div className="flex-shrink-0">
                  {sensor.status === "active" ? (
                    <CheckCircle className="h-5 w-5 text-green-500" />
                  ) : sensor.status === "warning" ? (
                    <AlertCircle className="h-5 w-5 text-yellow-500" />
                  ) : sensor.status === "alert" ? (
                    <AlertCircle className="h-5 w-5 text-red-500" />
                  ) : (
                    <WifiOff className="h-5 w-5 text-gray-500" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium truncate">{sensor.id}</p>
                    <Badge
                      variant={
                        sensor.status === "active"
                          ? "outline"
                          : sensor.status === "warning"
                            ? "secondary"
                            : sensor.status === "alert"
                              ? "destructive"
                              : "secondary"
                      }
                      className={
                        sensor.status === "active"
                          ? "text-green-500 border-green-500"
                          : sensor.status === "warning"
                            ? "text-yellow-500 border-yellow-500"
                            : sensor.status === "alert"
                              ? "text-red-500 border-red-500"
                              : ""
                      }
                    >
                      {sensor.status}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {sensor.type} • {sensor.location}
                  </p>
                  <p className="text-xs text-muted-foreground">{sensor.building}</p>
                  <div className="flex items-center justify-between mt-1">
                    <span className="text-xs text-muted-foreground">Updated {sensor.lastUpdate}</span>
                    {sensor.confidence > 0 && (
                      <span className="text-xs text-muted-foreground">{sensor.confidence}% confidence</span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
