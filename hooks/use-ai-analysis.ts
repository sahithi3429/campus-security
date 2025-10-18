"use client"

import { useState, useCallback } from "react"

interface AIAnalysisResult {
  threatLevel: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL"
  insights: Array<{
    type: string
    title: string
    description: string
    confidence: number
  }>
  predictions: Array<{
    timeframe: string
    riskLevel: string
    description: string
    confidence: number
  }>
  recommendations: string[]
  confidenceScore: number
  analysisTimestamp: string
}

export function useAIAnalysis() {
  const [analysisResult, setAnalysisResult] = useState<AIAnalysisResult | null>(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const runAnalysis = useCallback(async (sensorData: any, incidents: any, patterns: any) => {
    setIsAnalyzing(true)
    setError(null)

    try {
      const response = await fetch("/api/ai-analysis", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          sensorData,
          incidents,
          patterns,
        }),
      })

      if (!response.ok) {
        throw new Error("Failed to run AI analysis")
      }

      const result = await response.json()
      setAnalysisResult(result)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Analysis failed")
    } finally {
      setIsAnalyzing(false)
    }
  }, [])

  return {
    analysisResult,
    isAnalyzing,
    error,
    runAnalysis,
  }
}
