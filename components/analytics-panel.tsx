"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Brain, TrendingUp, AlertTriangle, Target, Clock, MapPin, Activity, Zap } from "lucide-react"

// Predictive analytics data
const threatPredictions = [
  { time: "00:00", risk: 15, incidents: 2, confidence: 85 },
  { time: "04:00", risk: 8, incidents: 1, confidence: 92 },
  { time: "08:00", risk: 35, incidents: 4, confidence: 78 },
  { time: "12:00", risk: 65, incidents: 6, confidence: 82 },
  { time: "16:00", risk: 78, incidents: 8, confidence: 75 },
  { time: "20:00", risk: 45, incidents: 5, confidence: 88 },
]

const riskFactors = [
  { factor: "Time of Day", value: 75, impact: "high" },
  { factor: "Weather Conditions", value: 45, impact: "medium" },
  { factor: "Campus Events", value: 60, impact: "high" },
  { factor: "Historical Patterns", value: 85, impact: "high" },
  { factor: "Sensor Reliability", value: 95, impact: "medium" },
  { factor: "Personnel Coverage", value: 80, impact: "high" },
]

const behaviorPatterns = [
  { pattern: "Normal Traffic", value: 65, color: "#22c55e" },
  { pattern: "Suspicious Activity", value: 15, color: "#f59e0b" },
  { pattern: "After Hours Access", value: 12, color: "#ef4444" },
  { pattern: "Maintenance Activity", value: 8, color: "#3b82f6" },
]

const locationRisk = [
  { location: "Library", risk: 75, incidents: 12, trend: "increasing" },
  { location: "Academic Building", risk: 45, incidents: 8, trend: "stable" },
  { location: "Student Center", risk: 30, incidents: 5, trend: "decreasing" },
  { location: "Dormitories", risk: 25, incidents: 3, trend: "stable" },
  { location: "Parking Areas", risk: 55, incidents: 7, trend: "increasing" },
]

const aiInsights = [
  {
    id: 1,
    type: "Pattern Recognition",
    title: "Increased Activity Pattern Detected",
    description:
      "AI has identified a 23% increase in suspicious activity near the Library entrance during evening hours (6-8 PM) over the past week.",
    confidence: 87,
    recommendation: "Increase patrol frequency during identified time window",
    priority: "medium",
    createdAt: "2 hours ago",
  },
  {
    id: 2,
    type: "Anomaly Detection",
    title: "Unusual Access Pattern",
    description:
      "Detected irregular keycard access patterns in Academic Building Room 205. Multiple failed attempts followed by successful access.",
    confidence: 92,
    recommendation: "Review access logs and verify user authorization",
    priority: "high",
    createdAt: "45 minutes ago",
  },
  {
    id: 3,
    type: "Predictive Alert",
    title: "Potential Equipment Failure",
    description:
      "Camera CAM_005 showing degraded performance metrics. Predicted failure probability: 78% within next 48 hours.",
    confidence: 78,
    recommendation: "Schedule immediate maintenance inspection",
    priority: "medium",
    createdAt: "1 hour ago",
  },
]

const securityRadarData = [
  { subject: "Perimeter Security", A: 85, fullMark: 100 },
  { subject: "Access Control", A: 92, fullMark: 100 },
  { subject: "Surveillance Coverage", A: 78, fullMark: 100 },
  { subject: "Response Time", A: 88, fullMark: 100 },
  { subject: "Threat Detection", A: 82, fullMark: 100 },
  { subject: "Personnel Readiness", A: 90, fullMark: 100 },
]

