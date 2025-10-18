"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { AlertTriangle, TrendingUp, MapPin, Clock } from "lucide-react"

const securityMetrics = [
  { time: "00:00", incidents: 2, threats: 1, activity: 15 },
  { time: "04:00", incidents: 1, threats: 0, activity: 8 },
  { time: "08:00", incidents: 4, threats: 2, activity: 45 },
  { time: "12:00", incidents: 6, threats: 3, activity: 78 },
  { time: "16:00", incidents: 8, threats: 4, activity: 92 },
  { time: "20:00", incidents: 5, threats: 2, activity: 56 },
]

const recentIncidents = [
  {
    id: "INC_001",
    type: "Suspicious Activity",
    location: "Library Entrance",
    time: "15 min ago",
    severity: "medium",
    status: "investigating",
  },
  {
    id: "INC_002",
    type: "Fire Alert",
    location: "Library Storage",
    time: "32 min ago",
    severity: "high",
    status: "resolved",
  },
  {
    id: "INC_003",
    type: "After Hours Access",
    location: "Academic Building",
    time: "1 hour ago",
    severity: "low",
    status: "resolved",
  },
]

export function SecurityOverview() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {/* Campus Map Overview */}
      <Card className="col-span-2">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MapPin className="h-5 w-5" />
            Campus Security Status
          </CardTitle>
          <CardDescription>Real-time security overview across all buildings</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {/* Building Status */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Academic Building</span>
                  <Badge variant="outline" className="text-green-500 border-green-500">
                    Secure
                  </Badge>
                </div>
                <Progress value={95} className="h-2" />
                <p className="text-xs text-muted-foreground">12 sensors active</p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Library</span>
                  <Badge variant="outline" className="text-yellow-500 border-yellow-500">
                    Alert
                  </Badge>
                </div>
                <Progress value={78} className="h-2" />
                <p className="text-xs text-muted-foreground">8 sensors active, 1 alert</p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Student Center</span>
                  <Badge variant="outline" className="text-green-500 border-green-500">
                    Secure
                  </Badge>
                </div>
                <Progress value={100} className="h-2" />
                <p className="text-xs text-muted-foreground">15 sensors active</p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Dormitories</span>
                  <Badge variant="outline" className="text-green-500 border-green-500">
                    Secure
                  </Badge>
                </div>
                <Progress value={92} className="h-2" />
                <p className="text-xs text-muted-foreground">18 sensors active</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Recent Incidents */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="h-5 w-5" />
            Recent Incidents
          </CardTitle>
          <CardDescription>Latest security events</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {recentIncidents.map((incident) => (
              <div key={incident.id} className="flex items-start space-x-3 p-3 rounded-lg border border-border">
                <div
                  className={`h-2 w-2 rounded-full mt-2 ${
                    incident.severity === "high"
                      ? "bg-red-500"
                      : incident.severity === "medium"
                        ? "bg-yellow-500"
                        : "bg-green-500"
                  }`}
                />
                <div className="flex-1 space-y-1">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium">{incident.type}</p>
                    <Badge variant={incident.status === "resolved" ? "outline" : "secondary"}>{incident.status}</Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">{incident.location}</p>
                  <p className="text-xs text-muted-foreground">{incident.time}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Security Metrics Chart */}
      <Card className="col-span-2">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            24-Hour Security Metrics
          </CardTitle>
          <CardDescription>Incidents, threats, and activity levels</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer
            config={{
              incidents: {
                label: "Incidents",
                color: "hsl(var(--chart-1))",
              },
              threats: {
                label: "Threats",
                color: "hsl(var(--chart-2))",
              },
              activity: {
                label: "Activity",
                color: "hsl(var(--chart-3))",
              },
            }}
            className="h-[300px]"
          >
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={securityMetrics}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="time" />
                <YAxis />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Line type="monotone" dataKey="incidents" stroke="var(--color-incidents)" strokeWidth={2} />
                <Line type="monotone" dataKey="threats" stroke="var(--color-threats)" strokeWidth={2} />
                <Line type="monotone" dataKey="activity" stroke="var(--color-activity)" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>

      {/* AI Threat Assessment */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5" />
            AI Threat Assessment
          </CardTitle>
          <CardDescription>Predictive security analysis</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm">Overall Risk Level</span>
                <Badge variant="outline" className="text-green-500 border-green-500">
                  LOW
                </Badge>
              </div>
              <Progress value={25} className="h-2" />
              <p className="text-xs text-muted-foreground">AI Confidence: 87%</p>
            </div>

            <div className="space-y-2">
              <h4 className="text-sm font-medium">Risk Factors</h4>
              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span>Suspicious Activity</span>
                  <span className="text-yellow-500">Medium</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span>After Hours Access</span>
                  <span className="text-green-500">Low</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span>Equipment Status</span>
                  <span className="text-green-500">Good</span>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <h4 className="text-sm font-medium">Recommendations</h4>
              <ul className="text-xs text-muted-foreground space-y-1">
                <li>• Increase patrols near Library entrance</li>
                <li>• Review access logs for anomalies</li>
                <li>• Schedule maintenance for offline sensors</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
