import { knowledgeBase } from "@/lib/nlp-engine"
import { ingredientToSlug } from "@/lib/ingredients-database"
import Link from "next/link"

interface ConcernsGridProps {
  concerns: string[]
  confidences?: Record<string, number>
  severities?: Record<string, string>
}

const concernEmojis: Record<string, string> = {
  acne: "🧴",
  aging: "⏳",
  pigmentation: "🎨",
  redness: "🌡️",
  hydration: "💧",
  texture: "🔲"
}

const severityColors: Record<string, string> = {
  mild: "bg-green-500/10 text-green-700 dark:text-green-400 border-green-500/20",
  moderate: "bg-yellow-500/10 text-yellow-700 dark:text-yellow-400 border-yellow-500/20",
  severe: "bg-red-500/10 text-red-700 dark:text-red-400 border-red-500/20"
}

export default function ConcernsGrid({ concerns, confidences, severities }: ConcernsGridProps) {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-medium text-foreground mb-1">Recommended Ingredients</h3>
        <p className="text-sm text-muted-foreground">Key actives to address your concerns</p>
      </div>

      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2">
        {concerns.map((concern, idx) => {
          const ingredients = (knowledgeBase.concerns as any)[concern].ingredients
          const emoji = concernEmojis[concern] || "✨"
          const confidence = confidences?.[concern]
          const severity = severities?.[concern] || "mild"

          return (
            <div
              key={concern}
              className="scale-in rounded-xl border border-accent/30 bg-gradient-to-br from-accent/8 to-accent/3 p-5 transition-all hover:border-accent/50 hover:from-accent/12 hover:to-accent/5 hover:shadow-lg hover:shadow-accent/10 transition-smooth group"
              style={{
                animationDelay: `${idx * 50}ms`,
              }}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{emoji}</span>
                  <h4 className="font-medium text-foreground capitalize text-lg">{concern}</h4>
                </div>
                {confidence !== undefined && (
                  <span className="text-xs font-medium text-muted-foreground">
                    {confidence}%
                  </span>
                )}
              </div>
              
              {severity && (
                <div className="mb-3">
                  <span className={`inline-block px-2 py-1 rounded-md text-xs font-medium border ${severityColors[severity]}`}>
                    {severity.charAt(0).toUpperCase() + severity.slice(1)}
                  </span>
                </div>
              )}
              
              <div className="flex flex-wrap gap-2">
                {ingredients.map((ingredient: string) => (
                  <Link
                    key={ingredient}
                    href={`/ingredients/${ingredientToSlug(ingredient)}`}
                    className="inline-block rounded-full bg-primary/15 px-3 py-1.5 text-xs font-medium text-primary hover:bg-primary/25 transition-all hover:scale-105 transition-smooth cursor-pointer hover:shadow-md hover:shadow-primary/20"
                  >
                    {ingredient}
                  </Link>
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
