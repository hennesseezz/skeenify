"use client"

import type React from "react"

import { useState } from "react"
import { analyzeUserInput, checkConflicts, knowledgeBase } from "@/lib/skin-analyzer"

interface FormProps {
  onAnalysis: (data: any) => void
  isAnalyzing: boolean
}

export default function SkinAnalyzerForm({ onAnalysis, isAnalyzing }: FormProps) {
  const [input, setInput] = useState("")
  const [error, setError] = useState("")
  const [isFocused, setIsFocused] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (!input.trim()) {
      setError("Please tell us about your skin condition")
      return
    }

    const { skinType, concerns } = analyzeUserInput(input)
    const allIngredients: string[] = []

    concerns.forEach((concern: string) => {
      allIngredients.push(...(knowledgeBase.concerns as any)[concern].ingredients)
    })

    const warnings = checkConflicts(allIngredients)

    onAnalysis({
      skinType,
      concerns,
      allIngredients: [...new Set(allIngredients)],
      warnings,
      userInput: input,
    })
  }

  return (
    <form onSubmit={handleSubmit} className="scale-in space-y-6">
      <div className="space-y-4">
        <div>
          <label className="block text-base font-medium text-foreground mb-4">Describe your skin</label>
          <div
            className={`relative rounded-xl transition-all duration-300 ${isFocused ? "ring-2 ring-primary/40" : ""}`}
          >
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              placeholder="E.g., My skin is oily with breakouts on my T-zone. I also have some dark spots from acne scars."
              className="w-full h-36 rounded-xl border border-border bg-card/50 px-4 py-3 text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none transition-all resize-none backdrop-blur-sm"
            />
            <div className="absolute bottom-3 right-3 text-xs text-muted-foreground">{input.length} characters</div>
          </div>
        </div>

        <div className="rounded-lg bg-gradient-to-r from-primary/10 via-accent/5 to-primary/10 px-4 py-3 backdrop-blur-sm">
          <p className="text-sm text-foreground/80">
            <span className="font-semibold text-accent">Pro Tip:</span> Mention your skin type
            (oily/dry/combination/sensitive) and any concerns (acne/aging/dark spots/redness/dryness) for better
            results.
          </p>
        </div>

        {error && (
          <div className="scale-in rounded-lg bg-destructive/10 border border-destructive/30 px-4 py-3 text-sm text-destructive/90">
            {error}
          </div>
        )}
      </div>

      <button
        type="submit"
        disabled={isAnalyzing}
        className="w-full rounded-xl bg-primary px-6 py-3.5 font-medium text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/20 disabled:opacity-50 disabled:cursor-not-allowed active:scale-95"
      >
        {isAnalyzing ? (
          <span className="flex items-center justify-center gap-2">
            <span className="animate-spin inline-block">⟳</span> Analyzing your skin
          </span>
        ) : (
          "Analyze My Skin"
        )}
      </button>
    </form>
  )
}
