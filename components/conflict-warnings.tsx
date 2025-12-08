interface ConflictWarningsProps {
  warnings: string[]
}

export default function ConflictWarnings({ warnings }: ConflictWarningsProps) {
  return (
    <div className="mt-8 space-y-4 slide-in-up">
      <div className="flex items-center gap-2">
        <span className="text-2xl">⚠️</span>
        <div>
          <h3 className="font-medium text-foreground">Ingredient Conflicts</h3>
          <p className="text-xs text-muted-foreground">Things to use carefully</p>
        </div>
      </div>
      <div className="space-y-2">
        {warnings.map((warning, idx) => (
          <div
            key={idx}
            className="rounded-lg border border-destructive/20 bg-gradient-to-r from-destructive/10 to-destructive/5 px-4 py-3 text-sm text-destructive/90 leading-relaxed transition-all hover:border-destructive/40 transition-smooth"
            style={{
              animationDelay: `${idx * 100}ms`,
            }}
          >
            {warning}
          </div>
        ))}
      </div>
      <div className="rounded-lg bg-muted/30 border border-muted/50 px-4 py-3">
        <p className="text-xs text-muted-foreground leading-relaxed">
          <span className="font-semibold">Tip:</span> Space out conflicting ingredients or use at different times of day
          (morning vs. night routines).
        </p>
      </div>
    </div>
  )
}
