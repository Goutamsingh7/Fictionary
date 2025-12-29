"use client"

import { motion } from "framer-motion"
import { Clapperboard, Gamepad2, Tv, Sparkles } from "lucide-react"
import { useState } from "react"

const universes = [
  {
    id: "movies",
    name: "Movies",
    icon: Clapperboard,
    color: "text-red-400",
    bg: "bg-red-500/10",
    border: "border-red-500/30",
  },
  {
    id: "games",
    name: "Games",
    icon: Gamepad2,
    color: "text-green-400",
    bg: "bg-green-500/10",
    border: "border-green-500/30",
  },
  {
    id: "tv-shows",
    name: "TV Shows",
    icon: Tv,
    color: "text-blue-400",
    bg: "bg-blue-500/10",
    border: "border-blue-500/30",
  },
  {
    id: "anime",
    name: "Anime",
    icon: Sparkles,
    color: "text-pink-400",
    bg: "bg-pink-500/10",
    border: "border-pink-500/30",
  },
]

export function MultiverseSelector() {
  const [selected, setSelected] = useState<string[]>(["movies", "games", "tv-shows", "anime"])

  const toggleUniverse = (id: string) => {
    setSelected((prev) => {
      if (prev.includes(id)) {
        if (prev.length === 1) return prev // Keep at least one selected
        return prev.filter((u) => u !== id)
      }
      return [...prev, id]
    })
  }

  return (
    <div className="w-full max-w-lg">
      <h3 className="text-center text-sm text-muted-foreground mb-4 tracking-widest uppercase">Select Universes</h3>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {universes.map((universe, index) => {
          const isSelected = selected.includes(universe.id)
          return (
            <motion.button
              key={universe.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => toggleUniverse(universe.id)}
              className={`
                glass-card rounded-xl p-4 flex flex-col items-center gap-2 transition-all duration-300
                ${isSelected ? `${universe.bg} ${universe.border} border` : "opacity-50"}
              `}
            >
              <universe.icon className={`w-8 h-8 ${universe.color}`} />
              <span className={`text-xs ${isSelected ? universe.color : "text-muted-foreground"}`}>
                {universe.name}
              </span>
            </motion.button>
          )
        })}
      </div>
    </div>
  )
}
