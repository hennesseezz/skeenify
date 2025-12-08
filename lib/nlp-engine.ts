/**
 * Advanced NLP Engine for Semantic Analysis
 * Handles synonyms, context detection, and semantic similarity
 * without requiring external API calls during runtime
 */

// Synonym mapping for better understanding of related terms
const synonymMap: Record<string, string[]> = {
  // Skin texture synonyms
  greasy: ["oily", "slick", "shiny", "slippery", "glossy", "berminyak", "mengkilap", "kilap"],
  oily: ["greasy", "slick", "shiny", "slippery", "glossy", "berminyak", "mengkilap"],
  dry: ["parched", "desiccated", "moisture-lacking", "cracked", "kering", "gersang", "kekeringan"],
  rough: ["bumpy", "textured", "coarse", "uneven", "kasar", "bergelombang"],
  tight: ["uncomfortable", "restricted", "feeling-tight", "kencang"],
  flaky: ["peeling", "scaling", "exfoliating", "mengelupas", "mengelupas"],
  dehydrated: ["lacking-water", "parched", "dry-feeling", "dehidrasi"],
  flakey: ["peeling", "scaling", "exfoliating", "mengelupas"],

  // Acne-related synonyms
  pimple: ["zit", "bump", "spot", "blemish", "breakout", "jerawat", "bruntusan", "komedo"],
  zits: ["pimples", "bumps", "spots", "blemishes", "jerawat"],
  breakout: ["pimples", "acne", "outbreak", "worsening"],
  whitehead: ["comedone", "closed-comedone", "spot", "komedo-putih"],
  blackhead: ["comedone", "open-comedone", "darkhead", "komedo-hitam"],
  congested: ["clogged", "blocked", "pore-clogged", "tersumbat"],
  acne: ["pimples", "breakout", "zits", "blemishes", "jerawat"],

  // Anti-aging synonyms
  wrinkle: ["line", "crease", "fold", "crow's-feet", "fine-line", "keriput", "garis-halus"],
  sagging: ["drooping", "loose", "slack", "ptosis", "kendur", "mengendor"],
  aging: ["aging", "getting-older", "age-related", "penuaan", "tanda-usia"],
  "crow's feet": ["eye-wrinkles", "fine-lines", "periorbital-lines"],
  "fine lines": ["light-wrinkles", "subtle-lines", "garis-halus"],

  // Pigmentation synonyms
  spot: ["mark", "blemish", "patch", "noda", "bintik"],
  scar: ["mark", "blemish", "indentation", "bekas"],
  dark: ["dark-spot", "hyperpigmented", "discolored", "hitam", "gelap"],
  hyperpigmentation: ["dark-spots", "discoloration", "pigment-issue"],
  discoloration: ["uneven-tone", "dark-spots", "spotting", "pigment-issue"],
  dull: ["lackluster", "tired-looking", "grayish", "kusam", "pucat"],

  // Redness & irritation synonyms
  redness: ["red", "flushed", "inflamed", "irritated", "kemerahan"],
  inflamed: ["red", "swollen", "irritated", "meradang"],
  rosacea: ["chronic-redness", "persistent-redness", "sensitive-redness"],
  irritated: ["sensitive", "reactive", "uncomfortable", "iritasi"],
  flushed: ["red", "warm-feeling", "reactive"],

  // Hydration synonyms
  thirsty: ["dehydrated", "lacking-hydration", "need-moisture"],
  plump: ["full", "hydrated", "bouncy", "elastic", "moisturized"],
  dewy: ["hydrated", "glossy", "luminous", "glowing"],
  hydrated: ["moisturized", "plump", "supple", "fresh"],

  // Sensitivity synonyms
  sensitive: ["reactive", "delicate", "fragile", "intolerant", "sensitif"],
  reactive: ["sensitive", "easily-irritated", "intolerant"],
  burning: ["stinging", "hot", "uncomfortable", "panas", "perih"],
  stinging: ["burning", "pricking", "tingling", "perih"],
  itchy: ["itching", "irritating", "tickling", "gatal"],
}

// Negative context words that indicate absence or negation
const negationWords = [
  "not",
  "no",
  "don't",
  "doesn't",
  "didn't",
  "won't",
  "wouldn't",
  "can't",
  "couldn't",
  "shouldn't",
  "barely",
  "hardly",
  "seldom",
  "never",
  "none",
  "bukan",
  "tidak",
  "tidak-ada",
  "tanpa",
  "jangan",
]

const intensifierWords = [
  "very",
  "extremely",
  "highly",
  "severely",
  "significantly",
  "quite",
  "really",
  "quite",
  "too",
  "sangat",
  "amat",
  "sekali",
  "sangat-sekali",
]

