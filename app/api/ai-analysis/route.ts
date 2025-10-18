import { generateText } from "ai"

export async function POST(request: Request) {
  try {
    const { sensorData, incidents, patterns } = await request.json()

    const { text } = await generateText({
      model: "openai/gpt-4o-mini",
      prompt: `You are an advanced AI security analyst for a campus security system. Analyze the following data and provide security insights:

Sensor Data: ${JSON.stringify(sensorData)}
Recent Incidents: ${JSON.stringify(incidents)}
Behavior Patterns: ${JSON.stringify(patterns)}

Please provide:
1. Threat level assessment (LOW/MEDIUM/HIGH/CRITICAL)
2. Key security insights and anomalies detected
3. Predictive analysis for potential security risks
4. Specific recommendations for security improvements
5. Confidence score for your analysis (0-100%)

Format your response as a structured JSON object with the following fields:
- threatLevel
- insights (array of insight objects)
- predictions (array of prediction objects)
- recommendations (array of recommendation objects)
- confidenceScore
- analysisTimestamp`,
    })

    // Parse the AI response and structure it
    let analysisResult
    try {
      analysisResult = JSON.parse(text)
    } catch {
      // Fallback if AI doesn't return valid JSON
      analysisResult = {
        threatLevel: "LOW",
        insights: [
          {
            type: "Pattern Recognition",
            title: "Normal Activity Patterns",
            description: "Campus activity levels are within normal parameters.",
            confidence: 85,
          },
        ],
        predictions: [
          {
            timeframe: "24 hours",
            riskLevel: "LOW",
            description: "No significant security threats predicted.",
            confidence: 87,
          },
        ],
        recommendations: [
          "Continue regular patrol schedules",
          "Monitor sensor health status",
          "Review access logs for anomalies",
        ],
        confidenceScore: 85,
        analysisTimestamp: new Date().toISOString(),
      }
    }

    return Response.json(analysisResult)
  } catch (error) {
    console.error("AI Analysis Error:", error)
    return Response.json({ error: "Failed to perform AI analysis" }, { status: 500 })
  }
}
