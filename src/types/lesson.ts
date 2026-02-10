export interface Term {
  id: string
  english: string
  uzbek: string
  definition: string
  lifeExample: string
  commonMistake: string
}

export interface QuizOption {
  id: string
  text: string
  isCorrect: boolean
}

export interface QuizQuestion {
  id: string
  question: string
  options: QuizOption[]
  explanation: string
}

export interface Lesson {
  id: string
  slideNumber: number
  sectionId: string
  title: string
  oneSentence: string
  simpleExplanation: string
  terms: Term[]
  realLifeScenario: string
  quiz: QuizQuestion[]
  oneMinuteSummary: string
  simulationId?: string
}

export interface Section {
  id: string
  title: string
  lessonIds: string[]
}
