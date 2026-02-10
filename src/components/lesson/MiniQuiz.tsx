import { useState } from 'react'
import { HelpCircle, CheckCircle2, XCircle } from 'lucide-react'
import type { QuizQuestion } from '../../types/lesson'
import { useProgress } from '../../context/ProgressContext'
import SectionCard from '../ui/SectionCard'

interface MiniQuizProps {
  questions: QuizQuestion[]
  lessonId: string
}

export default function MiniQuiz({ questions, lessonId }: MiniQuizProps) {
  const { markCompleted, saveQuizScore, isCompleted } = useProgress()
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const completed = isCompleted(lessonId)

  const handleAnswer = (questionId: string, optionId: string) => {
    if (answers[questionId]) return
    const newAnswers = { ...answers, [questionId]: optionId }
    setAnswers(newAnswers)

    if (Object.keys(newAnswers).length === questions.length) {
      const correctCount = questions.filter(q => {
        const selectedId = newAnswers[q.id]
        return q.options.find(o => o.id === selectedId)?.isCorrect
      }).length
      const score = Math.round((correctCount / questions.length) * 100)
      saveQuizScore(lessonId, score)
      markCompleted(lessonId)
    }
  }

  return (
    <SectionCard
      icon={HelpCircle}
      label="Mini viktorina"
      accentColor="blue"
      rightAction={
        completed ? (
          <span className="text-xs bg-success-muted text-success px-3 py-1 rounded-full font-medium">
            Tugallandi
          </span>
        ) : undefined
      }
    >
      <div className="space-y-5">
        {questions.map((q, qi) => {
          const selectedId = answers[q.id]
          const isAnswered = !!selectedId

          return (
            <div key={q.id} className="space-y-2">
              <p className="text-sm font-medium text-text-primary">
                {qi + 1}. {q.question}
              </p>
              <div className="space-y-1.5">
                {q.options.map(opt => {
                  let optionClass = 'border-glass-border hover:border-glass-border-hover hover:bg-surface-hover cursor-pointer'
                  let iconNode = <div className="w-4 h-4 rounded-full border-2 border-glass-border-hover shrink-0" />

                  if (isAnswered) {
                    if (opt.isCorrect) {
                      optionClass = 'border-success/40 bg-success-muted'
                      iconNode = <CheckCircle2 size={16} className="text-success shrink-0" />
                    } else if (opt.id === selectedId && !opt.isCorrect) {
                      optionClass = 'border-danger/40 bg-danger-muted animate-shake'
                      iconNode = <XCircle size={16} className="text-danger shrink-0" />
                    } else {
                      optionClass = 'border-glass-border opacity-40'
                      iconNode = <div className="w-4 h-4 rounded-full border-2 border-glass-border shrink-0" />
                    }
                  }

                  return (
                    <button
                      key={opt.id}
                      onClick={() => handleAnswer(q.id, opt.id)}
                      disabled={isAnswered}
                      className={`w-full text-left flex items-center gap-3 p-3 rounded-xl border text-sm transition-all duration-200 ${optionClass}`}
                    >
                      {iconNode}
                      <span className="text-text-secondary">{opt.text}</span>
                    </button>
                  )
                })}
              </div>
              {isAnswered && (
                <div className="animate-toast-in text-xs text-text-secondary bg-surface/50 border border-glass-border p-3 rounded-xl mt-1">
                  {q.explanation}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </SectionCard>
  )
}
