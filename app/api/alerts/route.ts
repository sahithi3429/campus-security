import { generateText } from "ai"

// Mock database for alerts (in a real app, this would be a proper database)
const alertsDB = [
  {
    id: "ALT_001",
    title: "Suspicious Activity Detected",
    message: "AI has detected suspicious loitering behavior at Library Entrance. Recommend investigation.",
    priority: "medium",
    type: "predictive",
    location: "Library Entrance",
    building: "Library",
    createdAt: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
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
    createdAt: new Date(Date.now() - 32 * 60 * 1000).toISOString(),
    assignedTo: "SEC_001",
    status: "acknowledged",
    incidentId: "INC_002",
    aiConfidence: 95,
  },
]

export async function GET() {
  try {
    return Response.json({
      alerts: alertsDB,
      total: alertsDB.length,
      active: alertsDB.filter((a) => a.status !== "resolved").length,
    })
  } catch (error) {
    console.error("Get Alerts Error:", error)
    return Response.json({ error: "Failed to fetch alerts" }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const { type, sensorData, incidentData } = await request.json()

    if (type === "create") {
      // Use AI to generate alert based on sensor/incident data
      const { text } = await generateText({
        model: "openai/gpt-4o-mini",
        prompt: `You are a campus security AI system. Based on the following data, generate a security alert:

Sensor Data: ${JSON.stringify(sensorData)}
Incident Data: ${JSON.stringify(incidentData)}

Generate a JSON response with:
- title: Brief alert title
- message: Detailed alert message
- priority: low/medium/high/critical
- type: immediate/predictive/maintenance
- recommendedAction: What security personnel should do
- aiConfidence: confidence score 0-100

The alert should be professional, actionable, and appropriate for security personnel.`,
      })

      let alertData
      try {
        alertData = JSON.parse(text)
      } catch {
        // Fallback alert
        alertData = {
          title: "Security Alert Generated",
          message: "AI has detected a potential security concern requiring attention.",
          priority: "medium",
          type: "predictive",
          recommendedAction: "Investigate the reported area",
          aiConfidence: 75,
        }
      }

      const newAlert = {
        id: `ALT_${Date.now()}`,
        ...alertData,
        location: sensorData?.location || "Unknown Location",
        building: sensorData?.building || "Unknown Building",
        createdAt: new Date().toISOString(),
        assignedTo: null,
        status: "pending",
        incidentId: incidentData?.id || null,
      }

      alertsDB.unshift(newAlert)

      return Response.json({ alert: newAlert, success: true })
    }

    return Response.json({ error: "Invalid request type" }, { status: 400 })
  } catch (error) {
    console.error("Create Alert Error:", error)
    return Response.json({ error: "Failed to create alert" }, { status: 500 })
  }
}

export async function PATCH(request: Request) {
  try {
    const { alertId, action, data } = await request.json()

    const alertIndex = alertsDB.findIndex((a) => a.id === alertId)
    if (alertIndex === -1) {
      return Response.json({ error: "Alert not found" }, { status: 404 })
    }

    switch (action) {
      case "acknowledge":
        alertsDB[alertIndex].status = "acknowledged"
        alertsDB[alertIndex].acknowledgedAt = new Date().toISOString()
        alertsDB[alertIndex].acknowledgedBy = data.userId
        break

      case "assign":
        alertsDB[alertIndex].assignedTo = data.personnelId
        break

      case "resolve":
        alertsDB[alertIndex].status = "resolved"
        alertsDB[alertIndex].resolvedAt = new Date().toISOString()
        alertsDB[alertIndex].resolution = data.resolution
        break

      case "escalate":
        alertsDB[alertIndex].priority = data.newPriority
        alertsDB[alertIndex].escalatedAt = new Date().toISOString()
        break

      default:
        return Response.json({ error: "Invalid action" }, { status: 400 })
    }

    return Response.json({ alert: alertsDB[alertIndex], success: true })
  } catch (error) {
    console.error("Update Alert Error:", error)
    return Response.json({ error: "Failed to update alert" }, { status: 500 })
  }
}
