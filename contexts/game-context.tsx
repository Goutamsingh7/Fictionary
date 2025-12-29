"use client"

import { createContext, useContext, useEffect, useState, type ReactNode } from "react"
import { onAuthStateChanged } from "firebase/auth"
import { auth, db } from "@/lib/firebase"
import { signOut } from "firebase/auth"
import { doc, getDoc, getDocs, setDoc, serverTimestamp, updateDoc, increment, collection, query, orderBy, limit } from "firebase/firestore"

interface GameUser {
  uid: string
  name: string
  email: string
  avatar: string
  xp: number
  coins: number
  level: number
  powerUps: PowerUp[]
  totalCorrect: number
  totalAnswered: number
}

interface PowerUp {
  id: string
  name: string
  icon: string
  description: string
  cost: number
  count: number
}

interface Question {
  id: string
  question: string
  options: string[]
  correctAnswer: number
  category: "movies" | "games" | "anime" | "tv-shows"
  difficulty: number
  hint?: string
}

interface GameState {
  user: GameUser | null
  isAuthenticated: boolean
  loading: boolean
  currentQuestion: Question | null
  currentQuestionIndex: number
  score: number
  streak: number
  timeRemaining: number
  isPlaying: boolean
  questions: Question[]
  leaderboard: LeaderboardEntry[]
}

interface LeaderboardEntry {
  uid: string
  name: string
  avatar: string
  xp: number
  level: number
  accuracy: number
}

interface GameContextType extends GameState {
  login: (userData: Partial<GameUser>) => void
  logout: () => void
  startGame: () => void
  endGame: () => void
  answerQuestion: (answerIndex: number) => Promise<boolean>
  usePowerUp: (powerUpId: string) => void
  buyPowerUp: (powerUpId: string) => void
  nextQuestion: () => void
  applyMultiverseGlitch: () => void
  setTimeRemaining: (value: number | ((prev: number) => number)) => void
}

const defaultPowerUps: PowerUp[] = [
  { id: "hint", name: "Hint Reveal", icon: "🧠", description: "Reveals a helpful hint", cost: 50, count: 0 },
  { id: "skip", name: "Skip Question", icon: "⏭", description: "Skip to next question", cost: 75, count: 0 },
  { id: "slow", name: "Slow Timer", icon: "⏱", description: "Adds 10 seconds", cost: 40, count: 0 },
  { id: "fifty", name: "50/50", icon: "🎲", description: "Removes two wrong answers", cost: 60, count: 0 },
  { id: "glitch", name: "Multiverse Glitch", icon: "🔮", description: "Get an easier question", cost: 100, count: 0 },
]

const sampleQuestions: Question[] = [
  {
    id: "1",
    question: 'In which movie does the protagonist say "I am Iron Man"?',
    options: ["The Avengers", "Iron Man", "Iron Man 3", "Avengers: Endgame"],
    correctAnswer: 1,
    category: "movies",
    difficulty: 1,
    hint: "It's the first movie in the franchise",
  },
  {
    id: "2",
    question: 'What is the name of the virtual world in "Ready Player One"?',
    options: ["The Matrix", "OASIS", "Metaverse", "Grid"],
    correctAnswer: 1,
    category: "movies",
    difficulty: 2,
    hint: "It's an acronym",
  },
  {
    id: "3",
    question: 'Which anime features the character "Light Yagami"?',
    options: ["Naruto", "Death Note", "Attack on Titan", "One Piece"],
    correctAnswer: 1,
    category: "anime",
    difficulty: 1,
    hint: "He finds a supernatural notebook",
  },
  {
    id: "4",
    question: 'In "The Witcher" games, what is Geralt\'s profession?',
    options: ["Knight", "Witcher", "Mage", "Bard"],
    correctAnswer: 1,
    category: "games",
    difficulty: 1,
    hint: "It's in the title",
  },
  {
    id: "5",
    question: 'What TV show features the character "Walter White"?',
    options: ["Better Call Saul", "Breaking Bad", "Ozark", "Narcos"],
    correctAnswer: 1,
    category: "tv-shows",
    difficulty: 1,
    hint: "He becomes a chemistry expert in crime",
  },
  {
    id: "6",
    question: "Which game features a battle royale on an island that keeps shrinking?",
    options: ["Call of Duty", "Apex Legends", "Fortnite", "All of these"],
    correctAnswer: 3,
    category: "games",
    difficulty: 2,
    hint: "This mechanic is common in the genre",
  },
  {
    id: "7",
    question: 'In "Stranger Things", what is Eleven\'s favorite food?',
    options: ["Pizza", "Eggo Waffles", "Burgers", "Ice Cream"],
    correctAnswer: 1,
    category: "tv-shows",
    difficulty: 2,
    hint: "It's a breakfast item",
  },
  {
    id: "8",
    question: "Which Studio Ghibli film features a bathhouse for spirits?",
    options: ["My Neighbor Totoro", "Princess Mononoke", "Spirited Away", "Howl's Moving Castle"],
    correctAnswer: 2,
    category: "anime",
    difficulty: 2,
    hint: "The main character is a young girl who gets lost",
  },
]

