"use client"

import { useState } from "react"
import SkinAnalyzerForm from "@/components/skin-analyzer-form"
import AnalysisResults from "@/components/analysis-results"
import Header from "@/components/header"

export default function Home() {
  const [analysisData, setAnalysisData] = useState<any>(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)

  const handleAnalysis = (data: any) => {
    setIsAnalyzing(true)
    setTimeout(() => {
      setAnalysisData(data)
      setIsAnalyzing(false)
    }, 600)
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-background via-background to-secondary/5">
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-0 -left-32 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 -right-32 w-96 h-96 bg-accent/5 rounded-full blur-3xl"></div>
      </div>

      <Header />

      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="slide-in-up space-y-8">
          {!analysisData ? (
            <SkinAnalyzerForm onAnalysis={handleAnalysis} isAnalyzing={isAnalyzing} />
          ) : (
            <div className="space-y-8">
              <button
                onClick={() => setAnalysisData(null)}
                className="group inline-flex items-center gap-2 text-sm text-muted-foreground transition-all hover:text-foreground hover:translate-x-[-4px]"
              >
                <span className="transition-transform group-hover:scale-110">←</span> New Analysis
              </button>
              <AnalysisResults data={analysisData} />
            </div>
          )}
        </div>
      </div>
    </main>
  )
}
