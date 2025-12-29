"use client"

import { signInWithGoogle } from "@/lib/googleAuth"
import { motion } from "framer-motion"
import { useGame } from "@/contexts/game-context"
import { FloatingCards } from "./floating-cards"
import { Gamepad2, Clapperboard, Tv, Sparkles } from "lucide-react"
import { useState, useEffect } from "react"

export function LandingPage() {
  const { loading } = useGame()
  const [authLoading, setAuthLoading] = useState(false)
  const [particles, setParticles] = useState<{ x: number; y: number }[]>([])

  const handleGoogleLogin = async () => {
    try {
      setAuthLoading(true)
      await signInWithGoogle()
    } catch (err) {
      console.error("Login failed", err)
    } finally {
      setAuthLoading(false)
    }
  }

  useEffect(() => {
    const generatedParticles = Array.from({ length: 20 }).map(() => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
    }))

    setParticles(generatedParticles)
  }, [])


  if (loading) {
    return <div className="text-white">Checking auth...</div>
  }


  return (
    <div className="min-h-screen flex flex-col items-center justify-center relative px-4">
      {/* Floating quiz cards in background */}
      <FloatingCards />

      {/* Main content */}
      <div className="relative z-10 text-center max-w-4xl mx-auto">
        {/* Logo/Title */}
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold tracking-wider mb-4 neon-text-cyan text-cyan-400">
            FICTIONARY
          </h1>
          <div className="flex items-center justify-center gap-2 mb-8">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-cyan-500" />
            <span className="text-cyan-400 text-sm tracking-[0.3em] uppercase">Multiverse Quiz</span>
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-cyan-500" />
          </div>
        </motion.div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-xl md:text-2xl text-purple-300 mb-12 tracking-wide"
        >
          Guess. Level Up. Dominate.
        </motion.p>

        {/* Category icons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="flex justify-center gap-8 mb-12"
        >
          {[
            { icon: Clapperboard, label: "Movies", color: "text-red-400" },
            { icon: Gamepad2, label: "Games", color: "text-green-400" },
            { icon: Tv, label: "TV Shows", color: "text-blue-400" },
            { icon: Sparkles, label: "Anime", color: "text-pink-400" },
          ].map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.7 + index * 0.1 }}
              className="flex flex-col items-center gap-2"
            >
              <div className={`glass-card p-4 rounded-xl ${item.color}`}>
                <item.icon className="w-6 h-6 md:w-8 md:h-8" />
              </div>
              <span className="text-xs md:text-sm text-muted-foreground">{item.label}</span>
            </motion.div>
          ))}
        </motion.div>

        {/* Login Button */}
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1, duration: 0.5 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          disabled={authLoading}
          onClick={handleGoogleLogin}
          className="glass-card px-8 py-4 rounded-xl text-xl tracking-wider text-cyan-400 
                     neon-glow-cyan pulse-neon cursor-pointer transition-all duration-300
                     hover:bg-cyan-500/20 flex items-center gap-3 mx-auto"
        >
          <svg className="w-6 h-6" viewBox="0 0 24 24">
            <path
              fill="currentColor"
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
            />
            <path
              fill="currentColor"
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            />
            <path
              fill="currentColor"
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
            />
            <path
              fill="currentColor"
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
            />
          </svg>
          <span>
            {authLoading ? "Signing in..." : "Login with Google"}
          </span>
        </motion.button>

        {/* Footer hint */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.5 }}
          className="mt-8 text-sm text-muted-foreground"
        >
          Press login to enter the multiverse
        </motion.p>
      </div>

      {/* Ambient particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {particles.map((p, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-cyan-400 rounded-full opacity-40"
            initial={{ x: p.x, y: p.y }}
            animate={{ y: -100, opacity: 0 }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>
    </div>
  )
}
