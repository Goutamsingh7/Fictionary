"use client"

import { motion } from "framer-motion"
import { useGame } from "@/contexts/game-context"
import { X, Trophy, Medal, Award, Target } from "lucide-react"

interface LeaderboardProps {
  onClose: () => void
}

export function Leaderboard({ onClose }: LeaderboardProps) {
  const { leaderboard, user } = useGame()
  const sortedLeaderboard = [...leaderboard].sort((a, b) => b.xp - a.xp)
  const getMedalIcon = (position: number) => {
    switch (position) {
      case 0:
        return <Trophy className="w-6 h-6 text-yellow-400" />
      case 1:
        return <Award className="w-6 h-6 text-amber-600" />
      case 2:
        return <Award className="w-6 h-6 text-amber-600" />
      default:
        return <span className="w-6 h-6 flex items-center justify-center text-muted-foreground">{position + 1}</span>
    }
  }

  const getMedalBg = (position: number) => {
    switch (position) {
      case 0:
        return "bg-yellow-500/10 border border-yellow-500/30"
      case 1:
        return "bg-gray-500/10 border border-gray-500/30"
      case 2:
        return "bg-amber-500/10 border border-amber-500/30"
      default:
        return "bg-transparent"
    }
  }

  return (
    <div className="glass-card rounded-2xl p-6 w-full max-w-md max-h-[80vh] overflow-hidden flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <Trophy className="w-6 h-6 text-yellow-400" />
          <h2 className="text-xl font-bold text-foreground">Leaderboard</h2>
        </div>
        <button onClick={onClose} className="p-2 rounded-lg hover:bg-muted transition-colors">
          <X className="w-5 h-5 text-muted-foreground" />
        </button>
      </div>

      {/* Podium for top 3 */}
        {sortedLeaderboard.length >= 3 && (
          <div className="flex items-end justify-center gap-4 mb-6">
            {/* 2nd Place */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="flex flex-col items-center"
            >
              <div className="w-12 h-12 rounded-full overflow-hidden flex items-center justify-center bg-muted mb-2">
                {sortedLeaderboard[1]?.avatar?.startsWith("http") ? (
                  <img
                    src={sortedLeaderboard[1].avatar}
                    alt={sortedLeaderboard[1].name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <span className="text-3xl">{sortedLeaderboard[1]?.avatar}</span>
                )}
              </div>
              <div className="glass rounded-xl p-3 text-center w-20 h-16 flex items-end justify-center bg-gray-500/10">
                <span className="text-2xl text-gray-300">2</span>
              </div>
              <p className="text-xs text-muted-foreground mt-1 truncate w-20 text-center">
                {sortedLeaderboard[1].name}
              </p>
            </motion.div>

            {/* 1st Place */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="flex flex-col items-center"
            >
              <div className="w-12 h-12 rounded-full overflow-hidden flex items-center justify-center bg-muted mb-2">
                {sortedLeaderboard[0]?.avatar?.startsWith("http") ? (
                  <img
                    src={sortedLeaderboard[0].avatar}
                    alt={sortedLeaderboard[0].name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <span className="text-3xl">{sortedLeaderboard[0]?.avatar}</span>
                )}
              </div>
              <div className="glass rounded-xl p-3 text-center w-24 h-24 flex items-end justify-center bg-yellow-500/10 neon-glow-cyan">
                <Trophy className="w-8 h-8 text-yellow-400" />
              </div>
              <p className="text-xs text-foreground mt-1 truncate w-24 text-center font-bold">
                {sortedLeaderboard[0].name}
              </p>
            </motion.div>

            {/* 3rd Place */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="flex flex-col items-center"
            >
              <div className="w-12 h-12 rounded-full overflow-hidden flex items-center justify-center bg-muted mb-2">
                {sortedLeaderboard[2]?.avatar?.startsWith("http") ? (
                  <img
                    src={sortedLeaderboard[2].avatar}
                    alt={sortedLeaderboard[2].name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <span className="text-3xl">{sortedLeaderboard[2]?.avatar}</span>
                )}
              </div>
              <div className="glass rounded-xl p-3 text-center w-20 h-12 flex items-end justify-center bg-amber-500/10">
                <span className="text-2xl text-amber-600">3</span>
              </div>
              <p className="text-xs text-muted-foreground mt-1 truncate w-20 text-center">
                {sortedLeaderboard[2].name}
              </p>
            </motion.div>
          </div>
        )}


      {/* Full leaderboard */}
      <div className="flex-1 overflow-y-auto space-y-2">
        {sortedLeaderboard.map((player, index) => (
          <motion.div
            key={player.uid}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05 }}
            className={`glass rounded-xl p-3 flex items-center gap-3 ${getMedalBg(index)} ${player.uid === user?.uid ? "ring-2 ring-cyan-500/50" : ""}`}
          >
            <div className="w-8 flex justify-center">{getMedalIcon(index)}</div>
            <div className="w-10 h-10 rounded-full overflow-hidden flex items-center justify-center bg-muted">
              {player.avatar?.startsWith("http") ? (
                <img
                  src={player.avatar}
                  alt={player.name}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <span className="text-2xl">{player.avatar}</span>
              )}
            </div>
            <div className="flex-1">
              <p className="font-bold text-foreground">{player.name}</p>
              <p className="text-xs text-muted-foreground">Level {player.level}</p>
            </div>
            <div className="text-right">
              <p className="font-bold text-cyan-400">{player.xp.toLocaleString()} XP</p>
              <div className="flex items-center gap-1 text-xs text-green-400">
                <Target className="w-3 h-3" />
                <span>{player.accuracy}%</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
