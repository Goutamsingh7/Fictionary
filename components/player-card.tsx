"use client"

import { motion } from "framer-motion"
import { useGame } from "@/contexts/game-context"
import { Coins, Zap, Target, Flame } from "lucide-react"

export function PlayerCard() {
  const { user } = useGame()
  if (!user) return null

  const xpForCurrentLevel = Math.pow(user.level - 1, 2) * 100
  const xpForNextLevel = Math.pow(user.level, 2) * 100
  const currentLevelXp = user.xp - xpForCurrentLevel
  const xpNeeded = xpForNextLevel - xpForCurrentLevel
  const xpProgress = (currentLevelXp / xpNeeded) * 100

  const accuracy = user.totalAnswered > 0 ? Math.round((user.totalCorrect / user.totalAnswered) * 100) : 0
   const isImageAvatar = user.avatar.startsWith("http")
  return (
    <div className="glass-card rounded-2xl p-6 h-full">
      {/* Avatar & Name */}
      <div className="flex items-center gap-4 mb-6">
        {isImageAvatar ? (
          <img
            src={user.avatar}
            alt={user.name}
            className="w-16 h-16 rounded-full border border-white/20"
            referrerPolicy="no-referrer"
          />
        ) : (
          <div className="w-16 h-16 rounded-full flex items-center justify-center bg-white/10 text-2xl">
            {user.avatar}
          </div>
        )}
        <div>
          <h2 className="text-xl font-bold text-foreground">{user.name}</h2>
          <p className="text-sm text-muted-foreground">{user.email}</p>
        </div>
      </div>

      {/* Level Badge */}
      <div className="glass rounded-xl p-4 mb-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-muted-foreground">LEVEL</span>
          <span className="text-2xl font-bold text-cyan-400 neon-text-cyan">{user.level}</span>
        </div>

        {/* XP Bar */}
        <div className="relative h-3 bg-muted rounded-full overflow-hidden">
          <motion.div
            className="absolute inset-y-0 left-0 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${xpProgress}%` }}
            transition={{ duration: 1, ease: "easeOut" }}
          />
        </div>
        <div className="flex justify-between mt-1">
          <span className="text-xs text-muted-foreground">{currentLevelXp} XP</span>
          <span className="text-xs text-muted-foreground">{xpNeeded} XP</span>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-3">
        <div className="glass rounded-xl p-3 flex items-center gap-3">
          <Coins className="w-5 h-5 text-yellow-400" />
          <div>
            <p className="text-xs text-muted-foreground">Coins</p>
            <p className="text-lg font-bold text-yellow-400">{user.coins}</p>
          </div>
        </div>

        <div className="glass rounded-xl p-3 flex items-center gap-3">
          <Zap className="w-5 h-5 text-cyan-400" />
          <div>
            <p className="text-xs text-muted-foreground">Total XP</p>
            <p className="text-lg font-bold text-cyan-400">{user.xp}</p>
          </div>
        </div>

        <div className="glass rounded-xl p-3 flex items-center gap-3">
          <Target className="w-5 h-5 text-green-400" />
          <div>
            <p className="text-xs text-muted-foreground">Accuracy</p>
            <p className="text-lg font-bold text-green-400">{accuracy}%</p>
          </div>
        </div>

        <div className="glass rounded-xl p-3 flex items-center gap-3">
          <Flame className="w-5 h-5 text-orange-400" />
          <div>
            <p className="text-xs text-muted-foreground">Correct</p>
            <p className="text-lg font-bold text-orange-400">{user.totalCorrect}</p>
          </div>
        </div>
      </div>

      {/* Power-ups inventory preview */}
      <div className="mt-4">
        <p className="text-xs text-muted-foreground mb-2">POWER-UPS</p>
        <div className="flex gap-2 flex-wrap">
          {user.powerUps
            .filter((p) => p.count > 0)
            .map((powerUp) => (
              <div key={powerUp.id} className="glass rounded-lg px-2 py-1 text-sm flex items-center gap-1">
                <span>{powerUp.icon}</span>
                <span className="text-foreground">×{powerUp.count}</span>
              </div>
            ))}
          {user.powerUps.filter((p) => p.count > 0).length === 0 && (
            <span className="text-xs text-muted-foreground">No power-ups yet</span>
          )}
        </div>
      </div>
    </div>
  )
}