/**
 * Expands text with synonyms for better keyword matching
 */
export function expandWithSynonyms(text: string): Set<string> {
  const normalized = text.toLowerCase().trim()
  const words = normalized.match(/[\w-]+/g) || []
  const expandedWords = new Set<string>()

  for (const word of words) {
    expandedWords.add(word)

    // Check if word is a key in synonym map
    if (synonymMap[word]) {
      for (const synonym of synonymMap[word]) {
        expandedWords.add(synonym)
      }
    }

    // Reverse lookup: find keys that have this word as a synonym
    for (const [key, synonyms] of Object.entries(synonymMap)) {
      if (synonyms.includes(word)) {
        expandedWords.add(key)
      }
    }
  }

  return expandedWords
}

/**
 * Check if a phrase contains negation that might reverse meaning
 */
export function hasNegation(phrase: string, keyword: string): boolean {
  const normalized = phrase.toLowerCase()
  const wordBoundary = /[\s,;]/

  // Find the position of the keyword
  const keywordRegex = new RegExp(`\\b${keyword}\\b`)
  const match = normalized.match(keywordRegex)

  if (!match) return false

  const keywordPos = match.index || 0
  // Look for negation words within 10 words before the keyword
  const beforeKeyword = normalized.substring(Math.max(0, keywordPos - 100), keywordPos)
  const beforeWords = beforeKeyword.match(/[\w-]+/g) || []

  // Check last few words for negation
  for (let i = Math.max(0, beforeWords.length - 5); i < beforeWords.length; i++) {
    if (negationWords.includes(beforeWords[i])) {
      return true
    }
  }

  return false
}

/**
 * Calculate semantic similarity between two strings (0-1 score)
 * Uses character n-grams and simple cosine similarity
 */
export function calculateSemanticSimilarity(str1: string, str2: string): number {
  const s1 = str1.toLowerCase().trim()
  const s2 = str2.toLowerCase().trim()

  // Exact match
  if (s1 === s2) return 1.0

  // Check if one contains the other
  if (s1.includes(s2) || s2.includes(s1)) {
    const shorterLen = Math.min(s1.length, s2.length)
    const longerLen = Math.max(s1.length, s2.length)
    return shorterLen / longerLen
  }

  // Generate character bigrams
  const getBigrams = (str: string): Map<string, number> => {
    const bigrams = new Map<string, number>()
    for (let i = 0; i < str.length - 1; i++) {
      const bigram = str.substring(i, i + 2)
      bigrams.set(bigram, (bigrams.get(bigram) || 0) + 1)
    }
    return bigrams
  }

  const bigrams1 = getBigrams(s1)
  const bigrams2 = getBigrams(s2)

  // Calculate intersection and union
  let intersection = 0
  for (const [bigram, count1] of bigrams1) {
    const count2 = bigrams2.get(bigram) || 0
    intersection += Math.min(count1, count2)
  }

  let union = 0
  const allBigrams = new Set([...bigrams1.keys(), ...bigrams2.keys()])
  for (const bigram of allBigrams) {
    union += Math.max(bigrams1.get(bigram) || 0, bigrams2.get(bigram) || 0)
  }

  return union === 0 ? 0 : intersection / union
}

/**
 * Detect intensity/confidence level of a symptom
 */
export function detectIntensity(phrase: string, keyword: string): number {
  const normalized = phrase.toLowerCase()
  const regex = new RegExp(`(\\w+\\s+)?${keyword}(\\s+\\w+)?`)
  const match = normalized.match(regex)

  if (!match) return 0.5 // neutral

  const context = match[0]
  let intensity = 0.5 // default neutral

  if (intensifierWords.some((w) => context.includes(w))) {
    intensity = 0.8 // high intensity
  }

  if (negationWords.some((w) => {
    const idx = normalized.indexOf(context)
    const before = normalized.substring(Math.max(0, idx - 50), idx)
    return w === before.trim().split(" ").pop()
  })) {
    intensity = 0.2 // negated, low intensity
  }

  return Math.min(1, Math.max(0, intensity))
}

/**
 * Extract context window around a keyword
 */
export function getContextWindow(text: string, keyword: string, windowSize: number = 50): string {
  const normalized = text.toLowerCase()
  const regex = new RegExp(`\\b${keyword}\\b`)
  const match = normalized.match(regex)

  if (!match) return ""

  const startIdx = match.index || 0
  const start = Math.max(0, startIdx - windowSize)
  const end = Math.min(normalized.length, startIdx + keyword.length + windowSize)

  return text.substring(start, end).trim()
}

/**
 * Score keyword match considering synonyms, negation, and intensity
 */
