"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { useGame } from "@/contexts/game-context"
import { LandingPage } from "@/components/landing-page"
import { GameLobby } from "@/components/game-lobby"
import { QuizEngine } from "@/components/quiz-engine"
import { PortalTransition } from "@/components/portal-transition"

export default function Home() {
  const { isAuthenticated, isPlaying } = useGame()
  const [isTransitioning, setIsTransitioning] = useState(false)
  const [nextView, setNextView] = useState<"landing" | "lobby" | "quiz">("landing")

  useEffect(() => {
    if (isAuthenticated && !isPlaying) {
      triggerTransition("lobby")
    } else if (isPlaying) {
      triggerTransition("quiz")
    } else {
      setNextView("landing")
    }
  }, [isAuthenticated, isPlaying])

  const triggerTransition = (view: "landing" | "lobby" | "quiz") => {
    setIsTransitioning(true)
    setTimeout(() => {
      setNextView(view)
      setIsTransitioning(false)
    }, 1000)
  }

  return (
    <main className="min-h-screen overflow-hidden animated-gradient noise-overlay relative">
      <AnimatePresence mode="wait">{isTransitioning && <PortalTransition key="portal" />}</AnimatePresence>

      <AnimatePresence mode="wait">
        {!isTransitioning && nextView === "landing" && (
          <motion.div
            key="landing"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            transition={{ duration: 0.5 }}
          >
            <LandingPage />
          </motion.div>
        )}

        {!isTransitioning && nextView === "lobby" && (
          <motion.div
            key="lobby"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            transition={{ duration: 0.5 }}
          >
            <GameLobby />
          </motion.div>
        )}

        {!isTransitioning && nextView === "quiz" && (
          <motion.div
            key="quiz"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            transition={{ duration: 0.5 }}
          >
            <QuizEngine />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  )
}