const sampleLeaderboard: LeaderboardEntry[] = [
  { uid: "1", name: "QuantumQuizzer", avatar: "🎮", xp: 15420, level: 25, accuracy: 94 },
  { uid: "2", name: "MultiverseMaster", avatar: "🌌", xp: 12350, level: 22, accuracy: 91 },
  { uid: "3", name: "NeonNinja", avatar: "⚡", xp: 10280, level: 19, accuracy: 88 },
  { uid: "4", name: "CyberSage", avatar: "🔮", xp: 8940, level: 17, accuracy: 85 },
  { uid: "5", name: "PixelProwler", avatar: "👾", xp: 7620, level: 15, accuracy: 82 },
]

const GameContext = createContext<GameContextType | undefined>(undefined)

export function GameProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<GameState>({
    user: null,
    isAuthenticated: false,
    loading: true,
    currentQuestion: null,
    currentQuestionIndex: 0,
    score: 0,
    streak: 0,
    timeRemaining: 30,
    isPlaying: false,
    questions: sampleQuestions,
    leaderboard: sampleLeaderboard,
  })

  useEffect(() => {
  const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
    if (!firebaseUser) {
      setState(prev => ({
        ...prev,
        user: null,
        isAuthenticated: false,
        loading: false,
      }))
      return
    }

    const baseUser = {
      uid: firebaseUser.uid,
      name: firebaseUser.displayName ?? "Player",
      email: firebaseUser.email ?? "",
      avatar: firebaseUser.photoURL ?? "🎮",
      xp: 0,
      coins: 100,
      totalCorrect: 0,
      totalAnswered: 0,
    }

    try {
      const userRef = doc(db, "users", firebaseUser.uid)
      const snap = await getDoc(userRef)

      let data

      if (!snap.exists()) {
        await setDoc(userRef, {
          ...baseUser,
          powerUps: {
            hint: 0,
            skip: 0,
            slow: 0,
            fifty: 0,
            glitch: 0,
          },
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        })

        data = {
          ...baseUser,
          powerUps: {
            hint: 0,
            skip: 0,
            slow: 0,
            fifty: 0,
            glitch: 0,
          },
        }
      } else {
        data = snap.data()
      }

      const gameUser: GameUser = {
        uid: firebaseUser.uid,
        name: data.name,
        email: data.email,
        avatar: data.avatar,
        xp: data.xp,
        coins: data.coins,
        level: calculateLevel(data.xp),
        totalCorrect: data.totalCorrect,
        totalAnswered: data.totalAnswered,
        powerUps: Object.entries(data.powerUps).map(([id, count]) => {
          const base = defaultPowerUps.find(p => p.id === id)!
          return { ...base, count: count as number }
        }),
      }

      setState(prev => ({
        ...prev,
        user: gameUser,
        isAuthenticated: true,
        loading: false,
      }))
    }
    catch (err) {
      console.error("Firestore unavailable, using local user", err)

      const fallbackUser: GameUser = {
        ...baseUser,
        level: calculateLevel(baseUser.xp),
        powerUps: defaultPowerUps.map(p => ({ ...p, count: 0 })),
      }

      setState(prev => ({
        ...prev,
        user: fallbackUser,
        isAuthenticated: true,
        loading: false,
      }))
    }

  })
    fetchLeaderboard()
    return () => unsubscribe()
  }, [])

  const fetchLeaderboard = async () => {
    const q = query(
      collection(db, "leaderboard"),
      orderBy("xp", "desc"),
      limit(10)
    )

    const snap = await getDocs(q)

    const data: LeaderboardEntry[] = snap.docs.map(doc => ({
      ...(doc.data() as LeaderboardEntry),
    }))

    setState(prev => ({
      ...prev,
      leaderboard: data,
    }))
  }

  

  const calculateLevel = (xp: number): number => {
    return Math.floor(Math.sqrt(xp / 100)) + 1
  }

  const xpForNextLevel = (level: number): number => {
    return Math.pow(level, 2) * 100
  }

  const login = (userData: Partial<GameUser>) => {
    setState((prev) => ({
      ...prev,
      user: {
        uid: "guest",
        name: userData.name || "Guest",
        email: "",
        avatar: "🎮",
        xp: 0,
        coins: 50,
        level: 1,
        powerUps: defaultPowerUps.map(p => ({ ...p })),
        totalCorrect: 0,
        totalAnswered: 0,
      },
      isAuthenticated: true,
      loading: false,
    }))
  }

  const logout = async () => {
    await signOut(auth)
  }

  const startGame = () => {
    const shuffled = [...sampleQuestions].sort(() => Math.random() - 0.5)
    setState((prev) => ({
      ...prev,
      isPlaying: true,
      questions: shuffled,
      currentQuestionIndex: 0,
      currentQuestion: shuffled[0],
      score: 0,
      streak: 0,
      timeRemaining: 30,
    }))
  }

  const endGame = () => {
    setState((prev) => ({
      ...prev,
      isPlaying: false,
      currentQuestion: null,
      currentQuestionIndex: 0,
    }))
  }

  const answerQuestion = async (answerIndex: number): Promise<boolean> => {
    if (!state.currentQuestion || !state.user) return false

    const isCorrect = answerIndex === state.currentQuestion.correctAnswer
    const difficulty = state.currentQuestion.difficulty

    const xpGained = isCorrect ? 10 * difficulty : 0
    const coinsGained = isCorrect ? 5 * difficulty : 0
    const newStreak = isCorrect ? state.streak + 1 : 0

    // 🔥 Update Firestore FIRST
    try {
      const userRef = doc(db, "users", state.user.uid)

      await updateDoc(userRef, {
        xp: increment(xpGained),
        coins: increment(coinsGained),
        totalCorrect: increment(isCorrect ? 1 : 0),
        totalAnswered: increment(1),
        updatedAt: serverTimestamp(),
      })
    } catch (err) {
      console.error("Failed to update Firestore XP", err)
    }

    try {
      const leaderboardRef = doc(db, "leaderboard", state.user.uid)

      const accuracy =
        Math.round(
          ((state.user.totalCorrect + (isCorrect ? 1 : 0)) /
            (state.user.totalAnswered + 1)) * 100
        ) || 0

      await setDoc(
        leaderboardRef,
        {
          uid: state.user.uid,
          name: state.user.name,
          avatar: state.user.avatar,
          xp: state.user.xp + xpGained,
          level: calculateLevel(state.user.xp + xpGained),
          accuracy,
          updatedAt: serverTimestamp(),
        },
        { merge: true }
      )
    } catch (err) {
      console.error("Failed to update leaderboard", err)
    }
    
    // ✅ Then update local UI state
    const newXp = state.user.xp + xpGained
    // const newLevel = calculateLevel(newXp)

    setState(prev => {
      if (!prev.user) return prev

      const newXp = prev.user.xp + xpGained

      return {
        ...prev,
        streak: isCorrect ? prev.streak + 1 : 0,
        user: {
          ...prev.user,
          xp: newXp,
          coins: prev.user.coins + coinsGained,
          level: calculateLevel(newXp),
          totalCorrect: prev.user.totalCorrect + (isCorrect ? 1 : 0),
          totalAnswered: prev.user.totalAnswered + 1,
        },
      }
    })

    return isCorrect
  }

  const nextQuestion = () => {
    const nextIndex = state.currentQuestionIndex + 1
    if (nextIndex >= state.questions.length) {
      endGame()
      return
    }
    setState((prev) => ({
      ...prev,
      currentQuestionIndex: nextIndex,
      currentQuestion: prev.questions[nextIndex],
      timeRemaining: 30,
    }))
  }

  const applyMultiverseGlitch = () => {
    if (!state.currentQuestion) return

    const currentDifficulty = state.currentQuestion.difficulty

    const easier = state.questions.filter(
      q => q.difficulty < currentDifficulty
    )

    if (easier.length === 0) return

    const replacement = easier[Math.floor(Math.random() * easier.length)]

    setState(prev => ({
      ...prev,
      currentQuestion: replacement,
    }))
  }


  const usePowerUp = async (powerUpId: string) => {
    if (!state.user) return

    const powerUp = state.user.powerUps.find(p => p.id === powerUpId)
    if (!powerUp || powerUp.count <= 0) return

    const userRef = doc(db, "users", state.user.uid)

    await updateDoc(userRef, {
      [`powerUps.${powerUpId}`]: increment(-1),
    })

    setState(prev => {
      if (!prev.user) return prev

      return {
        ...prev,
        user: {
          ...prev.user,
          powerUps: prev.user.powerUps.map(p =>
            p.id === powerUpId ? { ...p, count: p.count - 1 } : p
          ),
        },
      }
    })
  }


  const buyPowerUp = async (powerUpId: string) => {
    if (!state.user) return

    const powerUp = defaultPowerUps.find(p => p.id === powerUpId)
    if (!powerUp || state.user.coins < powerUp.cost) return

    const userRef = doc(db, "users", state.user.uid)

    try {
      await updateDoc(userRef, {
        coins: increment(-powerUp.cost),
        [`powerUps.${powerUpId}`]: increment(1),
        updatedAt: serverTimestamp(),
      })

      // Update local UI
      setState(prev => ({
        ...prev,
        user: prev.user
          ? {
              ...prev.user,
              coins: prev.user.coins - powerUp.cost,
              powerUps: prev.user.powerUps.map(p =>
                p.id === powerUpId ? { ...p, count: p.count + 1 } : p
              ),
            }
          : null,
      }))
    } catch (err) {
      console.error("Failed to buy power-up", err)
    }
  }

  const setTimeRemaining = (updater: number | ((prev: number) => number)) => {
    setState(prev => ({
      ...prev,
      timeRemaining:
        typeof updater === "function"
          ? updater(prev.timeRemaining)
          : updater,
    }))
  }


  return (
    <GameContext.Provider
      value={{
        ...state,
        login,
        logout,
        startGame,
        endGame,
        answerQuestion,
        usePowerUp,
        buyPowerUp,
        nextQuestion,
        applyMultiverseGlitch,
        setTimeRemaining,
      }}
    >
      {children}
    </GameContext.Provider>
  )
}

export function useGame() {
  const context = useContext(GameContext)
  if (context === undefined) {
    throw new Error("useGame must be used within a GameProvider")
  }
  return context
}