export function AnalyticsPanel() {
  const [selectedInsight, setSelectedInsight] = useState<number | null>(null)
  const [aiProcessing, setAiProcessing] = useState(false)

  const runAIAnalysis = async () => {
    setAiProcessing(true)
    // Simulate AI processing time
    setTimeout(() => {
      setAiProcessing(false)
      console.log("AI analysis completed")
    }, 3000)
  }

  return (
    <div className="space-y-6">
      {/* AI Control Panel */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Brain className="h-5 w-5" />
                AI Security Analytics Engine
              </CardTitle>
              <CardDescription>Advanced predictive security analysis and threat assessment</CardDescription>
            </div>
            <Button onClick={runAIAnalysis} disabled={aiProcessing} className="flex items-center gap-2">
              {aiProcessing ? (
                <>
                  <div className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                  Processing...
                </>
              ) : (
                <>
                  <Zap className="h-4 w-4" />
                  Run Analysis
                </>
              )}
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm">AI Confidence</span>
                <span className="text-sm font-medium">87%</span>
              </div>
              <Progress value={87} className="h-2" />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm">Threat Level</span>
                <Badge variant="outline" className="text-green-500 border-green-500">
                  LOW
                </Badge>
              </div>
              <Progress value={25} className="h-2" />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm">Predictions Active</span>
                <span className="text-sm font-medium">12</span>
              </div>
              <Progress value={75} className="h-2" />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm">Model Accuracy</span>
                <span className="text-sm font-medium">94.2%</span>
              </div>
              <Progress value={94} className="h-2" />
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="predictions" className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="predictions">Threat Predictions</TabsTrigger>
          <TabsTrigger value="patterns">Behavior Analysis</TabsTrigger>
          <TabsTrigger value="insights">AI Insights</TabsTrigger>
          <TabsTrigger value="assessment">Risk Assessment</TabsTrigger>
        </TabsList>

        <TabsContent value="predictions" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            {/* Threat Prediction Chart */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5" />
                  24-Hour Threat Prediction
                </CardTitle>
                <CardDescription>AI-predicted security risk levels</CardDescription>
              </CardHeader>
              <CardContent>
                <ChartContainer
                  config={{
                    risk: {
                      label: "Risk Level",
                      color: "hsl(var(--chart-1))",
                    },
                    confidence: {
                      label: "AI Confidence",
                      color: "hsl(var(--chart-2))",
                    },
                  }}
                  className="h-[300px]"
                >
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={threatPredictions}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="time" />
                      <YAxis />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Line type="monotone" dataKey="risk" stroke="var(--color-risk)" strokeWidth={3} />
                      <Line
                        type="monotone"
                        dataKey="confidence"
                        stroke="var(--color-confidence)"
                        strokeWidth={2}
                        strokeDasharray="5 5"
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </CardContent>
            </Card>

            {/* Location Risk Analysis */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="h-5 w-5" />
                  Location Risk Analysis
                </CardTitle>
                <CardDescription>Risk assessment by campus location</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {locationRisk.map((location) => (
                    <div key={location.location} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">{location.location}</span>
                        <div className="flex items-center gap-2">
                          <Badge
                            variant="outline"
                            className={
                              location.trend === "increasing"
                                ? "text-red-500 border-red-500"
                                : location.trend === "decreasing"
                                  ? "text-green-500 border-green-500"
                                  : "text-yellow-500 border-yellow-500"
                            }
                          >
                            {location.trend}
                          </Badge>
                          <span className="text-sm text-muted-foreground">{location.incidents} incidents</span>
                        </div>
                      </div>
                      <Progress value={location.risk} className="h-2" />
                      <p className="text-xs text-muted-foreground">Risk Level: {location.risk}%</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="patterns" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            {/* Behavior Pattern Distribution */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="h-5 w-5" />
                  Behavior Pattern Distribution
                </CardTitle>
                <CardDescription>AI-classified activity patterns</CardDescription>
              </CardHeader>
              <CardContent>
                <ChartContainer
                  config={{
                    value: {
                      label: "Percentage",
                      color: "hsl(var(--chart-1))",
                    },
                  }}
                  className="h-[300px]"
                >
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={behaviorPatterns}
                        cx="50%"
                        cy="50%"
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                        label={({ pattern, value }) => `${pattern}: ${value}%`}
                      >
                        {behaviorPatterns.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <ChartTooltip content={<ChartTooltipContent />} />
                    </PieChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </CardContent>
            </Card>

            {/* Risk Factors Analysis */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5" />
                  Risk Factors Analysis
                </CardTitle>
                <CardDescription>Contributing factors to security risk</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {riskFactors.map((factor) => (
                    <div key={factor.factor} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">{factor.factor}</span>
                        <Badge
                          variant="outline"
                          className={
                            factor.impact === "high"
                              ? "text-red-500 border-red-500"
                              : factor.impact === "medium"
                                ? "text-yellow-500 border-yellow-500"
                                : "text-green-500 border-green-500"
                          }
                        >
                          {factor.impact} impact
                        </Badge>
                      </div>
                      <Progress value={factor.value} className="h-2" />
                      <p className="text-xs text-muted-foreground">Influence: {factor.value}%</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="insights" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            {/* AI Insights List */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Brain className="h-5 w-5" />
                  AI-Generated Insights
                </CardTitle>
                <CardDescription>Latest security insights from AI analysis</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {aiInsights.map((insight) => (
                    <div
                      key={insight.id}
                      className={`p-4 rounded-lg border cursor-pointer transition-colors ${
                        selectedInsight === insight.id
                          ? "border-primary bg-muted/50"
                          : "border-border hover:bg-muted/30"
                      }`}
                      onClick={() => setSelectedInsight(insight.id)}
                    >
                      <div className="space-y-2">
                        <div className="flex items-start justify-between">
                          <h4 className="text-sm font-medium text-balance">{insight.title}</h4>
                          <Badge
                            variant="outline"
                            className={
                              insight.priority === "high"
                                ? "text-red-500 border-red-500"
                                : insight.priority === "medium"
                                  ? "text-yellow-500 border-yellow-500"
                                  : "text-green-500 border-green-500"
                            }
                          >
                            {insight.priority}
                          </Badge>
                        </div>

                        <p className="text-xs text-muted-foreground text-pretty">{insight.description}</p>

                        <div className="flex items-center justify-between">
                          <Badge variant="secondary">{insight.type}</Badge>
                          <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            <Clock className="h-3 w-3" />
                            {insight.createdAt}
                          </div>
                        </div>

                        <div className="flex items-center justify-between">
                          <span className="text-xs text-muted-foreground">Confidence: {insight.confidence}%</span>
                          <Progress value={insight.confidence} className="h-1 w-20" />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Insight Details */}
            <Card>
              <CardHeader>
                <CardTitle>Insight Details</CardTitle>
                <CardDescription>
                  {selectedInsight ? "Detailed analysis and recommendations" : "Select an insight to view details"}
                </CardDescription>
              </CardHeader>
              <CardContent>
                {selectedInsight ? (
                  <div className="space-y-4">
                    {(() => {
                      const insight = aiInsights.find((i) => i.id === selectedInsight)
                      if (!insight) return null

                      return (
                        <>
                          <div className="space-y-2">
                            <h3 className="font-medium text-balance">{insight.title}</h3>
                            <Badge variant="secondary">{insight.type}</Badge>
                          </div>

                          <div className="space-y-2">
                            <h4 className="text-sm font-medium">Analysis</h4>
                            <p className="text-sm text-muted-foreground text-pretty">{insight.description}</p>
                          </div>

                          <div className="space-y-2">
                            <h4 className="text-sm font-medium">AI Recommendation</h4>
                            <p className="text-sm text-pretty">{insight.recommendation}</p>
                          </div>

                          <div className="grid grid-cols-2 gap-4 text-sm">
                            <div>
                              <span className="text-muted-foreground">Priority:</span>
                              <Badge
                                variant="outline"
                                className={`ml-2 ${
                                  insight.priority === "high"
                                    ? "text-red-500 border-red-500"
                                    : insight.priority === "medium"
                                      ? "text-yellow-500 border-yellow-500"
                                      : "text-green-500 border-green-500"
                                }`}
                              >
                                {insight.priority}
                              </Badge>
                            </div>
                            <div>
                              <span className="text-muted-foreground">Confidence:</span>
                              <span className="ml-2">{insight.confidence}%</span>
                            </div>
                          </div>

                          <div className="flex gap-2">
                            <Button size="sm" className="flex-1">
                              Implement Recommendation
                            </Button>
                            <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                              Create Alert
                            </Button>
                          </div>
                        </>
                      )
                    })()}
                  </div>
                ) : (
                  <div className="flex items-center justify-center h-64 text-muted-foreground">
                    <div className="text-center">
                      <Brain className="h-12 w-12 mx-auto mb-4 opacity-50" />
                      <p>Select an insight to view details</p>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="assessment" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            {/* Security Radar Chart */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5" />
                  Security Assessment Radar
                </CardTitle>
                <CardDescription>Comprehensive security posture analysis</CardDescription>
              </CardHeader>
              <CardContent>
                <ChartContainer
                  config={{
                    A: {
                      label: "Score",
                      color: "hsl(var(--chart-1))",
                    },
                  }}
                  className="h-[300px]"
                >
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart data={securityRadarData}>
                      <PolarGrid />
                      <PolarAngleAxis dataKey="subject" />
                      <PolarRadiusAxis angle={90} domain={[0, 100]} />
                      <Radar
                        name="Security Score"
                        dataKey="A"
                        stroke="var(--color-A)"
                        fill="var(--color-A)"
                        fillOpacity={0.3}
                      />
                      <ChartTooltip content={<ChartTooltipContent />} />
                    </RadarChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </CardContent>
            </Card>

            {/* Overall Assessment */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5" />
                  Overall Security Assessment
                </CardTitle>
                <CardDescription>AI-powered comprehensive security evaluation</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-green-500 mb-2">B+</div>
                    <p className="text-sm text-muted-foreground">Overall Security Grade</p>
                  </div>

                  <div className="space-y-3">
                    <div className="space-y-1">
                      <div className="flex justify-between text-sm">
                        <span>Threat Detection</span>
                        <span className="text-green-500">Excellent</span>
                      </div>
                      <Progress value={92} className="h-2" />
                    </div>

                    <div className="space-y-1">
                      <div className="flex justify-between text-sm">
                        <span>Response Readiness</span>
                        <span className="text-green-500">Good</span>
                      </div>
                      <Progress value={85} className="h-2" />
                    </div>

                    <div className="space-y-1">
                      <div className="flex justify-between text-sm">
                        <span>Coverage Gaps</span>
                        <span className="text-yellow-500">Moderate</span>
                      </div>
                      <Progress value={68} className="h-2" />
                    </div>

                    <div className="space-y-1">
                      <div className="flex justify-between text-sm">
                        <span>Equipment Health</span>
                        <span className="text-green-500">Excellent</span>
                      </div>
                      <Progress value={94} className="h-2" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h4 className="text-sm font-medium">Key Recommendations</h4>
                    <ul className="text-xs text-muted-foreground space-y-1">
                      <li>• Increase surveillance coverage in parking areas</li>
                      <li>• Implement additional motion sensors in Library</li>
                      <li>• Schedule maintenance for aging equipment</li>
                      <li>• Enhance after-hours patrol protocols</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
