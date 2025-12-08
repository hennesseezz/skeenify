import { knowledgeBase } from "@/lib/skin-analyzer"

interface SkinTypeCardProps {
  skinType: string
}

export default function SkinTypeCard({ skinType }: SkinTypeCardProps) {
  const data = (knowledgeBase.skinTypes as any)[skinType]

  const skinTypeEmojis: Record<string, string> = {
    oily: "💧",
    dry: "🏜️",
    combination: "⚖️",
    sensitive: "🌿",
  }

  const skinTypeColors: Record<string, string> = {
    oily: "from-blue-500/10 to-blue-600/5 border-blue-500/20",
    dry: "from-orange-500/10 to-orange-600/5 border-orange-500/20",
    combination: "from-purple-500/10 to-purple-600/5 border-purple-500/20",
    sensitive: "from-green-500/10 to-green-600/5 border-green-500/20",
  }

  return (
    <div
      className={`mb-8 overflow-hidden rounded-xl border bg-gradient-to-br ${skinTypeColors[skinType] || "from-primary/5 to-primary/10 border-border/50"} p-6 transition-all hover:border-opacity-100 transition-smooth`}
    >
      <div className="flex items-start gap-4">
        <span className="text-4xl flex-shrink-0">{skinTypeEmojis[skinType] || "🎯"}</span>
        <div className="flex-1">
          <h3 className="text-xl font-medium text-foreground capitalize mb-4">{skinType} Skin Type</h3>
          <div className="space-y-4">
            <div>
              <p className="text-xs font-semibold text-muted-foreground uppercase mb-2 tracking-wide">
                Recommendations
              </p>
              <p className="text-sm leading-relaxed text-foreground/85">{data.advice}</p>
            </div>
            <div>
              <p className="text-xs font-semibold text-muted-foreground uppercase mb-2 tracking-wide">
                Things to Avoid
              </p>
              <p className="text-sm leading-relaxed text-foreground/85">{data.avoid}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
