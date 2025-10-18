"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { AlertTriangle, Bell, CheckCircle, Clock, MapPin, User, Phone, Mail } from "lucide-react"

const activeAlerts = [
  {
    id: "ALT_001",
    title: "Suspicious Activity Detected",
    message: "AI has detected suspicious loitering behavior at Library Entrance. Recommend investigation.",
    priority: "medium",
    type: "predictive",
    location: "Library Entrance",
    building: "Library",
    createdAt: "15 minutes ago",
    assignedTo: "SEC_001",
    status: "pending",
    incidentId: "INC_001",
    aiConfidence: 82,
  },
  {
    id: "ALT_002",
    title: "FIRE ALERT - Library Storage",
    message: "Smoke detected in Library storage area. Immediate response required. Consider evacuation.",
    priority: "critical",
    type: "immediate",
    location: "Library Storage",
    building: "Library",
    createdAt: "32 minutes ago",
    assignedTo: "SEC_001",
    status: "acknowledged",
    incidentId: "INC_002",
    aiConfidence: 95,
  },
  {
    id: "ALT_003",
    title: "After Hours Motion - Library",
    message: "Motion detected in Library Reading Room after hours. Likely cleaning staff but requires verification.",
    priority: "low",
    type: "immediate",
    location: "Reading Room",
    building: "Library",
    createdAt: "1 hour ago",
    assignedTo: "SEC_003",
    status: "investigating",
    incidentId: "INC_003",
    aiConfidence: 67,
  },
]

const resolvedAlerts = [
  {
    id: "ALT_004",
    title: "Door Access Anomaly",
    message: "Unusual access pattern detected at Academic Building Room 205.",
    priority: "medium",
    type: "predictive",
    location: "Room 205",
    building: "Academic Building",
    createdAt: "2 hours ago",
    resolvedAt: "1.5 hours ago",
    assignedTo: "SEC_002",
    status: "resolved",
    resolution: "False alarm - Professor working late with proper authorization",
  },
  {
    id: "ALT_005",
    title: "Parking Lot Security",
    message: "Vehicle detected in restricted parking area.",
    priority: "low",
    type: "immediate",
    location: "Parking Lot B",
    building: "Parking",
    createdAt: "3 hours ago",
    resolvedAt: "2.5 hours ago",
    assignedTo: "SEC_004",
    status: "resolved",
    resolution: "Maintenance vehicle with proper permits",
  },
]

const securityPersonnel = [
  {
    id: "SEC_001",
    name: "John Martinez",
    role: "Supervisor",
    status: "available",
    phone: "+1-555-0101",
    email: "j.martinez@campus.edu",
  },
  {
    id: "SEC_002",
    name: "Sarah Chen",
    role: "Guard",
    status: "busy",
    phone: "+1-555-0102",
    email: "s.chen@campus.edu",
  },
  {
    id: "SEC_003",
    name: "Mike Johnson",
    role: "Guard",
    status: "available",
    phone: "+1-555-0103",
    email: "m.johnson@campus.edu",
  },
  {
    id: "SEC_004",
    name: "Lisa Rodriguez",
    role: "Responder",
    status: "available",
    phone: "+1-555-0104",
    email: "l.rodriguez@campus.edu",
  },
]

