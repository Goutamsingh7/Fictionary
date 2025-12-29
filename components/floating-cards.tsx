"use client"

import { motion } from "framer-motion"

const cardData = [
  { title: "?", category: "MOVIES", color: "from-red-500/20 to-red-600/10" },
  { title: "?", category: "GAMES", color: "from-green-500/20 to-green-600/10" },
  { title: "?", category: "ANIME", color: "from-pink-500/20 to-pink-600/10" },
  { title: "?", category: "TV", color: "from-blue-500/20 to-blue-600/10" },
]

export function FloatingCards() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {cardData.map((card, index) => (
        <motion.div
          key={index}
          className={`absolute glass-card rounded-xl p-4 w-32 h-40 bg-gradient-to-br ${card.color}`}
          initial={{
            x: `${20 + index * 20}%`,
            y: `${30 + (index % 2) * 30}%`,
            rotate: -10 + index * 5,
          }}
          animate={{
            y: [`${30 + (index % 2) * 30}%`, `${25 + (index % 2) * 30}%`],
            rotate: [-10 + index * 5, -5 + index * 5],
          }}
          transition={{
            duration: 4 + index,
            repeat: Number.POSITIVE_INFINITY,
            repeatType: "reverse",
            ease: "easeInOut",
          }}
        >
          <div className="text-xs text-muted-foreground mb-2">{card.category}</div>
          <div className="text-4xl font-bold text-center text-foreground/30">{card.title}</div>
        </motion.div>
      ))}
    </div>
  )
}
