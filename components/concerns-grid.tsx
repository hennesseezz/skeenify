import { knowledgeBase } from "@/lib/skin-analyzer"

interface ConcernsGridProps {
  concerns: string[]
}

const concernEmojis: Record<string, string> = {
  acne: "🧴",
  aging: "⏳",
  pigmentation: "🎨",
  redness: "🌡️",
  hydration: "💧",
}

export default function ConcernsGrid({ concerns }: ConcernsGridProps) {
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

          return (
            <div
              key={concern}
              className="scale-in rounded-xl border border-accent/30 bg-gradient-to-br from-accent/8 to-accent/3 p-5 transition-all hover:border-accent/50 hover:from-accent/12 hover:to-accent/5 hover:shadow-lg hover:shadow-accent/10 transition-smooth group"
              style={{
                animationDelay: `${idx * 50}ms`,
              }}
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="text-2xl">{emoji}</span>
                <h4 className="font-medium text-foreground capitalize text-lg">{concern}</h4>
              </div>
              <div className="flex flex-wrap gap-2">
                {ingredients.map((ingredient: string) => (
                  <span
                    key={ingredient}
                    className="inline-block rounded-full bg-primary/15 px-3 py-1.5 text-xs font-medium text-primary hover:bg-primary/25 transition-all hover:scale-105 transition-smooth cursor-default"
                  >
                    {ingredient}
                  </span>
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
