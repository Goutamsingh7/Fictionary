"use client"

import { motion } from "framer-motion"
import { useGame } from "@/contexts/game-context"
import { PlayerCard } from "./player-card"
import { MultiverseSelector } from "./multiverse-selector"
import { PowerUpShop } from "./power-up-shop"
import { Leaderboard } from "./leaderboard"
import { LogOut, Play, Trophy, ShoppingBag } from "lucide-react"
import { useState } from "react"

export function GameLobby() {
  const { user, logout, startGame } = useGame()
  const [showShop, setShowShop] = useState(false)
  const [showLeaderboard, setShowLeaderboard] = useState(false)

  if (!user) return null

  return (
    <div className="min-h-screen p-4 md:p-8">
      {/* Header */}
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="flex justify-between items-center mb-8"
      >
        <h1 className="text-2xl md:text-4xl font-bold neon-text-cyan text-cyan-400">FICTIONARY</h1>
        <div className="flex gap-4">
          <button
            onClick={() => setShowLeaderboard(!showLeaderboard)}
            className="glass-card p-3 rounded-xl text-yellow-400 hover:bg-yellow-400/10 transition-colors"
          >
            <Trophy className="w-5 h-5" />
          </button>
          <button
            onClick={() => setShowShop(!showShop)}
            className="glass-card p-3 rounded-xl text-purple-400 hover:bg-purple-400/10 transition-colors"
          >
            <ShoppingBag className="w-5 h-5" />
          </button>
          <button
            onClick={logout}
            className="glass-card p-3 rounded-xl text-red-400 hover:bg-red-400/10 transition-colors"
          >
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      </motion.header>

      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Player Card */}
        <motion.div
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="lg:col-span-1"
        >
          <PlayerCard />
        </motion.div>

        {/* Center Column - Play Area */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-2 flex flex-col items-center justify-center gap-8"
        >
          <MultiverseSelector />

          {/* Play Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={startGame}
            className="relative group"
          >
            <div className="absolute inset-0 bg-cyan-500 rounded-2xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity" />
            <div className="relative glass-card px-16 py-6 rounded-2xl neon-glow-cyan pulse-neon flex items-center gap-4">
              <Play className="w-8 h-8 text-cyan-400 fill-cyan-400" />
              <span className="text-3xl text-cyan-400 tracking-widest font-bold">PLAY</span>
            </div>
          </motion.button>

          <p className="text-muted-foreground text-center">Enter the multiverse and test your knowledge</p>
        </motion.div>
      </div>

      {/* Modals */}
      {showShop && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
          onClick={() => setShowShop(false)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            onClick={(e) => e.stopPropagation()}
          >
            <PowerUpShop onClose={() => setShowShop(false)} />
          </motion.div>
        </motion.div>
      )}

      {showLeaderboard && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
          onClick={() => setShowLeaderboard(false)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            onClick={(e) => e.stopPropagation()}
          >
            <Leaderboard onClose={() => setShowLeaderboard(false)} />
          </motion.div>
        </motion.div>
      )}
    </div>
  )
}