export function AlertsPanel() {
  const [selectedAlert, setSelectedAlert] = useState<string | null>(null)

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "critical":
        return "text-red-500 border-red-500"
      case "high":
        return "text-orange-500 border-orange-500"
      case "medium":
        return "text-yellow-500 border-yellow-500"
      case "low":
        return "text-blue-500 border-blue-500"
      default:
        return "text-gray-500 border-gray-500"
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "text-yellow-500 border-yellow-500"
      case "acknowledged":
        return "text-blue-500 border-blue-500"
      case "investigating":
        return "text-orange-500 border-orange-500"
      case "resolved":
        return "text-green-500 border-green-500"
      default:
        return "text-gray-500 border-gray-500"
    }
  }

  const handleAcknowledge = (alertId: string) => {
    console.log(`Acknowledging alert: ${alertId}`)
    // In a real app, this would update the alert status
  }

  const handleAssign = (alertId: string, personnelId: string) => {
    console.log(`Assigning alert ${alertId} to ${personnelId}`)
    // In a real app, this would update the alert assignment
  }

  return (
    <div className="space-y-4">
      <Tabs defaultValue="active" className="space-y-4">
        <TabsList>
          <TabsTrigger value="active" className="flex items-center gap-2">
            <AlertTriangle className="h-4 w-4" />
            Active Alerts ({activeAlerts.length})
          </TabsTrigger>
          <TabsTrigger value="resolved" className="flex items-center gap-2">
            <CheckCircle className="h-4 w-4" />
            Resolved
          </TabsTrigger>
          <TabsTrigger value="personnel" className="flex items-center gap-2">
            <User className="h-4 w-4" />
            Personnel
          </TabsTrigger>
        </TabsList>

        <TabsContent value="active" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            {/* Alert List */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bell className="h-5 w-5" />
                  Active Security Alerts
                </CardTitle>
                <CardDescription>Alerts requiring immediate attention</CardDescription>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-[500px]">
                  <div className="space-y-3">
                    {activeAlerts.map((alert) => (
                      <div
                        key={alert.id}
                        className={`p-4 rounded-lg border cursor-pointer transition-colors ${
                          selectedAlert === alert.id ? "border-primary bg-muted/50" : "border-border hover:bg-muted/30"
                        } ${alert.priority === "critical" ? "pulse-alert" : ""}`}
                        onClick={() => setSelectedAlert(alert.id)}
                      >
                        <div className="space-y-2">
                          <div className="flex items-start justify-between">
                            <h4 className="text-sm font-medium text-balance">{alert.title}</h4>
                            <Badge variant="outline" className={getPriorityColor(alert.priority)}>
                              {alert.priority}
                            </Badge>
                          </div>

                          <p className="text-xs text-muted-foreground text-pretty">{alert.message}</p>

                          <div className="flex items-center gap-4 text-xs text-muted-foreground">
                            <div className="flex items-center gap-1">
                              <MapPin className="h-3 w-3" />
                              {alert.location}
                            </div>
                            <div className="flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              {alert.createdAt}
                            </div>
                          </div>

                          <div className="flex items-center justify-between">
                            <Badge variant="outline" className={getStatusColor(alert.status)}>
                              {alert.status}
                            </Badge>
                            <span className="text-xs text-muted-foreground">AI: {alert.aiConfidence}%</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>

            {/* Alert Details */}
            <Card>
              <CardHeader>
                <CardTitle>Alert Details</CardTitle>
                <CardDescription>
                  {selectedAlert ? "Detailed information and actions" : "Select an alert to view details"}
                </CardDescription>
              </CardHeader>
              <CardContent>
                {selectedAlert ? (
                  <div className="space-y-4">
                    {(() => {
                      const alert = activeAlerts.find((a) => a.id === selectedAlert)
                      if (!alert) return null

                      const assignedPersonnel = securityPersonnel.find((p) => p.id === alert.assignedTo)

                      return (
                        <>
                          <div className="space-y-2">
                            <h3 className="font-medium text-balance">{alert.title}</h3>
                            <p className="text-sm text-muted-foreground text-pretty">{alert.message}</p>
                          </div>

                          <div className="grid grid-cols-2 gap-4 text-sm">
                            <div>
                              <span className="text-muted-foreground">Priority:</span>
                              <Badge variant="outline" className={`ml-2 ${getPriorityColor(alert.priority)}`}>
                                {alert.priority}
                              </Badge>
                            </div>
                            <div>
                              <span className="text-muted-foreground">Status:</span>
                              <Badge variant="outline" className={`ml-2 ${getStatusColor(alert.status)}`}>
                                {alert.status}
                              </Badge>
                            </div>
                            <div>
                              <span className="text-muted-foreground">Location:</span>
                              <span className="ml-2">{alert.location}</span>
                            </div>
                            <div>
                              <span className="text-muted-foreground">Building:</span>
                              <span className="ml-2">{alert.building}</span>
                            </div>
                            <div>
                              <span className="text-muted-foreground">Created:</span>
                              <span className="ml-2">{alert.createdAt}</span>
                            </div>
                            <div>
                              <span className="text-muted-foreground">AI Confidence:</span>
                              <span className="ml-2">{alert.aiConfidence}%</span>
                            </div>
                          </div>

                          {assignedPersonnel && (
                            <div className="space-y-2">
                              <h4 className="font-medium">Assigned Personnel</h4>
                              <div className="flex items-center gap-3 p-3 rounded-lg border border-border">
                                <div className="flex-1">
                                  <p className="text-sm font-medium">{assignedPersonnel.name}</p>
                                  <p className="text-xs text-muted-foreground">{assignedPersonnel.role}</p>
                                </div>
                                <div className="flex gap-2">
                                  <Button size="sm" variant="outline">
                                    <Phone className="h-3 w-3" />
                                  </Button>
                                  <Button size="sm" variant="outline">
                                    <Mail className="h-3 w-3" />
                                  </Button>
                                </div>
                              </div>
                            </div>
                          )}

                          <div className="flex gap-2">
                            {alert.status === "pending" && (
                              <Button size="sm" onClick={() => handleAcknowledge(alert.id)} className="flex-1">
                                Acknowledge
                              </Button>
                            )}
                            <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                              View Incident
                            </Button>
                          </div>
                        </>
                      )
                    })()}
                  </div>
                ) : (
                  <div className="flex items-center justify-center h-64 text-muted-foreground">
                    <div className="text-center">
                      <AlertTriangle className="h-12 w-12 mx-auto mb-4 opacity-50" />
                      <p>Select an alert to view details</p>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="resolved" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5" />
                Resolved Alerts
              </CardTitle>
              <CardDescription>Recently resolved security alerts</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {resolvedAlerts.map((alert) => (
                  <div key={alert.id} className="p-4 rounded-lg border border-border">
                    <div className="space-y-2">
                      <div className="flex items-start justify-between">
                        <h4 className="text-sm font-medium text-balance">{alert.title}</h4>
                        <Badge variant="outline" className="text-green-500 border-green-500">
                          resolved
                        </Badge>
                      </div>

                      <p className="text-xs text-muted-foreground text-pretty">{alert.message}</p>

                      <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <MapPin className="h-3 w-3" />
                          {alert.location}
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          Resolved {alert.resolvedAt}
                        </div>
                      </div>

                      {alert.resolution && (
                        <div className="mt-2 p-2 rounded bg-muted/50">
                          <p className="text-xs">
                            <strong>Resolution:</strong> {alert.resolution}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="personnel" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="h-5 w-5" />
                Security Personnel
              </CardTitle>
              <CardDescription>Current status and contact information</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2">
                {securityPersonnel.map((person) => (
                  <div key={person.id} className="flex items-center space-x-3 p-4 rounded-lg border border-border">
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-medium">{person.name}</p>
                        <Badge
                          variant={person.status === "available" ? "outline" : "secondary"}
                          className={person.status === "available" ? "text-green-500 border-green-500" : ""}
                        >
                          {person.status}
                        </Badge>
                      </div>
                      <p className="text-xs text-muted-foreground">{person.role}</p>
                      <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                        <span>{person.phone}</span>
                        <span>{person.email}</span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline">
                        <Phone className="h-3 w-3" />
                      </Button>
                      <Button size="sm" variant="outline">
                        <Mail className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