export function scoreKeywordMatch(
  text: string,
  keyword: string,
  maxScore: number = 1.0
): { score: number; hasNegation: boolean; intensity: number } {
  const expandedWords = expandWithSynonyms(text)
  const normalizedKeyword = keyword.toLowerCase()

  let baseScore = 0
  let foundMatch = false

  // Check direct word matches
  for (const word of expandedWords) {
    const similarity = calculateSemanticSimilarity(word, normalizedKeyword)
    if (similarity > 0.7) {
      baseScore = Math.max(baseScore, similarity)
      foundMatch = true
    }
  }

  if (!foundMatch) {
    return { score: 0, hasNegation: false, intensity: 0 }
  }

  // Check for negation
  const negated = hasNegation(text, normalizedKeyword)
  const negationMultiplier = negated ? 0.2 : 1.0

  // Detect intensity
  const intensity = detectIntensity(text, normalizedKeyword)
  const intensityAdjustment = intensity * 0.5 + 0.5 // Maps [0,1] to [0.5, 1]

  const finalScore = Math.min(maxScore, baseScore * negationMultiplier * intensityAdjustment)

  return {
    score: finalScore,
    hasNegation: negated,
    intensity,
  }
}

/**
 * Analyze text for all skin types with semantic matching
 */
export function analyzeForSkinType(
  text: string,
  skinTypeKeywords: string[]
): { matches: Array<{ keyword: string; score: number }>; totalScore: number } {
  const matches: Array<{ keyword: string; score: number }> = []
  let totalScore = 0

  for (const keyword of skinTypeKeywords) {
    const result = scoreKeywordMatch(text, keyword)
    if (result.score > 0) {
      matches.push({
        keyword,
        score: result.score,
      })
      totalScore += result.score
    }
  }

  return {
    matches: matches.sort((a, b) => b.score - a.score),
    totalScore,
  }
}

/**
 * Detect context patterns in text (combines multiple keywords)
 */
export function detectContextPattern(text: string, pattern: string[]): number {
  const normalized = text.toLowerCase()
  let patternScore = 0
  let matchCount = 0

  for (const keyword of pattern) {
    const result = scoreKeywordMatch(text, keyword)
    if (result.score > 0) {
      patternScore += result.score
      matchCount++
    }
  }

  if (matchCount === 0) return 0

  // Average score weighted by how many keywords matched
  const consistency = matchCount / pattern.length
  return (patternScore / matchCount) * consistency
}

/**
 * Language detection (simple heuristic)
 */
export function detectLanguage(text: string): "en" | "id" | "mixed" {
  const indonesianMarkers = [
    "dan",
    "yang",
    "untuk",
    "atau",
    "adalah",
    "dari",
    "dengan",
    "di",
    "ke",
    "ini",
    "itu",
    "saya",
    "anda",
  ]
  const englishMarkers = [
    "and",
    "the",
    "is",
    "are",
    "to",
    "for",
    "with",
    "or",
    "from",
    "in",
    "at",
    "my",
    "your",
  ]

  const words = text.toLowerCase().match(/\b\w+\b/g) || []
  let idCount = 0
  let enCount = 0

  for (const word of words) {
    if (indonesianMarkers.includes(word)) idCount++
    if (englishMarkers.includes(word)) enCount++
  }

  if (idCount > enCount) return "id"
  if (enCount > idCount) return "en"
  return "mixed"
}

/**
 * Comprehensive text analysis returning detailed metrics
 */
export interface TextAnalysisResult {
  language: "en" | "id" | "mixed"
  sentiment: "positive" | "negative" | "neutral"
  confidence: number
  negationPresent: boolean
  expandedKeywords: string[]
}

export function analyzeTextComprehensively(text: string): TextAnalysisResult {
  const language = detectLanguage(text)
  const expanded = expandWithSynonyms(text)
  const hasNegation = negationWords.some((w) => text.toLowerCase().includes(` ${w} `))

  // Simple sentiment detection
  const positive = ["good", "love", "best", "excellent", "great", "bagus", "indah", "sempurna"]
  const negative = ["bad", "hate", "worst", "terrible", "awful", "buruk", "jelek", "mengerikan"]

  let posCount = 0
  let negCount = 0

  const normalizedText = text.toLowerCase()
  for (const word of positive) {
    if (normalizedText.includes(word)) posCount++
  }
  for (const word of negative) {
    if (normalizedText.includes(word)) negCount++
  }

  let sentiment: "positive" | "negative" | "neutral" = "neutral"
  if (posCount > negCount) sentiment = "positive"
  if (negCount > posCount) sentiment = "negative"

  return {
    language,
    sentiment,
    confidence: Math.abs(posCount - negCount) / Math.max(posCount + negCount, 1),
    negationPresent: hasNegation,
    expandedKeywords: Array.from(expanded),
  }
}
