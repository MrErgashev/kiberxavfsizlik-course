import { useState } from 'react'
import { HelpCircle, CheckCircle2, XCircle } from 'lucide-react'
import type { QuizQuestion } from '../../types/lesson'
import { useProgress } from '../../context/ProgressContext'

interface MiniQuizProps {
  questions: QuizQuestion[]
  lessonId: string
}

export default function MiniQuiz({ questions, lessonId }: MiniQuizProps) {
  const { markCompleted, saveQuizScore, isCompleted } = useProgress()
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const completed = isCompleted(lessonId)

  const handleAnswer = (questionId: string, optionId: string) => {
    if (answers[questionId]) return // already answered
    const newAnswers = { ...answers, [questionId]: optionId }
    setAnswers(newAnswers)

    // Check if all questions answered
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
    <div className="bg-white border border-slate-200 rounded-xl p-5">
      <div className="flex items-center gap-2 mb-4">
        <HelpCircle size={18} className="text-slate-600" />
        <h3 className="text-sm font-semibold text-slate-700 uppercase tracking-wide">Mini viktorina</h3>
        {completed && (
          <span className="ml-auto text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-medium">
            Tugallandi
          </span>
        )}
      </div>

      <div className="space-y-5">
        {questions.map((q, qi) => {
          const selectedId = answers[q.id]
          const isAnswered = !!selectedId

          return (
            <div key={q.id} className="space-y-2">
              <p className="text-sm font-medium text-slate-800">
                {qi + 1}. {q.question}
              </p>
              <div className="space-y-1.5">
                {q.options.map(opt => {
                  let optionClass = 'border-slate-200 hover:bg-slate-50 cursor-pointer'
                  if (isAnswered) {
                    if (opt.isCorrect) {
                      optionClass = 'border-green-300 bg-green-50'
                    } else if (opt.id === selectedId && !opt.isCorrect) {
                      optionClass = 'border-red-300 bg-red-50'
                    } else {
                      optionClass = 'border-slate-200 opacity-50'
                    }
                  }

                  return (
                    <button
                      key={opt.id}
                      onClick={() => handleAnswer(q.id, opt.id)}
                      disabled={isAnswered}
                      className={`w-full text-left flex items-center gap-2 p-3 rounded-lg border text-sm transition-colors ${optionClass}`}
                    >
                      {isAnswered && opt.isCorrect && <CheckCircle2 size={16} className="text-green-600 shrink-0" />}
                      {isAnswered && opt.id === selectedId && !opt.isCorrect && <XCircle size={16} className="text-red-500 shrink-0" />}
                      {!isAnswered && <div className="w-4 h-4 rounded-full border-2 border-slate-300 shrink-0" />}
                      <span className="text-slate-700">{opt.text}</span>
                    </button>
                  )
                })}
              </div>
              {isAnswered && (
                <p className="text-xs text-slate-600 bg-slate-50 p-2 rounded-lg mt-1">
                  {q.explanation}
                </p>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
