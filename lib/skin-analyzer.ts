export const knowledgeBase = {
  skinTypes: {
    oily: {
      keywords: ["greasy", "shiny", "oil", "sebum", "slick", "oily", "berminyak", "kilap", "mengkilap"],
      advice: "Use gel-based or foaming cleanser. Look for oil-free, lightweight moisturizers with matte finishes.",
      avoid: "Heavy occlusives like mineral oil or petrolatum that can clog pores.",
    },
    dry: {
      keywords: [
        "flakey",
        "tight",
        "rough",
        "dry",
        "cracking",
        "peeling",
        "dehydrated",
        "kering",
        "kasar",
        "pecah",
        "mengelupas",
      ],
      advice:
        "Use cream-based cleansers. Look for humectants (Glycerin, Urea) and occlusives (Petrolatum, Dimethicone).",
      avoid: "Hot water and alcohol-based toners.",
    },
    combination: {
      keywords: ["combination", "t-zone", "both", "mixed", "oily and dry", "kombinasi", "campuran"],
      advice: "Use balanced cleansers. Consider lighter products for T-zone and richer creams for cheeks.",
      avoid: "Heavy creams on oily areas.",
    },
    sensitive: {
      keywords: [
        "red",
        "burning",
        "sting",
        "itch",
        "sensitive",
        "rosacea",
        "reactive",
        "sensitif",
        "merah",
        "perih",
        "gatal",
      ],
      advice: "Use simple formulas. PHAs (Gluconolactone) for gentle exfoliation and Chamomile for soothing.",
      avoid: "Strong acids, heavy fragrance, and rough physical scrubs.",
    },
  },
  concerns: {
    acne: {
      keywords: [
        "pimple",
        "breakout",
        "zits",
        "acne",
        "whitehead",
        "blackhead",
        "congested",
        "jerawat",
        "komedo",
        "bruntusan",
      ],
      ingredients: ["Salicylic Acid", "Benzoyl Peroxide", "Niacinamide", "Retinoids", "Sulfur", "Tea Tree Oil"],
    },
    aging: {
      keywords: [
        "wrinkle",
        "line",
        "sagging",
        "age",
        "aging",
        "crow's feet",
        "fine lines",
        "keriput",
        "penuaan",
        "kendur",
      ],
      ingredients: ["Retinol", "Vitamin C", "Peptides", "Hyaluronic Acid", "Niacinamide", "Vitamin E"],
    },
    pigmentation: {
      keywords: [
        "spot",
        "scar",
        "dark",
        "hyper",
        "pigment",
        "sun spot",
        "discoloration",
        "dull",
        "bekas",
        "noda",
        "hitam",
        "kusam",
      ],
      ingredients: ["Vitamin C", "Kojic Acid", "Glycolic Acid", "Niacinamide", "Retinoids", "Licorice Root"],
    },
    redness: {
      keywords: ["redness", "inflamed", "rosacea", "irritated", "flushed", "kemerahan", "iritasi", "meradang"],
      ingredients: ["Centella Asiatica", "Niacinamide", "Azelaic Acid", "Chamomile", "Green Tea Extract"],
    },
    hydration: {
      keywords: ["thirsty", "dehydrated", "plump", "water", "dehidrasi", "lembab", "kering"],
      ingredients: ["Hyaluronic Acid", "Glycerin", "Polyhydroxy Acids (PHAs)"],
    },
  },
}

export const conflicts = {
  Retinol: {
    conflictsWith: ["Benzoyl Peroxide", "High % AHAs (Glycolic/Lactic)", "Vitamin C (at same time)"],
    reason:
      "Can cause excessive irritation or deactivate ingredients. Use Retinol at night and Vitamin C in the morning.",
  },
  "Salicylic Acid": {
    conflictsWith: ["Retinol", "High % Glycolic Acid"],
    reason: "Risk of over-exfoliation. Can damage skin barrier and cause irritation.",
  },
  "Benzoyl Peroxide": {
    conflictsWith: ["Retinol", "Vitamin C"],
    reason: "Can cause oxidation and excessive dryness when mixed with Retinol.",
  },
}

import {
  scoreKeywordMatch,
  analyzeForSkinType,
  analyzeTextComprehensively,
  expandWithSynonyms,
} from "./nlp-engine"

export function analyzeUserInput(input: string) {
  input = input.toLowerCase().trim()

  // Use comprehensive text analysis to understand language and sentiment
  const textAnalysis = analyzeTextComprehensively(input)

  let detectedType = null
  const skinScores: Record<string, number> = {}
  const skinMatches: Record<string, Array<{ keyword: string; score: number }>> = {}

  // Analyze skin types with semantic matching
  for (const [skinType, data] of Object.entries(knowledgeBase.skinTypes)) {
    const analysisResult = analyzeForSkinType(input, (data as any).keywords)
    skinScores[skinType] = analysisResult.totalScore
    skinMatches[skinType] = analysisResult.matches
  }

  const maxScore = Math.max(...Object.values(skinScores))
  if (maxScore > 0) {
    // Get the skin type with highest semantic match score
    detectedType = Object.keys(skinScores).reduce((a, b) => (skinScores[a] > skinScores[b] ? a : b))
  }

  // Analyze concerns with semantic matching
  const detectedConcerns: Array<{ concern: string; score: number }> = []
  for (const [concern, data] of Object.entries(knowledgeBase.concerns)) {
    const analysisResult = analyzeForSkinType(input, (data as any).keywords)
    if (analysisResult.totalScore > 0) {
      detectedConcerns.push({
        concern,
        score: analysisResult.totalScore,
      })
    }
  }

  // Sort concerns by score (descending)
  const sortedConcerns = detectedConcerns.sort((a, b) => b.score - a.score)

  return {
    skinType: detectedType,
    concerns: sortedConcerns.map((c) => c.concern),
    confidenceScore: maxScore / Math.max(1, Object.values(skinScores).reduce((a, b) => a + b, 0)),
    textAnalysis,
    skinTypeMatches: skinMatches[detectedType!] || [],
  }
}

export function checkConflicts(ingredients: string[]) {
  const warnings: string[] = []
  const ingredientSet = new Set(ingredients.map((i) => i.toLowerCase()))

  for (const [ingredient, conflictData] of Object.entries(conflicts)) {
    if (Array.from(ingredientSet).some((i) => i.includes(ingredient.toLowerCase()))) {
      for (const conflictItem of (conflictData as any).conflictsWith) {
        const conflictKey = conflictItem.split(" ")[0].toLowerCase()
        if (Array.from(ingredientSet).some((i) => i.includes(conflictKey))) {
          warnings.push(`⚠️ ${ingredient} + ${conflictItem}: ${(conflictData as any).reason}`)
        }
      }
    }
  }

  return [...new Set(warnings)]
}
