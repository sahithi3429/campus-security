"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Camera, Activity, WifiOff, AlertCircle, CheckCircle, Settings, Search, Filter } from "lucide-react"

const sensorTypes = {
  camera: { icon: Camera, color: "text-blue-500" },
  motion: { icon: Activity, color: "text-green-500" },
  door: { icon: Settings, color: "text-purple-500" },
  fire: { icon: AlertCircle, color: "text-red-500" },
  panic_button: { icon: AlertCircle, color: "text-orange-500" },
}

const mockSensors = [
  {
    id: "CAM_001",
    type: "camera",
    name: "Main Entrance Camera",
    location: "Main Entrance",
    building: "Academic Building",
    floor: 1,
    status: "active",
    lastUpdate: "2s ago",
    confidence: 98,
    batteryLevel: null,
    signalStrength: 95,
  },
  {
    id: "MOT_001",
    type: "motion",
    name: "Hallway Motion Sensor",
    location: "Hallway A1",
    building: "Academic Building",
    floor: 1,
    status: "active",
    lastUpdate: "5s ago",
    confidence: 95,
    batteryLevel: 87,
    signalStrength: 92,
  },
  {
    id: "DOOR_001",
    type: "door",
    name: "Room 101 Access Control",
    location: "Room 101",
    building: "Academic Building",
    floor: 1,
    status: "active",
    lastUpdate: "1s ago",
    confidence: 100,
    batteryLevel: null,
    signalStrength: 98,
  },
  {
    id: "CAM_002",
    type: "camera",
    name: "Library Entrance Camera",
    location: "Library Entrance",
    building: "Library",
    floor: 1,
    status: "alert",
    lastUpdate: "3s ago",
    confidence: 87,
    batteryLevel: null,
    signalStrength: 89,
  },
  {
    id: "MOT_002",
    type: "motion",
    name: "Reading Room Motion",
    location: "Reading Room",
    building: "Library",
    floor: 2,
    status: "active",
    lastUpdate: "7s ago",
    confidence: 92,
    batteryLevel: 76,
    signalStrength: 85,
  },
  {
    id: "FIRE_001",
    type: "fire",
    name: "Storage Fire Detector",
    location: "Storage Room",
    building: "Library",
    floor: 1,
    status: "warning",
    lastUpdate: "12s ago",
    confidence: 76,
    batteryLevel: 92,
    signalStrength: 88,
  },
  {
    id: "CAM_003",
    type: "camera",
    name: "Food Court Camera",
    location: "Food Court",
    building: "Student Center",
    floor: 1,
    status: "active",
    lastUpdate: "4s ago",
    confidence: 96,
    batteryLevel: null,
    signalStrength: 94,
  },
  {
    id: "PANIC_001",
    type: "panic_button",
    name: "Reception Panic Button",
    location: "Reception Desk",
    building: "Student Center",
    floor: 1,
    status: "active",
    lastUpdate: "15s ago",
    confidence: 100,
    batteryLevel: 88,
    signalStrength: 96,
  },
  {
    id: "CAM_004",
    type: "camera",
    name: "Dorm Entrance Camera",
    location: "Dorm Entrance",
    building: "East Dormitory",
    floor: 1,
    status: "active",
    lastUpdate: "6s ago",
    confidence: 94,
    batteryLevel: null,
    signalStrength: 91,
  },
  {
    id: "DOOR_002",
    type: "door",
    name: "Dorm Main Door Control",
    location: "Main Door",
    building: "East Dormitory",
    floor: 1,
    status: "active",
    lastUpdate: "2s ago",
    confidence: 99,
    batteryLevel: null,
    signalStrength: 97,
  },
  {
    id: "CAM_005",
    type: "camera",
    name: "Parking Lot Camera",
    location: "Parking Lot A",
    building: "Parking",
    floor: 0,
    status: "maintenance",
    lastUpdate: "2h ago",
    confidence: 0,
    batteryLevel: null,
    signalStrength: 0,
  },
  {
    id: "MOT_003",
    type: "motion",
    name: "Parking Garage Motion",
    location: "Parking Garage",
    building: "Parking",
    floor: 0,
    status: "active",
    lastUpdate: "8s ago",
    confidence: 89,
    batteryLevel: 82,
    signalStrength: 87,
  },
]

