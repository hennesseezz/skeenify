/**
 * Example demonstrating the enhanced NLP capabilities
 * This can be integrated into the skin analyzer form component
 */

import { analyzeUserInput } from "@/lib/skin-analyzer"

interface AnalysisExample {
  input: string
  description: string
  expectedBehavior: string
}

export const nlpExamples: AnalysisExample[] = [
  {
    input: "My skin feels very greasy and shiny, especially on my T-zone",
    description: "Synonym Recognition - English",
    expectedBehavior:
      "Detects 'oily' skin type even though 'greasy' and 'shiny' are used instead of 'oily'. Recognizes 'T-zone' as combination skin indicator.",
  },
  {
    input: "I don't really have acne, my skin is pretty clear",
    description: "Negation Handling",
    expectedBehavior:
      "Correctly reduces acne concern score due to negation ('don't'). Recognizes positive sentiment despite acne keyword presence.",
  },
  {
    input: "Kulit saya sangat berminyak dan memiliki banyak jerawat",
    description: "Multi-language Support - Indonesian",
    expectedBehavior:
      "Correctly identifies 'berminyak' (oily) and 'jerawat' (acne) despite being in Indonesian. Detects 'sangat' intensifier.",
  },
  {
    input: "I have severe wrinkles around my eyes and some sagging on my jawline",
    description: "Synonym Recognition with Context",
    expectedBehavior:
      "Detects anti-aging concerns from 'wrinkles', 'eyes' (crow's feet context), and 'sagging'. High intensity from 'severe'.",
  },
  {
    input: "My skin is not dry, it's actually quite dehydrated and needs hydration",
    description: "Complex Negation and Synonyms",
    expectedBehavior:
      "Correctly handles negation of 'dry' but recognizes 'dehydrated' as hydration concern. Understands semantic nuance.",
  },
  {
    input: "I'm struggling with dark spots, pigmentation issues, and some scarring from old breakouts",
    description: "Multiple Concerns with Context",
    expectedBehavior:
      "Identifies pigmentation concern from 'dark spots' and 'pigmentation'. Connects 'scarring' to acne history.",
  },
  {
    input: "My face gets really red and itchy, especially when I use new products",
    description: "Sensitivity Detection",
    expectedBehavior:
      "Identifies sensitive skin concern. Recognizes 'red' and 'itchy' as sensitivity indicators. Contextual understanding of trigger.",
  },
  {
    input: "I barely get any breakouts, my skin is just slightly oily",
    description: "Intensity and Modulation",
    expectedBehavior:
      "Low intensity for acne ('barely'). Moderate intensity for oily ('slightly'). Balanced analysis.",
  },
]

export function demonstrateNLPEnhancement() {
  console.log("=== NLP Enhancement Demonstration ===\n")

  for (const example of nlpExamples) {
    console.log(`📝 ${example.description}`)
    console.log(`Input: "${example.input}"`)

    const result = analyzeUserInput(example.input)

    console.log(`\nAnalysis Results:`)
    console.log(`  • Detected Skin Type: ${result.skinType}`)
    console.log(`  • Concerns: ${result.concerns.join(", ") || "None"}`)
    console.log(`  • Confidence Score: ${(result.confidenceScore * 100).toFixed(1)}%`)
    console.log(`  • Language: ${result.textAnalysis.language.toUpperCase()}`)
    console.log(`  • Sentiment: ${result.textAnalysis.sentiment}`)

    if (result.skinTypeMatches && result.skinTypeMatches.length > 0) {
      console.log(`  • Top Matches:`)
      for (const match of result.skinTypeMatches.slice(0, 3)) {
        console.log(`    - ${match.keyword}: ${(match.score * 100).toFixed(0)}%`)
      }
    }

    console.log(`\nExpected Behavior:`)
    console.log(`  ${example.expectedBehavior}`)
    console.log(`\n${"─".repeat(70)}\n`)
  }
}

/**
 * Utility interface for displaying analysis results
 * Shows how to use the enhanced analyzer
 */
export interface EnhancedAnalysisDisplayProps {
  analysisResult: ReturnType<typeof analyzeUserInput>
}

// Helper function to format analysis results for display
export function formatAnalysisResults(analysisResult: ReturnType<typeof analyzeUserInput>) {
  return {
    skinType: analysisResult.skinType ? analysisResult.skinType : "Not detected",
    concerns: analysisResult.concerns.length > 0 ? analysisResult.concerns : ["None detected"],
    confidence: `${(analysisResult.confidenceScore * 100).toFixed(0)}%`,
    language: analysisResult.textAnalysis.language.toUpperCase(),
    sentiment: analysisResult.textAnalysis.sentiment,
    topMatches: analysisResult.skinTypeMatches ? analysisResult.skinTypeMatches.slice(0, 3) : [],
  }
}
