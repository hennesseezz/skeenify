/**
 * Comprehensive Skincare Ingredient Database
 * Contains detailed information about each ingredient recommended by the system
 */

export interface IngredientInfo {
  id: string
  name: string
  category: string
  description: string
  benefits: string[]
  howItWorks: string
  bestFor: string[]
  concentration: string
  usage: {
    when: string
    frequency: string
    tips: string[]
  }
  contraindications: string[]
  pairsWith: string[]
  avoidsConflictWith: string[]
  sideEffects: string[]
  pregnancy: string
  scientificName?: string
  sources?: string[]
  funFacts?: string[]
}

export const ingredientsDatabase: Record<string, IngredientInfo> = {
  "salicylic-acid": {
    id: "salicylic-acid",
    name: "Salicylic Acid",
    category: "BHA (Beta Hydroxy Acid)",
    description: "A lipid-soluble acid that penetrates deep into pores to dissolve oil and dead skin cells, making it highly effective for acne-prone skin.",
    benefits: [
      "Unclogs pores and prevents breakouts",
      "Reduces inflammation and redness",
      "Exfoliates dead skin cells",
      "Improves skin texture",
      "Minimizes appearance of pores"
    ],
    howItWorks: "Salicylic acid is oil-soluble, allowing it to penetrate sebum-filled pores. It breaks down the bonds between dead skin cells, facilitating their removal and preventing pore blockages.",
    bestFor: ["Oily skin", "Acne-prone skin", "Blackheads", "Whiteheads", "Enlarged pores"],
    concentration: "0.5-2% for leave-on products, up to 30% for professional peels",
    usage: {
      when: "PM (can be used AM if well-tolerated)",
      frequency: "Start 2-3x per week, gradually increase to daily",
      tips: [
        "Start with lower concentrations (0.5-1%)",
        "Always follow with moisturizer",
        "Must use SPF 30+ during the day",
        "Can cause initial purging (2-4 weeks)"
      ]
    },
    contraindications: [
      "Aspirin allergy (chemically similar)",
      "Very sensitive skin",
      "Eczema or psoriasis (without doctor approval)"
    ],
    pairsWith: ["Niacinamide", "Hyaluronic Acid", "Ceramides"],
    avoidsConflictWith: ["Retinol (same routine)", "High % AHAs", "Benzoyl Peroxide"],
    sideEffects: ["Dryness", "Peeling", "Redness", "Initial purging"],
    pregnancy: "Generally considered safe in low concentrations (consult doctor)",
    scientificName: "2-Hydroxybenzoic acid",
    sources: ["Willow bark", "Synthetic production"],
    funFacts: [
      "Related to aspirin (both are salicylates)",
      "One of the most researched acne ingredients",
      "Can penetrate oil, unlike water-soluble AHAs"
    ]
  },
  
  "benzoyl-peroxide": {
    id: "benzoyl-peroxide",
    name: "Benzoyl Peroxide",
    category: "Antibacterial",
    description: "A powerful antibacterial agent that kills acne-causing bacteria and helps prevent antibiotic resistance, making it a first-line treatment for acne.",
    benefits: [
      "Kills acne-causing bacteria (P. acnes)",
      "Reduces inflammation",
      "Unclogs pores",
      "Prevents antibiotic resistance",
      "Fast-acting for breakouts"
    ],
    howItWorks: "Releases oxygen that kills anaerobic bacteria living in pores. Also has mild keratolytic properties that help shed dead skin cells.",
    bestFor: ["Inflammatory acne", "Pustules", "Cystic acne", "Bacterial acne"],
    concentration: "2.5-10% (2.5% is often as effective with less irritation)",
    usage: {
      when: "AM or PM (can bleach fabrics, be careful with pillowcases)",
      frequency: "Start once daily, can increase to twice daily",
      tips: [
        "Start with 2.5% to minimize irritation",
        "Use white towels and pillowcases (can bleach colored fabrics)",
        "Apply to dry skin",
        "Short-contact therapy: apply, wait 10 min, rinse off"
      ]
    },
    contraindications: ["Benzoyl peroxide allergy", "Extremely sensitive skin"],
    pairsWith: ["Niacinamide", "Hyaluronic Acid", "Adapalene (in some formulations)"],
    avoidsConflictWith: ["Retinol", "Vitamin C"],
    sideEffects: ["Dryness", "Redness", "Peeling", "Bleaching of hair/fabrics"],
    pregnancy: "Category C - consult your doctor",
    scientificName: "Dibenzoyl peroxide",
    funFacts: [
      "Works better at low concentrations (2.5%) with less irritation",
      "Can bleach fabrics - use white bedding",
      "Bacteria cannot become resistant to it"
    ]
  },

  "niacinamide": {
    id: "niacinamide",
    name: "Niacinamide",
    category: "Vitamin (B3)",
    description: "A multifunctional ingredient that addresses multiple skin concerns simultaneously, from acne to aging to hyperpigmentation.",
    benefits: [
      "Reduces inflammation and redness",
      "Minimizes pore appearance",
      "Regulates sebum production",
      "Brightens skin and fades hyperpigmentation",
      "Strengthens skin barrier",
      "Reduces fine lines and wrinkles"
    ],
    howItWorks: "Boosts ceramide production, reduces inflammation, inhibits melanosome transfer, and regulates sebaceous gland activity.",
    bestFor: ["All skin types", "Acne", "Redness", "Enlarged pores", "Hyperpigmentation", "Aging"],
    concentration: "2-10% (sweet spot is 5%)",
    usage: {
      when: "AM and/or PM",
      frequency: "Daily, once or twice",
      tips: [
        "One of the gentlest actives",
        "Can be used morning and night",
        "Plays well with most ingredients",
        "Results visible in 4-8 weeks"
      ]
    },
    contraindications: ["Rare allergic reactions"],
    pairsWith: ["Almost everything - Retinol, Vitamin C, AHAs, BHAs, SPF"],
    avoidsConflictWith: ["None (very compatible)"],
    sideEffects: ["Minimal - occasional flushing at high concentrations (>10%)"],
    pregnancy: "Safe",
    scientificName: "Nicotinamide",
    sources: ["Yeast", "Meat", "Fish", "Synthetic"],
    funFacts: [
      "One of the most versatile skincare ingredients",
      "Works for almost all skin concerns",
      "Myth busted: DOES work with Vitamin C (old myth)"
    ]
  },

  "retinol": {
    id: "retinol",
    name: "Retinol",
    category: "Retinoid (Vitamin A)",
    description: "The gold standard anti-aging ingredient backed by decades of research. Increases cell turnover and collagen production.",
    benefits: [
      "Reduces fine lines and wrinkles",
      "Increases collagen production",
      "Fades hyperpigmentation",
      "Treats acne",
      "Improves skin texture",
      "Evens skin tone"
    ],
    howItWorks: "Converts to retinoic acid in skin, speeds up cell turnover, stimulates collagen synthesis, and normalizes skin cell function.",
    bestFor: ["Aging skin", "Acne", "Sun damage", "Hyperpigmentation"],
    concentration: "0.01-1% (OTC), 0.025-0.1% (prescription)",
    usage: {
      when: "PM only (degrades in sunlight)",
      frequency: "Start 2x per week, gradually increase to nightly",
      tips: [
        "Start low and go slow",
        "Apply to completely dry skin (wait 20 min after cleansing)",
        "Use pea-sized amount for whole face",
        "MUST use SPF 50+ during the day",
        "Expect 'retinization' period (2-4 weeks of dryness/peeling)"
      ]
    },
    contraindications: [
      "Pregnancy and breastfeeding",
      "Active eczema or rosacea",
      "Recent waxing or laser treatments"
    ],
    pairsWith: ["Hyaluronic Acid", "Ceramides", "Niacinamide", "Peptides"],
    avoidsConflictWith: ["Benzoyl Peroxide (same time)", "High % AHAs", "Vitamin C (use separately)"],
    sideEffects: ["Dryness", "Peeling", "Redness", "Sensitivity", "Purging"],
    pregnancy: "AVOID - teratogenic",
    scientificName: "Retinol (Vitamin A1)",
    funFacts: [
      "Most researched anti-aging ingredient",
      "Gold standard according to dermatologists",
      "Takes 3-6 months to see full results"
    ]
  },

  "retinoids": {
    id: "retinoids",
    name: "Retinoids",
    category: "Vitamin A Derivatives",
    description: "A family of vitamin A derivatives including retinol, retinaldehyde, adapalene, and tretinoin. Prescription forms are more potent.",
    benefits: [
      "Anti-aging (reduces wrinkles)",
      "Treats acne",
      "Fades hyperpigmentation",
      "Improves texture",
      "Boosts collagen",
      "Normalizes skin cell turnover"
    ],
    howItWorks: "Binds to retinoic acid receptors in skin cells, regulating gene expression and cell behavior.",
    bestFor: ["Aging", "Acne", "Sun damage", "Texture issues"],
    concentration: "Varies by type (0.01-0.1% for retinol, higher for prescription)",
    usage: {
      when: "PM only",
      frequency: "Start 2-3x per week, build tolerance",
      tips: [
        "Retinol < Retinaldehyde < Adapalene < Tretinoin (strength order)",
        "Prescription forms work faster but are more irritating",
        "Never use during pregnancy",
        "Sun protection is mandatory"
      ]
    },
    contraindications: ["Pregnancy", "Breastfeeding", "Active infections"],
    pairsWith: ["Moisturizers", "Hyaluronic Acid", "Niacinamide"],
    avoidsConflictWith: ["Benzoyl Peroxide", "High % exfoliants"],
    sideEffects: ["Dryness", "Peeling", "Redness", "Photosensitivity"],
    pregnancy: "AVOID",
    funFacts: [
      "Tretinoin (Retin-A) is the prescription gold standard",
      "Adapalene (Differin) is now OTC in the US",
      "Takes 3-6 months for full results"
    ]
  },

  "vitamin-c": {
    id: "vitamin-c",
    name: "Vitamin C",
    category: "Antioxidant",
    description: "A powerful antioxidant that brightens skin, fades dark spots, and protects against environmental damage while boosting collagen.",
    benefits: [
      "Brightens skin tone",
      "Fades hyperpigmentation and dark spots",
      "Boosts collagen production",
      "Protects against free radicals",
      "Reduces inflammation",
      "Enhances sun protection (when used with SPF)"
    ],
    howItWorks: "Inhibits tyrosinase (reduces melanin), neutralizes free radicals, and is essential for collagen synthesis.",
    bestFor: ["Hyperpigmentation", "Dull skin", "Sun damage", "Aging", "All skin types"],
    concentration: "10-20% L-Ascorbic Acid (most effective), 5-10% for derivatives",
    usage: {
      when: "AM (best before SPF) or PM",
      frequency: "Daily",
      tips: [
        "Apply to clean, dry skin",
        "Wait 1-2 minutes before next product",
        "Store in dark, cool place (degrades in light/air)",
        "Look for airless pumps or dark bottles",
        "L-Ascorbic Acid is most effective but unstable"
      ]
    },
    contraindications: ["Rare allergies", "Very sensitive skin (may sting)"],
    pairsWith: ["Vitamin E", "Ferulic Acid", "SPF", "Hyaluronic Acid"],
    avoidsConflictWith: ["Benzoyl Peroxide", "Retinol (use at different times)"],
    sideEffects: ["Mild tingling", "Oxidation (turns orange = less effective)"],
    pregnancy: "Generally safe (consult doctor)",
    scientificName: "L-Ascorbic Acid (most potent form)",
    sources: ["Citrus fruits", "Synthetic production"],
    funFacts: [
      "Oxidizes easily (turns orange/brown)",
      "Works better with Vitamin E and Ferulic Acid",
      "Morning use enhances SPF protection"
    ]
  },

  "hyaluronic-acid": {
    id: "hyaluronic-acid",
    name: "Hyaluronic Acid",
    category: "Humectant",
    description: "A moisture-binding molecule that holds up to 1000x its weight in water, providing intense hydration without feeling heavy.",
    benefits: [
      "Intense hydration",
      "Plumps skin and reduces fine lines",
      "Lightweight texture",
      "Suitable for all skin types",
      "Strengthens skin barrier"
    ],
    howItWorks: "Draws water from the environment and deeper skin layers to hydrate the outer layers. Different molecular weights penetrate to different depths.",
    bestFor: ["Dehydrated skin", "All skin types", "Fine lines", "Dry patches"],
    concentration: "0.1-2% (varies by molecular weight)",
    usage: {
      when: "AM and PM",
      frequency: "Daily, twice",
      tips: [
        "Apply to damp skin for best results",
        "Layer under moisturizer to seal in",
        "In dry climates, mist face first or it can draw water OUT of skin",
        "Multiple molecular weights work at different depths"
      ]
    },
    contraindications: ["None (extremely safe)"],
    pairsWith: ["Everything - very compatible"],
    avoidsConflictWith: ["None"],
    sideEffects: ["Can be drying in very dry climates if not sealed with moisturizer"],
    pregnancy: "Safe",
    scientificName: "Sodium Hyaluronate",
    sources: ["Naturally in body", "Fermentation", "Animal sources (older methods)"],
    funFacts: [
      "Naturally produced by our bodies",
      "Production decreases with age",
      "Holds 1000x its weight in water",
      "Not actually an acid (pH neutral)"
    ]
  },

  "glycolic-acid": {
    id: "glycolic-acid",
    name: "Glycolic Acid",
    category: "AHA (Alpha Hydroxy Acid)",
    description: "The smallest AHA molecule that penetrates deeply to exfoliate, brighten, and improve texture. Derived from sugar cane.",
    benefits: [
      "Exfoliates dead skin cells",
      "Brightens and evens skin tone",
      "Reduces hyperpigmentation",
      "Improves texture",
      "Stimulates collagen production",
      "Reduces fine lines"
    ],
    howItWorks: "Breaks bonds between dead skin cells on the surface, revealing fresher skin underneath. Increases cell turnover.",
    bestFor: ["Sun damage", "Hyperpigmentation", "Dull skin", "Fine lines", "Texture"],
    concentration: "5-10% for home use, 20-70% for professional peels",
    usage: {
      when: "PM (increases sun sensitivity)",
      frequency: "Start 2-3x per week, build to 5-7x",
      tips: [
        "Start with lower concentrations",
        "Apply to dry skin",
        "Wait 20 minutes before moisturizer (if strong)",
        "MUST use SPF 30+ every day",
        "May cause purging initially"
      ]
    },
    contraindications: ["Very sensitive skin", "Active rosacea", "Open wounds"],
    pairsWith: ["Hyaluronic Acid", "Niacinamide", "Ceramides"],
    avoidsConflictWith: ["Retinol (same routine)", "Salicylic Acid", "Other AHAs"],
    sideEffects: ["Tingling", "Redness", "Peeling", "Sun sensitivity"],
    pregnancy: "Generally considered safe in low concentrations (consult doctor)",
    scientificName: "Hydroxyacetic acid",
    sources: ["Sugar cane", "Synthetic"],
    funFacts: [
      "Smallest AHA molecule = deepest penetration",
      "Cleopatra allegedly used milk baths (lactic acid, another AHA)",
      "Can be irritating - start slow"
    ]
  },

  "peptides": {
    id: "peptides",
    name: "Peptides",
    category: "Amino Acid Chains",
    description: "Short chains of amino acids that act as messengers, signaling skin to produce more collagen and repair itself.",
    benefits: [
      "Stimulates collagen production",
      "Improves skin firmness",
      "Reduces fine lines and wrinkles",
      "Supports skin repair",
      "Strengthens skin barrier"
    ],
    howItWorks: "Send signals to cells to produce collagen, elastin, and other proteins. Act as building blocks for skin structure.",
    bestFor: ["Aging skin", "Loss of firmness", "Fine lines", "Skin repair"],
    concentration: "Varies by peptide type (2-10%)",
    usage: {
      when: "AM and/or PM",
      frequency: "Daily",
      tips: [
        "Use consistently for 8-12 weeks for results",
        "Layer with other anti-aging ingredients",
        "Very gentle and suitable for sensitive skin",
        "Multiple peptides often work better together"
      ]
    },
    contraindications: ["Rare allergies"],
    pairsWith: ["Retinol", "Vitamin C", "Niacinamide", "Hyaluronic Acid"],
    avoidsConflictWith: ["None (very compatible)"],
    sideEffects: ["Minimal to none"],
    pregnancy: "Generally safe (consult doctor)",
    funFacts: [
      "Many different types: Matrixyl, Argireline, Copper peptides",
      "Called 'Botox in a bottle' (though less dramatic results)",
      "Takes time to see results (3+ months)"
    ]
  },

  "kojic-acid": {
    id: "kojic-acid",
    name: "Kojic Acid",
    category: "Tyrosinase Inhibitor",
    description: "A natural skin brightener derived from fungi that effectively fades dark spots and hyperpigmentation.",
    benefits: [
      "Fades dark spots and melasma",
      "Brightens skin tone",
      "Reduces hyperpigmentation",
      "Gentle alternative to hydroquinone"
    ],
    howItWorks: "Inhibits tyrosinase enzyme, preventing melanin production and reducing existing pigmentation.",
    bestFor: ["Hyperpigmentation", "Dark spots", "Melasma", "Post-acne marks"],
    concentration: "1-4%",
    usage: {
      when: "PM preferred (can be used AM with SPF)",
      frequency: "Daily or every other day",
      tips: [
        "Use with SPF religiously",
        "Can be combined with other brighteners",
        "Results in 4-8 weeks",
        "May cause photosensitivity"
      ]
    },
    contraindications: ["Allergy to fungi", "Very sensitive skin"],
    pairsWith: ["Vitamin C", "Niacinamide", "Licorice Root"],
    avoidsConflictWith: ["None major"],
    sideEffects: ["Mild irritation", "Contact dermatitis (rare)", "Sun sensitivity"],
    pregnancy: "Consult doctor (limited data)",
    scientificName: "5-hydroxy-2-(hydroxymethyl)-4H-pyran-4-one",
    sources: ["Fungi (especially Aspergillus)", "Fermentation"],
    funFacts: [
      "Discovered in Japan from fungi in rice production",
      "Alternative to hydroquinone (which is banned in some countries)"
    ]
  },

  "azelaic-acid": {
    id: "azelaic-acid",
    name: "Azelaic Acid",
    category: "Multifunctional Acid",
    description: "A gentle yet effective acid that treats acne, rosacea, and hyperpigmentation simultaneously. Suitable for sensitive skin.",
    benefits: [
      "Treats acne and rosacea",
      "Fades hyperpigmentation",
      "Reduces inflammation and redness",
      "Kills acne bacteria",
      "Evens skin tone",
      "Gentle on sensitive skin"
    ],
    howItWorks: "Normalizes keratinization, has antibacterial properties, inhibits tyrosinase, and has anti-inflammatory effects.",
    bestFor: ["Acne", "Rosacea", "Hyperpigmentation", "Sensitive skin", "Redness"],
    concentration: "10% (OTC), 15-20% (prescription)",
    usage: {
      when: "AM and/or PM",
      frequency: "Once or twice daily",
      tips: [
        "Gentle enough for sensitive skin",
        "Can be used long-term safely",
        "May cause tingling initially",
        "Works gradually (8-12 weeks)"
      ]
    },
    contraindications: ["Rare allergies"],
    pairsWith: ["Niacinamide", "Hyaluronic Acid", "Vitamin C"],
    avoidsConflictWith: ["None (very compatible)"],
    sideEffects: ["Mild tingling", "Temporary lightening of skin (resolves)"],
    pregnancy: "Generally considered safe (Category B)",
    scientificName: "Nonanedioic acid",
    sources: ["Grains (wheat, rye)", "Yeast", "Synthetic"],
    funFacts: [
      "One of the few actives safe for rosacea",
      "Prescription and OTC versions available",
      "Naturally occurring in grains"
    ]
  },

  "centella-asiatica": {
    id: "centella-asiatica",
    name: "Centella Asiatica",
    category: "Botanical Extract",
    description: "A healing herb known for soothing irritation, strengthening skin barrier, and promoting wound healing. Popular in K-beauty.",
    benefits: [
      "Soothes irritation and redness",
      "Promotes wound healing",
      "Strengthens skin barrier",
      "Antioxidant properties",
      "Reduces inflammation",
      "Improves hydration"
    ],
    howItWorks: "Contains active compounds (madecassoside, asiaticoside) that stimulate collagen synthesis and have anti-inflammatory effects.",
    bestFor: ["Sensitive skin", "Irritation", "Redness", "Barrier repair", "Post-procedure healing"],
    concentration: "Varies (extract percentage)",
    usage: {
      when: "AM and PM",
      frequency: "Daily",
      tips: [
        "Extremely gentle",
        "Great for calming reactive skin",
        "Can be used after procedures/peels",
        "Pairs well with actives to buffer irritation"
      ]
    },
    contraindications: ["Rare plant allergies"],
    pairsWith: ["Everything - very soothing"],
    avoidsConflictWith: ["None"],
    sideEffects: ["Minimal to none"],
    pregnancy: "Generally safe topically (avoid oral supplements)",
    scientificName: "Centella asiatica (Gotu Kola)",
    sources: ["Plant extract from Centella asiatica"],
    funFacts: [
      "Used in traditional medicine for centuries",
      "Called 'Tiger Grass' (legend: tigers roll in it to heal wounds)",
      "Star ingredient in K-beauty 'Cica' products"
    ]
  },

  "tea-tree-oil": {
    id: "tea-tree-oil",
    name: "Tea Tree Oil",
    category: "Essential Oil / Antibacterial",
    description: "A natural antibacterial and anti-inflammatory oil effective for treating acne with fewer side effects than benzoyl peroxide.",
    benefits: [
      "Kills acne bacteria",
      "Reduces inflammation",
      "Treats fungal infections",
      "Natural alternative to BP",
      "Soothes irritation"
    ],
    howItWorks: "Contains terpinen-4-ol that has antimicrobial and anti-inflammatory properties, killing P. acnes bacteria.",
    bestFor: ["Acne", "Oily skin", "Bacterial/fungal skin issues"],
    concentration: "5-15% (must be diluted)",
    usage: {
      when: "AM or PM",
      frequency: "Daily or as spot treatment",
      tips: [
        "NEVER use undiluted (can burn)",
        "Patch test first",
        "Can be drying - use moisturizer",
        "Takes 2-3 months for full results"
      ]
    },
    contraindications: ["Allergy to tea tree", "Should not be ingested"],
    pairsWith: ["Hyaluronic Acid", "Niacinamide"],
    avoidsConflictWith: ["Other strong actives (can be too drying)"],
    sideEffects: ["Dryness", "Contact dermatitis", "Burning if undiluted"],
    pregnancy: "Generally safe topically (avoid ingestion)",
    scientificName: "Melaleuca alternifolia oil",
    sources: ["Australian tea tree plant"],
    funFacts: [
      "Used by Australian aboriginals for centuries",
      "As effective as 5% benzoyl peroxide but slower",
      "Pure oil can be toxic if ingested"
    ]
  },

  "sulfur": {
    id: "sulfur",
    name: "Sulfur",
    category: "Keratolytic / Antibacterial",
    description: "An ancient acne treatment with antibacterial and exfoliating properties. Gentle enough for sensitive, rosacea-prone skin.",
    benefits: [
      "Treats acne",
      "Absorbs excess oil",
      "Mild exfoliation",
      "Antibacterial properties",
      "Safe for rosacea-prone skin"
    ],
    howItWorks: "Mild keratolytic that breaks down dead skin cells and has antimicrobial effects. Reduces sebum production.",
    bestFor: ["Acne", "Oily skin", "Rosacea-prone skin", "Sensitive skin"],
    concentration: "3-10%",
    usage: {
      when: "PM (can be used AM)",
      frequency: "Daily or as needed",
      tips: [
        "Has a distinctive smell",
        "Gentle option for sensitive skin",
        "Can be combined with other acne treatments",
        "Spot treat or use as mask"
      ]
    },
    contraindications: ["Sulfur allergy (rare)"],
    pairsWith: ["Niacinamide", "Hyaluronic Acid"],
    avoidsConflictWith: ["Can be drying with other strong actives"],
    sideEffects: ["Dryness", "Mild peeling", "Distinctive odor"],
    pregnancy: "Generally considered safe",
    funFacts: [
      "One of the oldest acne treatments",
      "Distinctive 'rotten egg' smell (varies by formulation)",
      "Gentle enough for rosacea sufferers"
    ]
  },

  "glycerin": {
    id: "glycerin",
    name: "Glycerin",
    category: "Humectant",
    description: "A powerful humectant that draws moisture into skin and helps maintain the skin barrier. Found in most moisturizers.",
    benefits: [
      "Intense hydration",
      "Strengthens skin barrier",
      "Suitable for all skin types",
      "Non-irritating",
      "Helps other ingredients penetrate"
    ],
    howItWorks: "Draws water from the environment and deeper skin layers to hydrate the surface. Also helps repair and maintain skin barrier.",
    bestFor: ["Dry skin", "Dehydrated skin", "All skin types"],
    concentration: "3-20%",
    usage: {
      when: "AM and PM",
      frequency: "Daily",
      tips: [
        "Best applied to damp skin",
        "Seal with occlusive in very dry climates",
        "Can feel sticky if used alone at high concentrations",
        "Base ingredient in most moisturizers"
      ]
    },
    contraindications: ["None (extremely safe)"],
    pairsWith: ["Everything"],
    avoidsConflictWith: ["None"],
    sideEffects: ["None (may feel sticky if used alone)"],
    pregnancy: "Safe",
    scientificName: "Glycerol",
    sources: ["Plant oils", "Animal fats", "Synthetic"],
    funFacts: [
      "One of the most effective humectants",
      "Naturally present in our skin",
      "Used in food, cosmetics, and medicine"
    ]
  },

  "ceramides": {
    id: "ceramides",
    name: "Ceramides",
    category: "Lipid / Barrier Repair",
    description: "Essential lipids that make up 50% of skin's barrier. Critical for maintaining hydration and protecting against irritants.",
    benefits: [
      "Repairs and strengthens skin barrier",
      "Prevents moisture loss",
      "Protects against environmental damage",
      "Reduces sensitivity",
      "Improves overall skin health"
    ],
    howItWorks: "Fills in gaps between skin cells like mortar between bricks, creating a protective barrier that prevents water loss.",
    bestFor: ["Dry skin", "Damaged barrier", "Eczema", "Sensitive skin", "Post-treatment recovery"],
    concentration: "Varies (usually in complex with other lipids)",
    usage: {
      when: "AM and PM",
      frequency: "Daily",
      tips: [
        "Essential for barrier repair",
        "Work best with cholesterol and fatty acids",
        "Key ingredient in therapeutic moisturizers",
        "Critical after using actives"
      ]
    },
    contraindications: ["None"],
    pairsWith: ["Everything - especially actives that can irritate"],
    avoidsConflictWith: ["None"],
    sideEffects: ["None"],
    pregnancy: "Safe",
    funFacts: [
      "Make up 50% of skin's composition",
      "Production decreases with age",
      "9 types of ceramides in skin (Ceramide 1-9)",
      "Essential for healthy skin barrier"
    ]
  },

  "vitamin-e": {
    id: "vitamin-e",
    name: "Vitamin E",
    category: "Antioxidant",
    description: "A fat-soluble antioxidant that protects cell membranes from oxidative damage and enhances the effects of other antioxidants.",
    benefits: [
      "Antioxidant protection",
      "Moisturizing",
      "Supports skin healing",
      "Reduces UV damage",
      "Enhances Vitamin C effectiveness"
    ],
    howItWorks: "Neutralizes free radicals, protects cell membranes from oxidation, and has anti-inflammatory properties.",
    bestFor: ["All skin types", "Dry skin", "Sun damage prevention", "Anti-aging"],
    concentration: "0.5-1%",
    usage: {
      when: "AM and/or PM",
      frequency: "Daily",
      tips: [
        "More effective when combined with Vitamin C",
        "Absorbs better when combined with Ferulic Acid",
        "Can be heavy - use sparingly if oily",
        "Great for dry skin"
      ]
    },
    contraindications: ["Can cause breakouts in acne-prone at high concentrations"],
    pairsWith: ["Vitamin C", "Ferulic Acid", "Retinol"],
    avoidsConflictWith: ["None major"],
    sideEffects: ["May cause breakouts if too heavy for skin type"],
    pregnancy: "Safe",
    scientificName: "Tocopherol (most common form)",
    sources: ["Nuts", "Seeds", "Vegetable oils", "Synthetic"],
    funFacts: [
      "Works synergistically with Vitamin C",
      "Fat-soluble (unlike Vitamin C which is water-soluble)",
      "Naturally depleted by UV exposure"
    ]
  },

  "licorice-root": {
    id: "licorice-root",
    name: "Licorice Root Extract",
    category: "Botanical Brightener",
    description: "A natural brightening ingredient that fades hyperpigmentation and soothes inflammation. Gentle alternative to hydroquinone.",
    benefits: [
      "Brightens skin and fades dark spots",
      "Reduces hyperpigmentation",
      "Anti-inflammatory",
      "Soothes irritation",
      "Controls oil production"
    ],
    howItWorks: "Contains glabridin that inhibits tyrosinase (melanin production) and has anti-inflammatory properties.",
    bestFor: ["Hyperpigmentation", "Dark spots", "Melasma", "Post-inflammatory hyperpigmentation"],
    concentration: "Varies by extract concentration",
    usage: {
      when: "AM and/or PM",
      frequency: "Daily",
      tips: [
        "Gentle and safe for long-term use",
        "Works well with other brighteners",
        "Takes 4-8 weeks to see results",
        "Always use SPF"
      ]
    },
    contraindications: ["Rare allergies to licorice"],
    pairsWith: ["Vitamin C", "Niacinamide", "Kojic Acid"],
    avoidsConflictWith: ["None"],
    sideEffects: ["Minimal"],
    pregnancy: "Generally safe topically (avoid oral)",
    scientificName: "Glycyrrhiza glabra extract",
    sources: ["Licorice plant root"],
    funFacts: [
      "Used in traditional medicine for thousands of years",
      "Glabridin is the key brightening compound",
      "Gentler than hydroquinone"
    ]
  },

  "chamomile": {
    id: "chamomile",
    name: "Chamomile",
    category: "Botanical Soother",
    description: "A gentle anti-inflammatory botanical that soothes sensitive skin and reduces redness. Perfect for reactive skin types.",
    benefits: [
      "Soothes irritation and redness",
      "Anti-inflammatory",
      "Antioxidant properties",
      "Calms sensitive skin",
      "Promotes healing"
    ],
    howItWorks: "Contains flavonoids and terpenoids with anti-inflammatory and antioxidant properties that calm reactive skin.",
    bestFor: ["Sensitive skin", "Rosacea", "Irritation", "Redness", "Post-procedure care"],
    concentration: "Varies by extract",
    usage: {
      when: "AM and PM",
      frequency: "Daily",
      tips: [
        "Extremely gentle",
        "Great for calming after actives",
        "Can be used after treatments",
        "Often found in toners and serums"
      ]
    },
    contraindications: ["Allergy to plants in daisy family"],
    pairsWith: ["Everything - very soothing"],
    avoidsConflictWith: ["None"],
    sideEffects: ["Rare allergic reactions"],
    pregnancy: "Safe topically",
    scientificName: "Matricaria chamomilla or Chamaemelum nobile",
    sources: ["Chamomile flowers"],
    funFacts: [
      "Used in traditional medicine for centuries",
      "Same plant used for chamomile tea",
      "German and Roman chamomile are different species"
    ]
  },

  "green-tea-extract": {
    id: "green-tea-extract",
    name: "Green Tea Extract",
    category: "Antioxidant / Anti-inflammatory",
    description: "A powerful antioxidant-rich extract that protects against free radicals, reduces inflammation, and controls oil production.",
    benefits: [
      "Antioxidant protection",
      "Anti-inflammatory",
      "Controls sebum production",
      "Protects against UV damage",
      "Anti-aging properties"
    ],
    howItWorks: "Rich in polyphenols (EGCG) that neutralize free radicals, reduce inflammation, and have anti-bacterial properties.",
    bestFor: ["All skin types", "Oily skin", "Acne-prone", "Sensitive skin", "Anti-aging"],
    concentration: "Varies by extract concentration",
    usage: {
      when: "AM and/or PM",
      frequency: "Daily",
      tips: [
        "Gentle and suitable for sensitive skin",
        "Can be soothing after sun exposure",
        "Often in serums and moisturizers",
        "Complements SPF protection"
      ]
    },
    contraindications: ["Rare tea allergies"],
    pairsWith: ["Vitamin C", "Niacinamide", "SPF"],
    avoidsConflictWith: ["None"],
    sideEffects: ["Minimal"],
    pregnancy: "Safe topically",
    scientificName: "Camellia sinensis extract",
    sources: ["Green tea leaves"],
    funFacts: [
      "EGCG is 100x more powerful than Vitamin C as antioxidant",
      "Same plant as black tea (different processing)",
      "Rich in catechins and polyphenols"
    ]
  },

  "squalane": {
    id: "squalane",
    name: "Squalane",
    category: "Emollient / Moisturizer",
    description: "A lightweight, non-comedogenic oil that mimics skin's natural oils. Provides hydration without feeling greasy.",
    benefits: [
      "Lightweight hydration",
      "Non-comedogenic",
      "Antioxidant properties",
      "Softens and smooths skin",
      "Suitable for all skin types including oily"
    ],
    howItWorks: "Mimics skin's natural sebum, provides occlusive barrier to prevent moisture loss, and has antioxidant properties.",
    bestFor: ["All skin types", "Dehydrated skin", "Sensitive skin", "Oily skin (lightweight)"],
    concentration: "Can be used 100% or in formulations",
    usage: {
      when: "AM and/or PM",
      frequency: "Daily",
      tips: [
        "Can be used alone or mixed with other products",
        "Great for oily skin (doesn't clog pores)",
        "Absorbs quickly",
        "Can be used on body and hair too"
      ]
    },
    contraindications: ["None"],
    pairsWith: ["Everything"],
    avoidsConflictWith: ["None"],
    sideEffects: ["None (very well-tolerated)"],
    pregnancy: "Safe",
    scientificName: "Squalane (hydrogenated form of squalene)",
    sources: ["Olive oil", "Sugarcane", "Previously shark liver (now mostly plant-based)"],
    funFacts: [
      "Naturally produced by our skin",
      "Production decreases after age 30",
      "Stable form of squalene (hydrogenated)",
      "Non-comedogenic despite being an oil"
    ]
  },

  "bakuchiol": {
    id: "bakuchiol",
    name: "Bakuchiol",
    category: "Retinol Alternative",
    description: "A plant-based retinol alternative that provides similar anti-aging benefits without the irritation. Pregnancy-safe.",
    benefits: [
      "Reduces fine lines and wrinkles",
      "Improves skin texture",
      "Fades hyperpigmentation",
      "Boosts collagen",
      "No sun sensitivity",
      "Pregnancy-safe"
    ],
    howItWorks: "Functions similarly to retinol by stimulating collagen production and cell turnover, but through different pathways.",
    bestFor: ["Sensitive skin", "Retinol-intolerant", "Pregnant/breastfeeding", "Anti-aging"],
    concentration: "0.5-2%",
    usage: {
      when: "AM and/or PM (no sun sensitivity)",
      frequency: "Daily",
      tips: [
        "Great alternative to retinol",
        "No 'retinization' period",
        "Can be used during pregnancy",
        "Can be used during the day",
        "Less dramatic than retinol but gentler"
      ]
    },
    contraindications: ["Rare allergies"],
    pairsWith: ["Everything - very compatible"],
    avoidsConflictWith: ["None"],
    sideEffects: ["Minimal (much gentler than retinol)"],
    pregnancy: "SAFE - great retinol alternative",
    scientificName: "From Psoralea corylifolia (Babchi plant)",
    sources: ["Babchi plant seeds"],
    funFacts: [
      "Used in Ayurvedic medicine for centuries",
      "Called 'nature's retinol'",
      "No photosensitivity unlike retinol",
      "Safe during pregnancy (unlike retinol)"
    ]
  },

  "tranexamic-acid": {
    id: "tranexamic-acid",
    name: "Tranexamic Acid",
    category: "Brightening Agent",
    description: "A powerful brightening ingredient that tackles stubborn melasma and hyperpigmentation through multiple pathways.",
    benefits: [
      "Fades melasma and stubborn dark spots",
      "Reduces post-inflammatory hyperpigmentation",
      "Brightens overall skin tone",
      "Anti-inflammatory",
      "Works on multiple pathways"
    ],
    howItWorks: "Inhibits melanin synthesis through multiple pathways, blocks UV-induced melanin production, and reduces inflammation.",
    bestFor: ["Melasma", "Stubborn hyperpigmentation", "Post-inflammatory hyperpigmentation"],
    concentration: "2-5%",
    usage: {
      when: "AM and/or PM",
      frequency: "Daily",
      tips: [
        "Excellent for stubborn melasma",
        "Works well with other brighteners",
        "Results in 8-12 weeks",
        "Must use SPF religiously"
      ]
    },
    contraindications: ["History of blood clots (topical generally safe)", "Pregnancy (consult doctor)"],
    pairsWith: ["Niacinamide", "Vitamin C", "Arbutin"],
    avoidsConflictWith: ["None major"],
    sideEffects: ["Minimal irritation"],
    pregnancy: "Consult doctor (used orally as medication)",
    funFacts: [
      "Originally used orally to reduce bleeding",
      "Relatively new in skincare",
      "Extremely effective for melasma"
    ]
  },

  "arbutin": {
    id: "arbutin",
    name: "Arbutin",
    category: "Tyrosinase Inhibitor",
    description: "A natural brightening ingredient derived from bearberry that gently fades dark spots without irritation.",
    benefits: [
      "Fades dark spots and hyperpigmentation",
      "Brightens skin tone",
      "Gentle and non-irritating",
      "Safe alternative to hydroquinone"
    ],
    howItWorks: "Inhibits tyrosinase enzyme, preventing melanin production. Releases hydroquinone slowly in skin for gentle brightening.",
    bestFor: ["Hyperpigmentation", "Dark spots", "Melasma", "Sensitive skin"],
    concentration: "1-2% (alpha-arbutin is more effective)",
    usage: {
      when: "AM and/or PM",
      frequency: "Daily",
      tips: [
        "Very gentle and safe",
        "Alpha-arbutin is more stable and effective",
        "Takes 6-12 weeks for results",
        "Use with SPF for best results"
      ]
    },
    contraindications: ["Rare allergies"],
    pairsWith: ["Vitamin C", "Niacinamide", "Tranexamic Acid"],
    avoidsConflictWith: ["None"],
    sideEffects: ["Minimal"],
    pregnancy: "Generally considered safe",
    scientificName: "Alpha-arbutin or Beta-arbutin",
    sources: ["Bearberry plant", "Cranberries", "Pear skins", "Synthetic"],
    funFacts: [
      "Natural precursor to hydroquinone",
      "Alpha-arbutin is more stable than beta",
      "Popular in Asian skincare"
    ]
  },

  "coenzyme-q10": {
    id: "coenzyme-q10",
    name: "Coenzyme Q10",
    category: "Antioxidant / Anti-aging",
    description: "A powerful antioxidant that energizes skin cells and reduces signs of aging. Production decreases significantly with age.",
    benefits: [
      "Reduces fine lines and wrinkles",
      "Energizes skin cells",
      "Antioxidant protection",
      "Evens skin tone",
      "Supports collagen production"
    ],
    howItWorks: "Essential for cellular energy production (ATP), neutralizes free radicals, and supports skin regeneration.",
    bestFor: ["Aging skin", "Dull skin", "Fine lines", "All skin types"],
    concentration: "0.1-1%",
    usage: {
      when: "AM and/or PM",
      frequency: "Daily",
      tips: [
        "Great for mature skin",
        "Pairs well with other anti-aging ingredients",
        "Can be in serums or creams",
        "Fat-soluble - better absorbed with oils"
      ]
    },
    contraindications: ["None major"],
    pairsWith: ["Vitamin C", "Vitamin E", "Peptides", "Retinol"],
    avoidsConflictWith: ["None"],
    sideEffects: ["Minimal"],
    pregnancy: "Generally safe",
    scientificName: "Ubiquinone or Ubiquinol",
    sources: ["Naturally in body", "Synthetic production"],
    funFacts: [
      "Present in every cell in your body",
      "Levels drop 50% by age 40",
      "Also called 'ubiquinone' (ubiquitous quinone)",
      "Essential for cellular energy"
    ]
  },

  "lactic-acid": {
    id: "lactic-acid",
    name: "Lactic Acid",
    category: "AHA (Alpha Hydroxy Acid)",
    description: "A gentle AHA that exfoliates while hydrating. Derived from milk, it's perfect for sensitive or dry skin types.",
    benefits: [
      "Gentle exfoliation",
      "Brightens skin tone",
      "Improves texture",
      "Hydrating (unlike most exfoliants)",
      "Fades hyperpigmentation"
    ],
    howItWorks: "Larger molecule than glycolic acid = gentler. Exfoliates dead cells while attracting moisture to skin.",
    bestFor: ["Sensitive skin", "Dry skin", "Hyperpigmentation", "Dullness", "Fine lines"],
    concentration: "5-10% for home use, up to 30% for professional",
    usage: {
      when: "PM (increases sun sensitivity)",
      frequency: "Start 2-3x per week, build to daily",
      tips: [
        "Gentler than glycolic acid",
        "Good starter AHA",
        "Less likely to irritate",
        "Still requires SPF use"
      ]
    },
    contraindications: ["Dairy allergy (synthetic version available)", "Very sensitive skin"],
    pairsWith: ["Hyaluronic Acid", "Niacinamide", "Peptides"],
    avoidsConflictWith: ["Retinol (same routine)", "Other acids"],
    sideEffects: ["Mild tingling", "Dryness", "Sun sensitivity"],
    pregnancy: "Generally considered safe in low concentrations",
    scientificName: "2-Hydroxypropanoic acid",
    sources: ["Milk (lactic fermentation)", "Synthetic"],
    funFacts: [
      "Cleopatra's famous milk baths contained lactic acid",
      "Gentler than glycolic acid due to larger size",
      "Naturally hydrating unlike most exfoliants"
    ]
  },

  "colloidal-oatmeal": {
    id: "colloidal-oatmeal",
    name: "Colloidal Oatmeal",
    category: "Soother / Barrier Repair",
    description: "Finely ground oatmeal that soothes irritation, strengthens skin barrier, and relieves itching. FDA-approved skin protectant.",
    benefits: [
      "Soothes irritation and itching",
      "Relieves eczema and dermatitis",
      "Strengthens skin barrier",
      "Antioxidant properties",
      "Gentle cleansing"
    ],
    howItWorks: "Forms protective barrier on skin, contains anti-inflammatory compounds (avenanthramides), and has gentle cleansing properties.",
    bestFor: ["Sensitive skin", "Eczema", "Psoriasis", "Irritated skin", "Itchy skin"],
    concentration: "1-5% in formulations",
    usage: {
      when: "AM and/or PM",
      frequency: "Daily",
      tips: [
        "FDA-approved skin protectant",
        "Safe for babies and sensitive skin",
        "Can be used in baths or products",
        "Great for post-procedure care"
      ]
    },
    contraindications: ["Oat or gluten allergy"],
    pairsWith: ["Everything - very soothing"],
    avoidsConflictWith: ["None"],
    sideEffects: ["None (extremely gentle)"],
    pregnancy: "Safe",
    scientificName: "Avena sativa",
    sources: ["Finely ground oats"],
    funFacts: [
      "FDA-approved skin protectant since 2003",
      "Used in medicine for centuries",
      "Safe enough for babies with eczema"
    ]
  },

  "polyhydroxy-acids": {
    id: "polyhydroxy-acids",
    name: "Polyhydroxy Acids (PHAs)",
    category: "Gentle Exfoliant",
    description: "Next-generation AHAs that exfoliate gently while providing hydration and antioxidant benefits. Perfect for sensitive skin.",
    benefits: [
      "Gentle exfoliation",
      "Hydrating",
      "Antioxidant properties",
      "Strengthens skin barrier",
      "Less sun sensitivity than AHAs"
    ],
    howItWorks: "Larger molecules than AHAs = slower, gentler penetration. Exfoliates while humectant properties attract moisture.",
    bestFor: ["Sensitive skin", "Rosacea-prone", "Dry skin", "Post-procedure", "Retinol intolerant"],
    concentration: "3-10%",
    usage: {
      when: "AM or PM",
      frequency: "Daily (gentle enough)",
      tips: [
        "Gentlest chemical exfoliant",
        "Great for sensitive skin",
        "Can be used with retinol",
        "Less photosensitizing than AHAs"
      ]
    },
    contraindications: ["Rare allergies"],
    pairsWith: ["Retinol", "Niacinamide", "Everything"],
    avoidsConflictWith: ["None (very compatible)"],
    sideEffects: ["Minimal (gentler than AHAs)"],
    pregnancy: "Generally considered safe",
    scientificName: "Gluconolactone, Lactobionic acid",
    funFacts: [
      "Called 'next-generation AHAs'",
      "Gentle enough for rosacea",
      "Larger molecules = gentler action"
    ]
  }
}

