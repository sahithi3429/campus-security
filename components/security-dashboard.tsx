"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { AlertTriangle, Shield, Activity, Users, Bell } from "lucide-react"
import { SecurityOverview } from "./security-overview"
import { RealTimeMonitoring } from "./real-time-monitoring"
import { AlertsPanel } from "./alerts-panel"
import { AnalyticsPanel } from "./analytics-panel"
import { SensorGrid } from "./sensor-grid"
import { LiveDataFeed } from "./live-data-feed"

export function SecurityDashboard() {
  const [currentTime, setCurrentTime] = useState(new Date())
  const [activeAlerts, setActiveAlerts] = useState(3)
  const [systemStatus, setSystemStatus] = useState<"operational" | "warning" | "critical">("operational")

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="flex h-16 items-center justify-between px-6">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Shield className="h-8 w-8 text-primary" />
              <div>
                <h1 className="text-xl font-semibold">Campus Security Command</h1>
                <p className="text-sm text-muted-foreground">Predictive Analytics & Monitoring</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-right">
              <div className="text-sm font-medium">{currentTime.toLocaleTimeString()}</div>
              <div className="text-xs text-muted-foreground">{currentTime.toLocaleDateString()}</div>
            </div>

            <div className="flex items-center gap-2">
              <div
                className={`h-2 w-2 rounded-full ${
                  systemStatus === "operational"
                    ? "bg-green-500"
                    : systemStatus === "warning"
                      ? "bg-yellow-500"
                      : "bg-red-500"
                }`}
              />
              <span className="text-sm capitalize">{systemStatus}</span>
            </div>

            {activeAlerts > 0 && (
              <Button variant="outline" size="sm" className="relative bg-transparent">
                <Bell className="h-4 w-4" />
                <Badge variant="destructive" className="absolute -right-2 -top-2 h-5 w-5 rounded-full p-0 text-xs">
                  {activeAlerts}
                </Badge>
              </Button>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 space-y-6 p-6">
        {/* Quick Stats */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Sensors</CardTitle>
              <Activity className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-500">47/50</div>
              <p className="text-xs text-muted-foreground">94% operational</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Alerts</CardTitle>
              <AlertTriangle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-yellow-500">{activeAlerts}</div>
              <p className="text-xs text-muted-foreground">2 high priority</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Personnel On Duty</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">12</div>
              <p className="text-xs text-muted-foreground">4 supervisors, 8 guards</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Threat Level</CardTitle>
              <Shield className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-500">LOW</div>
              <p className="text-xs text-muted-foreground">AI confidence: 87%</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Dashboard Tabs */}
        <Tabs defaultValue="overview" className="space-y-4">
          <TabsList className="grid w-full grid-cols-6">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="monitoring">Live Monitoring</TabsTrigger>
            <TabsTrigger value="alerts">Alerts</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="sensors">Sensors</TabsTrigger>
            <TabsTrigger value="datafeed">Live Data</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-4">
            <SecurityOverview />
          </TabsContent>

          <TabsContent value="monitoring" className="space-y-4">
            <RealTimeMonitoring />
          </TabsContent>

          <TabsContent value="alerts" className="space-y-4">
            <AlertsPanel />
          </TabsContent>

          <TabsContent value="analytics" className="space-y-4">
            <AnalyticsPanel />
          </TabsContent>

          <TabsContent value="sensors" className="space-y-4">
            <SensorGrid />
          </TabsContent>

          <TabsContent value="datafeed" className="space-y-4">
            <LiveDataFeed />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