export function SensorGrid() {
  const [sensors, setSensors] = useState(mockSensors)
  const [searchTerm, setSearchTerm] = useState("")
  const [filterBuilding, setFilterBuilding] = useState("all")
  const [filterStatus, setFilterStatus] = useState("all")
  const [filterType, setFilterType] = useState("all")

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setSensors((prev) =>
        prev.map((sensor) => ({
          ...sensor,
          lastUpdate: sensor.status === "active" ? `${Math.floor(Math.random() * 30) + 1}s ago` : sensor.lastUpdate,
          confidence: sensor.status === "active" ? Math.floor(Math.random() * 20) + 80 : sensor.confidence,
          batteryLevel: sensor.batteryLevel ? Math.max(0, sensor.batteryLevel - Math.random() * 0.1) : null,
          signalStrength: sensor.status === "active" ? Math.floor(Math.random() * 20) + 80 : sensor.signalStrength,
        })),
      )
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  const buildings = [...new Set(sensors.map((s) => s.building))]
  const sensorTypesList = [...new Set(sensors.map((s) => s.type))]

  const filteredSensors = sensors.filter((sensor) => {
    const matchesSearch =
      sensor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      sensor.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      sensor.id.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesBuilding = filterBuilding === "all" || sensor.building === filterBuilding
    const matchesStatus = filterStatus === "all" || sensor.status === filterStatus
    const matchesType = filterType === "all" || sensor.type === filterType

    return matchesSearch && matchesBuilding && matchesStatus && matchesType
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "text-green-500 border-green-500"
      case "warning":
        return "text-yellow-500 border-yellow-500"
      case "alert":
        return "text-red-500 border-red-500"
      case "maintenance":
        return "text-gray-500 border-gray-500"
      default:
        return "text-gray-500 border-gray-500"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "active":
        return CheckCircle
      case "warning":
        return AlertCircle
      case "alert":
        return AlertCircle
      case "maintenance":
        return WifiOff
      default:
        return WifiOff
    }
  }

  const handleSensorAction = (sensorId: string, action: string) => {
    console.log(`[SENSOR ACTION] ${action} on sensor ${sensorId}`)
    // In a real app, this would trigger actual sensor actions
  }

  return (
    <div className="space-y-6">
      {/* Filters and Search */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Settings className="h-5 w-5" />
            Sensor Network Management
          </CardTitle>
          <CardDescription>Monitor and manage all campus security sensors</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-4">
            <div className="flex-1 min-w-[200px]">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search sensors..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            <Select value={filterBuilding} onValueChange={setFilterBuilding}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Filter by building" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Buildings</SelectItem>
                {buildings.map((building) => (
                  <SelectItem key={building} value={building}>
                    {building}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="warning">Warning</SelectItem>
                <SelectItem value="alert">Alert</SelectItem>
                <SelectItem value="maintenance">Maintenance</SelectItem>
              </SelectContent>
            </Select>

            <Select value={filterType} onValueChange={setFilterType}>
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="Filter by type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                {sensorTypesList.map((type) => (
                  <SelectItem key={type} value={type}>
                    {type.replace("_", " ")}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center gap-4 mt-4 text-sm text-muted-foreground">
            <span>
              Showing {filteredSensors.length} of {sensors.length} sensors
            </span>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1">
                <div className="h-2 w-2 rounded-full bg-green-500" />
                <span>Active ({sensors.filter((s) => s.status === "active").length})</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="h-2 w-2 rounded-full bg-yellow-500" />
                <span>Warning ({sensors.filter((s) => s.status === "warning").length})</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="h-2 w-2 rounded-full bg-red-500" />
                <span>Alert ({sensors.filter((s) => s.status === "alert").length})</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="h-2 w-2 rounded-full bg-gray-500" />
                <span>Maintenance ({sensors.filter((s) => s.status === "maintenance").length})</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Sensor Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filteredSensors.map((sensor) => {
          const SensorIcon = sensorTypes[sensor.type as keyof typeof sensorTypes]?.icon || Settings
          const StatusIcon = getStatusIcon(sensor.status)

          return (
            <Card
              key={sensor.id}
              className={`transition-all hover:shadow-lg ${
                sensor.status === "alert"
                  ? "ring-2 ring-red-500/20"
                  : sensor.status === "warning"
                    ? "ring-2 ring-yellow-500/20"
                    : ""
              }`}
            >
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    <SensorIcon
                      className={`h-5 w-5 ${sensorTypes[sensor.type as keyof typeof sensorTypes]?.color || "text-gray-500"}`}
                    />
                    <div>
                      <CardTitle className="text-sm">{sensor.id}</CardTitle>
                      <CardDescription className="text-xs">{sensor.name}</CardDescription>
                    </div>
                  </div>
                  <StatusIcon className={`h-4 w-4 ${getStatusColor(sensor.status).split(" ")[0]}`} />
                </div>
              </CardHeader>

              <CardContent className="space-y-3">
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">Location</span>
                    <span>{sensor.location}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">Building</span>
                    <span>{sensor.building}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">Floor</span>
                    <span>{sensor.floor}</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Badge variant="outline" className={getStatusColor(sensor.status)}>
                      {sensor.status}
                    </Badge>
                    <span className="text-xs text-muted-foreground">{sensor.lastUpdate}</span>
                  </div>

                  {sensor.confidence > 0 && (
                    <div className="space-y-1">
                      <div className="flex justify-between text-xs">
                        <span>Confidence</span>
                        <span>{sensor.confidence}%</span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-1">
                        <div
                          className="bg-primary h-1 rounded-full transition-all"
                          style={{ width: `${sensor.confidence}%` }}
                        />
                      </div>
                    </div>
                  )}

                  {sensor.batteryLevel && (
                    <div className="space-y-1">
                      <div className="flex justify-between text-xs">
                        <span>Battery</span>
                        <span>{Math.round(sensor.batteryLevel)}%</span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-1">
                        <div
                          className={`h-1 rounded-full transition-all ${
                            sensor.batteryLevel > 50
                              ? "bg-green-500"
                              : sensor.batteryLevel > 20
                                ? "bg-yellow-500"
                                : "bg-red-500"
                          }`}
                          style={{ width: `${sensor.batteryLevel}%` }}
                        />
                      </div>
                    </div>
                  )}

                  <div className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span>Signal</span>
                      <span>{sensor.signalStrength}%</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-1">
                      <div
                        className={`h-1 rounded-full transition-all ${
                          sensor.signalStrength > 70
                            ? "bg-green-500"
                            : sensor.signalStrength > 40
                              ? "bg-yellow-500"
                              : "bg-red-500"
                        }`}
                        style={{ width: `${sensor.signalStrength}%` }}
                      />
                    </div>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    className="flex-1 text-xs bg-transparent"
                    onClick={() => handleSensorAction(sensor.id, "configure")}
                  >
                    Configure
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="flex-1 text-xs bg-transparent"
                    onClick={() => handleSensorAction(sensor.id, "test")}
                  >
                    Test
                  </Button>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {filteredSensors.length === 0 && (
        <Card>
          <CardContent className="flex items-center justify-center h-32">
            <div className="text-center text-muted-foreground">
              <Filter className="h-8 w-8 mx-auto mb-2 opacity-50" />
              <p>No sensors match your current filters</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