/**
 * Get ingredient by ID
 */
export function getIngredientById(id: string): IngredientInfo | undefined {
  return ingredientsDatabase[id]
}

/**
 * Get ingredient by name (case-insensitive)
 */
export function getIngredientByName(name: string): IngredientInfo | undefined {
  const id = Object.keys(ingredientsDatabase).find(
    key => ingredientsDatabase[key].name.toLowerCase() === name.toLowerCase()
  )
  return id ? ingredientsDatabase[id] : undefined
}

/**
 * Search ingredients by query
 */
export function searchIngredients(query: string): IngredientInfo[] {
  const lowerQuery = query.toLowerCase()
  return Object.values(ingredientsDatabase).filter(ingredient =>
    ingredient.name.toLowerCase().includes(lowerQuery) ||
    ingredient.category.toLowerCase().includes(lowerQuery) ||
    ingredient.description.toLowerCase().includes(lowerQuery)
  )
}

/**
 * Get all ingredient names
 */
export function getAllIngredientNames(): string[] {
  return Object.values(ingredientsDatabase).map(ing => ing.name)
}

/**
 * Convert ingredient name to URL-safe slug
 */
export function ingredientToSlug(name: string): string {
  return name.toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[()]/g, '')
    .replace(/\+/g, '-')
}

/**
 * Get ingredient info from slug
 */
export function getIngredientFromSlug(slug: string): IngredientInfo | undefined {
  return ingredientsDatabase[slug]
}
