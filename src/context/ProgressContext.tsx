import { createContext, useContext, type ReactNode } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { STORAGE_KEY } from '../lib/constants'

interface Progress {
  completedLessons: string[]
  quizScores: Record<string, number>
}

interface ProgressContextType {
  progress: Progress
  markCompleted: (lessonId: string) => void
  saveQuizScore: (lessonId: string, score: number) => void
  isCompleted: (lessonId: string) => boolean
  getOverallProgress: () => number
  resetProgress: () => void
}

const defaultProgress: Progress = {
  completedLessons: [],
  quizScores: {},
}

const ProgressContext = createContext<ProgressContextType | null>(null)

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useLocalStorage<Progress>(STORAGE_KEY, defaultProgress)

  const markCompleted = (lessonId: string) => {
    setProgress(prev => ({
      ...prev,
      completedLessons: prev.completedLessons.includes(lessonId)
        ? prev.completedLessons
        : [...prev.completedLessons, lessonId],
    }))
  }

  const saveQuizScore = (lessonId: string, score: number) => {
    setProgress(prev => ({
      ...prev,
      quizScores: { ...prev.quizScores, [lessonId]: score },
    }))
  }

  const isCompleted = (lessonId: string) => progress.completedLessons.includes(lessonId)

  const getOverallProgress = () => {
    return 0
  }

  const resetProgress = () => setProgress(defaultProgress)

  return (
    <ProgressContext.Provider value={{ progress, markCompleted, saveQuizScore, isCompleted, getOverallProgress, resetProgress }}>
      {children}
    </ProgressContext.Provider>
  )
}

export function useProgress() {
  const ctx = useContext(ProgressContext)
  if (!ctx) throw new Error('useProgress must be used within ProgressProvider')
  return ctx
}
