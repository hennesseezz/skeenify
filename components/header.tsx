"use client"

import { useState } from "react"

export default function Header() {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <header className="sticky top-0 z-40 border-b border-border/30 bg-background/40 backdrop-blur-xl transition-all">
      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-center gap-3">
          <div
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className="text-5xl transition-transform duration-300"
            style={{
              transform: isHovered ? "scale(1.1) rotate(12deg)" : "scale(1) rotate(0deg)",
            }}
          >
            ✨
          </div>
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl font-light tracking-tight text-foreground mb-1">Skeenify</h1>
            <p className="text-sm sm:text-base text-muted-foreground font-light">
              A system to enrich your knowledge about your personal skincare!
            </p>
          </div>
        </div>
      </div>
    </header>
  )
}
