"use client"

import Link from "next/link"
import SkinTypeCard from "./skin-type-card"
import ConcernsGrid from "./concerns-grid"
import ConflictWarnings from "./conflict-warnings"
import { Button } from "./ui/button"
import { BookOpen } from "lucide-react"

interface ResultsProps {
  data: {
    skinType: string | null
    concerns: string[]
    allIngredients: string[]
    warnings: string[]
    userInput: string
    skinTypeConfidence?: number
    concernConfidences?: Record<string, number>
    severityIndicators?: Record<string, string>
    summary?: string
  }
}

export default function AnalysisResults({ data }: ResultsProps) {
  return (
    <div className="space-y-8 fade-in">
      <div className="rounded-2xl border border-border/50 bg-gradient-to-br from-card/80 to-card/40 backdrop-blur-xl p-8 sm:p-10 glow-effect">
        <div className="mb-8">
          <h2 className="text-3xl font-light text-foreground mb-2">Your Analysis Results</h2>
          <p className="text-sm text-muted-foreground">Based on your skin description</p>
          
          {data.summary && (
            <div className="mt-4 p-4 rounded-lg bg-primary/5 border border-primary/20">
              <p className="text-sm text-foreground/90">{data.summary}</p>
            </div>
          )}
        </div>

        {data.skinType && <SkinTypeCard skinType={data.skinType} confidence={data.skinTypeConfidence} />}

        {data.concerns.length > 0 && (
          <div>
            <ConcernsGrid 
              concerns={data.concerns} 
              confidences={data.concernConfidences}
              severities={data.severityIndicators}
            />
            
            {/* Link to Ingredients Encyclopedia */}
            <div className="mt-6 text-center">
              <Link href="/ingredients">
                <Button variant="outline" className="gap-2">
                  <BookOpen className="h-4 w-4" />
                  Browse All Ingredients
                </Button>
              </Link>
            </div>
          </div>
        )}

        {data.concerns.length === 0 && data.skinType && (
          <div className="rounded-xl bg-accent/10 border border-accent/30 p-5 scale-in">
            <p className="text-sm text-foreground/80 flex items-start gap-3">
              <span className="text-lg flex-shrink-0">✓</span>
              <span>
                No specific concerns detected. Focus on maintenance: gentle cleanser, moisturizer, and SPF 30+ daily.
              </span>
            </p>
          </div>
        )}

        {data.warnings.length > 0 && <ConflictWarnings warnings={data.warnings} />}

        {!data.skinType && data.concerns.length === 0 && (
          <div className="text-center py-8">
            <p className="text-muted-foreground">
              Could not detect specific skin type. Try providing more details about your skin condition.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
