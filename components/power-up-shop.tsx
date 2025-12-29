"use client"

import { motion } from "framer-motion"
import { useGame } from "@/contexts/game-context"
import { X, Coins, ShoppingCart } from "lucide-react"

// const powerUps = [
//   { id: "hint", name: "Hint Reveal", icon: "🧠", description: "Reveals a helpful hint", cost: 50 },
//   { id: "skip", name: "Skip Question", icon: "⏭", description: "Skip to next question", cost: 75 },
//   { id: "slow", name: "Slow Timer", icon: "⏱", description: "Adds 10 seconds", cost: 40 },
//   { id: "fifty", name: "50/50", icon: "🎲", description: "Removes two wrong answers", cost: 60 },
//   { id: "glitch", name: "Multiverse Glitch", icon: "🔮", description: "Get an easier question", cost: 100 },
// ]

interface PowerUpShopProps {
  onClose: () => void
}

export function PowerUpShop({ onClose }: PowerUpShopProps) {
  const { user, buyPowerUp, usePowerUp } = useGame()

  if (!user) return null
  
  const powerUps = user.powerUps

  // if (!user) return null

  return (
    <div className="glass-card rounded-2xl p-6 w-full max-w-md">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <ShoppingCart className="w-6 h-6 text-purple-400" />
          <h2 className="text-xl font-bold text-foreground">Power-Up Shop</h2>
        </div>
        <button onClick={onClose} className="p-2 rounded-lg hover:bg-muted transition-colors">
          <X className="w-5 h-5 text-muted-foreground" />
        </button>
      </div>

      {/* Balance */}
      <div className="glass rounded-xl p-3 mb-4 flex items-center justify-between">
        <span className="text-sm text-muted-foreground">Your Balance</span>
        <div className="flex items-center gap-2">
          <Coins className="w-5 h-5 text-yellow-400" />
          <span className="text-xl font-bold text-yellow-400">{user.coins}</span>
        </div>
      </div>

      {/* Power-ups grid */}
      <div className="space-y-3">
        {powerUps.map((powerUp, index) => {
          const owned = user.powerUps.find((p) => p.id === powerUp.id)?.count || 0
          const canAfford = user.coins >= powerUp.cost

          return (
            <motion.div
              key={powerUp.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              className="glass rounded-xl p-4 flex items-center gap-4"
            >
              <div className="text-3xl">{powerUp.icon}</div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <h3 className="font-bold text-foreground">{powerUp.name}</h3>
                  {owned > 0 && (
                    <span className="text-xs bg-purple-500/20 text-purple-400 px-2 py-0.5 rounded-full">×{owned}</span>
                  )}
                </div>
                <p className="text-xs text-muted-foreground">{powerUp.description}</p>
              </div>
              <button
                onClick={() => buyPowerUp(powerUp.id)}
                disabled={!canAfford}
                className={`
                  px-4 py-2 rounded-lg flex items-center gap-2 transition-all
                  ${
                    canAfford
                      ? "bg-purple-500/20 text-purple-400 hover:bg-purple-500/30"
                      : "bg-muted text-muted-foreground cursor-not-allowed"
                  }
                `}
              >
                <Coins className="w-4 h-4" />
                <span>{powerUp.cost}</span>
              </button>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}
