"use client"

import { useState } from "react"
import { quickSamples } from "@/lib/nlp-tests"
import { Button } from "@/components/ui/button"

interface ExamplePromptsProps {
  onSelectExample: (example: string) => void
}

export default function ExamplePrompts({ onSelectExample }: ExamplePromptsProps) {
  const [isExpanded, setIsExpanded] = useState(false)

  return (
    <div className="space-y-3">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center gap-2"
      >
        <span>{isExpanded ? "▼" : "▶"}</span>
        <span>Need inspiration? See example descriptions</span>
      </button>

      {isExpanded && (
        <div className="grid gap-2 sm:grid-cols-2 animate-in fade-in slide-in-from-top-2">
          {quickSamples.map((sample, index) => (
            <button
              key={index}
              onClick={() => onSelectExample(sample)}
              className="text-left p-3 rounded-lg border border-border/40 bg-card/50 hover:bg-card hover:border-primary/40 transition-all text-sm group"
            >
              <span className="text-muted-foreground group-hover:text-foreground transition-colors">
                {sample}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
