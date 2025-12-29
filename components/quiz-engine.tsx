"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { useGame } from "@/contexts/game-context"
import { Zap, Coins, Flame, ChevronRight, X, Lightbulb } from "lucide-react"

export function QuizEngine() {
  const {
    currentQuestion,
    currentQuestionIndex,
    questions,
    timeRemaining,
    setTimeRemaining,
    answerQuestion,
    nextQuestion,
    endGame,
    user,
    streak,
    usePowerUp,
    applyMultiverseGlitch,
  } = useGame()

  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null)
  const [showResult, setShowResult] = useState(false)
  const [showHint, setShowHint] = useState(false)
  const [eliminatedOptions, setEliminatedOptions] = useState<number[]>([])
  const [usedPowerUps, setUsedPowerUps] = useState<Set<string>>(new Set())

  const handleUsePowerUp = async (powerUpId: string) => {
    const powerUp = user?.powerUps.find((p) => p.id === powerUpId)
    if (!powerUp || powerUp.count <= 0) return

    // 🔥 FIRST: consume the power-up
    await usePowerUp(powerUpId)

    if (powerUpId === "hint" && currentQuestion?.hint) {
      setShowHint(true)
    } else if (powerUpId === "skip") {
      handleNext()
    } else if (powerUpId === "fifty" && currentQuestion) {
      if (eliminatedOptions.length > 0) return
      const wrongIndices = currentQuestion.options
        .map((_, i) => i)
        .filter((i) => i !== currentQuestion.correctAnswer)
        .sort(() => Math.random() - 0.5)
        .slice(0, 2)
      setEliminatedOptions(wrongIndices)
    }
    if (powerUpId === "slow") {
      setTimeRemaining((t) => t + 10)
    }
    if (powerUpId === "glitch") {
      applyMultiverseGlitch()
    }
  }

  // Timer logic
  useEffect(() => {
    let timer: NodeJS.Timeout | null = null

    if (!showResult && timeRemaining > 0) {
      timer = setTimeout(() => setTimeRemaining(timeRemaining - 1), 1000)
    } else if (timeRemaining === 0 && !showResult) {
      handleTimeUp()
    }

    return () => {
      if (timer) {
        clearTimeout(timer)
      }
    }
  }, [timeRemaining, showResult])

  const handleTimeUp = () => {
    setIsCorrect(false)
    setShowResult(true)
  }

  const handleAnswer = async (index: number) => {
    if (showResult || selectedAnswer !== null) return

    setSelectedAnswer(index)

    const correct = await answerQuestion(index) // 🔥 AWAIT
    setIsCorrect(correct ?? false)
    setShowResult(true)
  }

  const handleNext = () => {
    setSelectedAnswer(null)
    setIsCorrect(null)
    setShowResult(false)
    setShowHint(false)
    setEliminatedOptions([])
    setUsedPowerUps(new Set())   // 🔥 RESET HERE
    nextQuestion()
  }

  if (!currentQuestion) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="glass-card rounded-2xl p-8 text-center">
          <h2 className="text-2xl font-bold text-cyan-400 mb-4">Quiz Complete!</h2>
          <p className="text-muted-foreground mb-6">Great job! Check your results in the lobby.</p>
          <button
            onClick={endGame}
            className="glass-card px-6 py-3 rounded-xl text-cyan-400 hover:bg-cyan-500/20 transition-colors"
          >
            Return to Lobby
          </button>
        </div>
      </div>
    )
  }

  const timerPercentage = (timeRemaining / 30) * 100
  const timerColor = timeRemaining > 10 ? "stroke-cyan-500" : timeRemaining > 5 ? "stroke-yellow-500" : "stroke-red-500"

  return (
    <div className="min-h-screen p-4 md:p-8 flex flex-col">
      {/* Header */}
      <header className="flex items-center justify-between mb-6">
        <button onClick={endGame} className="glass p-2 rounded-lg hover:bg-muted transition-colors">
          <X className="w-5 h-5 text-muted-foreground" />
        </button>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 glass px-3 py-1 rounded-lg">
            <Flame className="w-4 h-4 text-orange-400" />
            <span className="text-orange-400 font-bold">{streak}</span>
          </div>
          <div className="flex items-center gap-2 glass px-3 py-1 rounded-lg">
            <Zap className="w-4 h-4 text-cyan-400" />
            <span className="text-cyan-400">{user?.xp}</span>
          </div>
          <div className="flex items-center gap-2 glass px-3 py-1 rounded-lg">
            <Coins className="w-4 h-4 text-yellow-400" />
            <span className="text-yellow-400">{user?.coins}</span>
          </div>
        </div>
      </header>

      {/* Progress */}
      <div className="mb-6">
        <div className="flex justify-between text-sm text-muted-foreground mb-2">
          <span>
            Question {currentQuestionIndex + 1} of {questions.length}
          </span>
          <span>
            Difficulty: {"★".repeat(currentQuestion.difficulty)}
            {"☆".repeat(5 - currentQuestion.difficulty)}
          </span>
        </div>
        <div className="h-1 bg-muted rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-cyan-500 to-purple-500"
            initial={{ width: 0 }}
            animate={{ width: `${((currentQuestionIndex + 1) / questions.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Main quiz area */}
      <div className="flex-1 flex flex-col items-center justify-center max-w-2xl mx-auto w-full">
        {/* Timer */}
        <div className="relative w-24 h-24 mb-6">
          <svg className="w-full h-full transform -rotate-90">
            <circle cx="48" cy="48" r="44" fill="none" stroke="currentColor" strokeWidth="4" className="text-muted" />
            <circle
              cx="48"
              cy="48"
              r="44"
              fill="none"
              strokeWidth="4"
              strokeLinecap="round"
              className={timerColor}
              strokeDasharray={276.46}
              strokeDashoffset={276.46 - (276.46 * timerPercentage) / 100}
              style={{ transition: "stroke-dashoffset 1s linear" }}
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className={`text-2xl font-bold ${timeRemaining <= 5 ? "text-red-500" : "text-foreground"}`}>
              {timeRemaining}
            </span>
          </div>
        </div>

        {/* Category badge */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass px-4 py-1 rounded-full mb-4"
        >
          <span className="text-sm text-purple-400 uppercase tracking-widest">
            {currentQuestion.category.replace("-", " ")}
          </span>
        </motion.div>

        {/* Question card */}
        <motion.div
          key={currentQuestion.id}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className={`
            glass-card rounded-2xl p-6 md:p-8 w-full mb-6 relative overflow-hidden
            ${showResult && isCorrect ? "ring-2 ring-green-500 neon-glow-cyan" : ""}
            ${showResult && !isCorrect ? "ring-2 ring-red-500" : ""}
          `}
        >
          {/* Result overlay */}
          <AnimatePresence>
            {showResult && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className={`absolute inset-0 ${isCorrect ? "bg-green-500/10" : "bg-red-500/10"}`}
              />
            )}
          </AnimatePresence>

          <h2 className="text-xl md:text-2xl text-foreground text-center leading-relaxed relative z-10">
            {currentQuestion.question}
          </h2>

          {/* Hint */}
          {showHint && currentQuestion.hint && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/30 flex items-center gap-2"
            >
              <Lightbulb className="w-5 h-5 text-yellow-400" />
              <span className="text-sm text-yellow-400">{currentQuestion.hint}</span>
            </motion.div>
          )}
        </motion.div>

        {/* Options */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 w-full mb-6">
          {currentQuestion.options.map((option, index) => {
          const isSelected = selectedAnswer === index
          const isCorrectAnswer = index === currentQuestion.correctAnswer

          let optionClass =
            "glass-card rounded-xl p-4 text-left transition-all duration-300 border cursor-pointer"

          // BEFORE result → show selected
          if (!showResult && isSelected) {
            optionClass += " border-cyan-400 bg-cyan-500/20"
          }

          // AFTER result
          if (showResult) {
            if (isCorrectAnswer) {
              optionClass += " border-green-500 bg-green-500/20 text-green-300"
            } else if (isSelected && !isCorrectAnswer) {
              optionClass += " border-red-500 bg-red-500/20 text-red-300"
            } else {
              optionClass += " opacity-50"
            }
          }

          return (
            <motion.button
              key={index}
              whileHover={!showResult ? { scale: 1.03 } : {}}
              whileTap={!showResult ? { scale: 0.97 } : {}}
              disabled={showResult}
              onClick={() => handleAnswer(index)}
              className={optionClass}
            >
              {option}
            </motion.button>
          )
        })}
        </div>

        {/* Power-ups */}
        {!showResult && (
          <div className="flex gap-2 flex-wrap justify-center mb-6">
            {user?.powerUps
              .filter((p) => p.count > 0)
              .map((powerUp) => (
                <motion.button
                  key={powerUp.id}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleUsePowerUp(powerUp.id)}
                  className="glass px-3 py-2 rounded-lg flex items-center gap-2 hover:bg-muted transition-colors"
                >
                  <span>{powerUp.icon}</span>
                  <span className="text-sm text-foreground">{powerUp.name}</span>
                  <span className="text-xs text-muted-foreground">×{powerUp.count}</span>
                </motion.button>
              ))}
          </div>
        )}

        {/* Next button */}
        {showResult && (
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleNext}
            className="glass-card px-8 py-4 rounded-xl text-cyan-400 neon-glow-cyan flex items-center gap-2"
          >
            <span>Next Question</span>
            <ChevronRight className="w-5 h-5" />
          </motion.button>
        )}

        {/* Result feedback */}
        <AnimatePresence>
          {showResult && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="mt-4 text-center"
            >
              {isCorrect ? (
                <div className="text-green-400">
                  <p className="text-2xl font-bold">Correct! +{10 * currentQuestion.difficulty} XP</p>
                  {streak > 1 && <p className="text-sm">Streak bonus: ×{(1 + streak * 0.1).toFixed(1)}</p>}
                </div>
              ) : (
                <p className="text-red-400 text-2xl font-bold">{timeRemaining === 0 ? "Time's up!" : "Wrong Answer"}</p>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
