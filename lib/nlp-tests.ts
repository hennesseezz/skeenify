/**
 * NLP Engine Test Cases
 * Demonstrates semantic analysis, synonym handling, and context detection
 */

import {
  expandWithSynonyms,
  calculateSemanticSimilarity,
  hasNegation,
  detectIntensity,
  scoreKeywordMatch,
  analyzeForSkinType,
  analyzeTextComprehensively,
  detectLanguage,
} from "./nlp-engine"

export function runNLPTests() {
  console.log("=== Advanced NLP Engine Tests ===\n")

  // Test 1: Synonym Expansion
  console.log("TEST 1: Synonym Expansion")
  console.log("------------------------")
  const text1 = "My skin is very oily and shiny"
  const expanded = expandWithSynonyms(text1)
  console.log(`Input: "${text1}"`)
  console.log(`Expanded keywords: ${Array.from(expanded).slice(0, 10).join(", ")}...`)
  console.log(`Total expanded: ${expanded.size} words\n`)

  // Test 2: Semantic Similarity
  console.log("TEST 2: Semantic Similarity")
  console.log("---------------------------")
  const pairs = [
    ["pimple", "zit"],
    ["dry", "dehydrated"],
    ["wrinkle", "line"],
    ["oily", "greasy"],
  ]
  for (const [word1, word2] of pairs) {
    const similarity = calculateSemanticSimilarity(word1, word2)
    console.log(`Similarity("${word1}", "${word2}"): ${(similarity * 100).toFixed(1)}%`)
  }
  console.log()

  // Test 3: Negation Detection
  console.log("TEST 3: Negation Detection")
  console.log("--------------------------")
  const negationTests = [
    "I have a lot of pimples",
    "I don't have pimples",
    "My skin is not oily",
    "I barely have any breakouts",
  ]
  for (const testPhrase of negationTests) {
    const hasNeg = hasNegation(testPhrase, "pimple") || hasNegation(testPhrase, "oily")
    console.log(`"${testPhrase}" => Negated: ${hasNeg}`)
  }
  console.log()

  // Test 4: Intensity Detection
  console.log("TEST 4: Intensity Detection")
  console.log("---------------------------")
  const intensityTests = [
    "My skin is oily",
    "My skin is very oily",
    "My skin is extremely oily",
    "My skin is slightly oily",
  ]
  for (const testPhrase of intensityTests) {
    const intensity = detectIntensity(testPhrase, "oily")
    console.log(`"${testPhrase}" => Intensity: ${(intensity * 100).toFixed(0)}%`)
  }
  console.log()

  // Test 5: Keyword Match Scoring
  console.log("TEST 5: Keyword Match Scoring")
  console.log("------------------------------")
  const matchTests = [
    "I have severe acne with blackheads",
    "I don't really have acne",
    "My skin has some pimples",
    "I'm not prone to breakouts",
  ]
  for (const testPhrase of matchTests) {
    const acneScore = scoreKeywordMatch(testPhrase, "acne")
    console.log(`"${testPhrase}"`)
    console.log(`  Score: ${(acneScore.score * 100).toFixed(1)}% | Negated: ${acneScore.hasNegation} | Intensity: ${(acneScore.intensity * 100).toFixed(0)}%`)
  }
  console.log()

  // Test 6: Skin Type Analysis with Context
  console.log("TEST 6: Skin Type Analysis with Context")
  console.log("---------------------------------------")
  const skinTypeTests = [
    {
      text: "My face is very greasy and shiny, especially in my t-zone",
      expectedType: "Oily",
    },
    {
      text: "My skin feels tight and dry, it's peeling",
      expectedType: "Dry",
    },
    {
      text: "I have both oily areas and dry patches",
      expectedType: "Combination",
    },
  ]

  const skinKeywords = {
    oily: ["greasy", "shiny", "oil", "sebum", "slick", "oily"],
    dry: ["dry", "cracking", "peeling", "dehydrated"],
    combination: ["both", "t-zone", "mixed"],
  }

  for (const test of skinTypeTests) {
    console.log(`Input: "${test.text}"`)
    for (const [type, keywords] of Object.entries(skinKeywords)) {
      const result = analyzeForSkinType(test.text, keywords)
      if (result.totalScore > 0) {
        console.log(`  ${type}: Score ${(result.totalScore * 100).toFixed(1)}%`)
      }
    }
    console.log()
  }

  // Test 7: Language Detection
  console.log("TEST 7: Language Detection")
  console.log("--------------------------")
  const langTests = [
    "I have very oily skin with acne breakouts",
    "Kulit saya berminyak dan memiliki jerawat",
    "My skin is dry and saya memiliki wrinkles",
  ]
  for (const testPhrase of langTests) {
    const lang = detectLanguage(testPhrase)
    console.log(`"${testPhrase}" => Language: ${lang.toUpperCase()}`)
  }
  console.log()

  // Test 8: Comprehensive Text Analysis
  console.log("TEST 8: Comprehensive Text Analysis")
  console.log("-----------------------------------")
  const comprehensiveTests = [
    "I absolutely love my skincare routine - my skin looks amazing!",
    "My skin is terrible, I hate these persistent pimples and scars",
    "My skin is okay, nothing special",
  ]
  for (const testPhrase of comprehensiveTests) {
    const analysis = analyzeTextComprehensively(testPhrase)
    console.log(`"${testPhrase}"`)
    console.log(`  Language: ${analysis.language} | Sentiment: ${analysis.sentiment} | Confidence: ${(analysis.confidence * 100).toFixed(0)}%`)
    console.log()
  }

  console.log("=== Tests Complete ===")
}

// Run tests if this file is executed directly
if (typeof window === "undefined") {
  runNLPTests()
}
