import { useParams, Link } from 'react-router-dom'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import lessonsData from '../../data/lessons.json'
import type { Lesson } from '../../types/lesson'
import OneSentenceSummary from './OneSentenceSummary'
import SimpleExplanation from './SimpleExplanation'
import TermsSection from './TermsSection'
import RealLifeScenario from './RealLifeScenario'
import MiniQuiz from './MiniQuiz'
import OneMinuteSummary from './OneMinuteSummary'

const lessons = lessonsData as Lesson[]

export default function LessonPage() {
  const { lessonId } = useParams<{ lessonId: string }>()
  const lessonIndex = lessons.findIndex(l => l.id === lessonId)
  const lesson = lessons[lessonIndex]

  if (!lesson) {
    return (
      <div className="text-center py-12">
        <h2 className="text-xl font-semibold text-slate-800">Dars topilmadi</h2>
        <p className="text-slate-500 mt-2">Bu dars mavjud emas.</p>
        <Link to="/lesson/lesson-01" className="text-primary-light hover:underline mt-4 inline-block">
          Birinchi darsga qaytish
        </Link>
      </div>
    )
  }

  const prevLesson = lessonIndex > 0 ? lessons[lessonIndex - 1] : null
  const nextLesson = lessonIndex < lessons.length - 1 ? lessons[lessonIndex + 1] : null

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm text-slate-500">Dars {lesson.slideNumber} / {lessons.length}</p>
        <h1 className="text-2xl font-bold text-slate-900 mt-1">{lesson.title}</h1>
      </div>

      <OneSentenceSummary text={lesson.oneSentence} />
      <SimpleExplanation text={lesson.simpleExplanation} />
      {lesson.terms.length > 0 && <TermsSection terms={lesson.terms} />}
      <RealLifeScenario text={lesson.realLifeScenario} />
      {lesson.quiz.length > 0 && <MiniQuiz questions={lesson.quiz} lessonId={lesson.id} />}
      <OneMinuteSummary text={lesson.oneMinuteSummary} />

      {lesson.simulationId && (
        <div className="bg-purple-50 border border-purple-200 rounded-xl p-4">
          <p className="text-sm text-purple-700 font-medium">Bu darsda simulyatsiya mavjud:</p>
          <Link
            to={`/simulations/${lesson.simulationId}`}
            className="text-purple-600 hover:underline text-sm font-semibold mt-1 inline-block"
          >
            Simulyatsiyani boshlash →
          </Link>
        </div>
      )}

      {/* Navigation */}
      <div className="flex justify-between items-center pt-4 border-t border-slate-200">
        {prevLesson ? (
          <Link
            to={`/lesson/${prevLesson.id}`}
            className="flex items-center gap-1 text-sm text-primary-light hover:underline"
          >
            <ChevronLeft size={16} />
            {prevLesson.title}
          </Link>
        ) : <div />}
        {nextLesson ? (
          <Link
            to={`/lesson/${nextLesson.id}`}
            className="flex items-center gap-1 text-sm text-primary-light hover:underline"
          >
            {nextLesson.title}
            <ChevronRight size={16} />
          </Link>
        ) : <div />}
      </div>
    </div>
  )
}
