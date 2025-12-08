# Skeenify - NLP-Enhanced Skin Analyzer

Skin analysis application dengan advanced NLP engine untuk semantic analysis, synonym expansion, dan negation detection.

## Quick Start

### 1. Install Dependencies
```bash
pnpm install
# atau
npm install
# atau
yarn install
```

### 2. Run Development Server
```bash
pnpm dev
# atau
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser.

## Features

### NLP Engine (lib/nlp-engine.ts)
- **Semantic Analysis**: N-gram based similarity calculation (Jaccard)
- **Synonym Expansion**: 100+ bidirectional synonym pairs
- **Negation Detection**: Context-aware negation (5-word lookback)
- **Intensity Measurement**: 0-1 scale for severity detection
- **Language Detection**: English/Indonesian/Mixed
- **Sentiment Analysis**: Positive/Negative/Neutral classification
- **Conflict Detection**: Ingredient interaction mapping

### Skin Analysis
- **4 Skin Types**: Oily, Dry, Combination, Sensitive
- **5 Concerns**: Acne, Aging, Pigmentation, Redness, Hydration
- **26+ Ingredients**: Recommended products with conflict detection
- **Confidence Scoring**: 0-100% accuracy per analysis

## NLP Engine Functions

```typescript
// 1. Expand keywords with synonyms
expandWithSynonyms(text: string): string

// 2. Calculate semantic similarity (0-1 score)
calculateSemanticSimilarity(str1: string, str2: string): number

// 3. Detect negation in text
hasNegation(text: string, keyword: string): boolean

// 4. Measure intensity (0-1 scale)
detectIntensity(text: string): number

// 5. Score keyword match with all factors
scoreKeywordMatch(text: string, keyword: string): number

// 6. Analyze for specific skin type
analyzeForSkinType(text: string, keywords: string[]): number

// 7. Full text analysis
analyzeTextComprehensively(text: string): TextAnalysis

// Plus 3 more utility functions
```

## Technologies

- **Framework**: Next.js 16.0.3 with React 19.2.0
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Shadcn UI
- **Package Manager**: pnpm
- **NLP**: Pure TypeScript (no external ML libraries)

