import { useParams, Link } from 'react-router-dom'
import { ChevronLeft, ChevronRight, BookOpen, FlaskConical } from 'lucide-react'
import lessonsData from '../../data/lessons.json'
import type { Lesson } from '../../types/lesson'
import OneSentenceSummary from './OneSentenceSummary'
import SimpleExplanation from './SimpleExplanation'
import TermsSection from './TermsSection'
import RealLifeScenario from './RealLifeScenario'
import MiniQuiz from './MiniQuiz'
import OneMinuteSummary from './OneMinuteSummary'
import IconBadge from '../ui/IconBadge'

const lessons = lessonsData as Lesson[]

export default function LessonPage() {
  const { lessonId } = useParams<{ lessonId: string }>()
  const lessonIndex = lessons.findIndex(l => l.id === lessonId)
  const lesson = lessons[lessonIndex]

  if (!lesson) {
    return (
      <div className="text-center py-12">
        <h2 className="text-xl font-semibold text-text-primary">Dars topilmadi</h2>
        <p className="text-text-muted mt-2">Bu dars mavjud emas.</p>
        <Link to="/lesson/lesson-01" className="text-accent-hover hover:text-accent mt-4 inline-block transition-colors">
          Birinchi darsga qaytish
        </Link>
      </div>
    )
  }

  const prevLesson = lessonIndex > 0 ? lessons[lessonIndex - 1] : null
  const nextLesson = lessonIndex < lessons.length - 1 ? lessons[lessonIndex + 1] : null

  return (
    <div className="space-y-6">
      {/* Lesson header */}
      <div className="flex items-center gap-4">
        <IconBadge icon={BookOpen} size="lg" color="blue" />
        <div>
          <p className="text-sm text-text-muted">Dars {lesson.slideNumber} / {lessons.length}</p>
          <h1 className="text-2xl font-bold text-text-primary tracking-tight">{lesson.title}</h1>
        </div>
      </div>

      <OneSentenceSummary text={lesson.oneSentence} />
      <SimpleExplanation text={lesson.simpleExplanation} />
      {lesson.terms.length > 0 && <TermsSection terms={lesson.terms} />}
      <RealLifeScenario text={lesson.realLifeScenario} />
      {lesson.quiz.length > 0 && <MiniQuiz questions={lesson.quiz} lessonId={lesson.id} />}
      <OneMinuteSummary text={lesson.oneMinuteSummary} />

      {lesson.simulationId && (
        <div className="bg-purple-muted border border-purple/20 rounded-2xl p-5 transition-all duration-200 hover:border-purple/40">
          <div className="flex items-center gap-3">
            <IconBadge icon={FlaskConical} size="sm" color="purple" />
            <div>
              <p className="text-sm text-text-secondary font-medium">Bu darsda simulyatsiya mavjud:</p>
              <Link
                to={`/simulations/${lesson.simulationId}`}
                className="text-purple text-sm font-semibold mt-1 inline-block hover:brightness-125 transition-all"
              >
                Simulyatsiyani boshlash &rarr;
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Navigation */}
      <div className="flex justify-between items-center pt-4 border-t border-glass-border">
        {prevLesson ? (
          <Link
            to={`/lesson/${prevLesson.id}`}
            className="flex items-center gap-2 px-4 py-2 text-sm text-text-secondary bg-glass-bg border border-glass-border rounded-xl hover:border-glass-border-hover hover:text-text-primary transition-all duration-200"
          >
            <ChevronLeft size={16} />
            <span className="hidden sm:inline truncate max-w-[200px]">{prevLesson.title}</span>
            <span className="sm:hidden">Oldingi</span>
          </Link>
        ) : <div />}
        {nextLesson ? (
          <Link
            to={`/lesson/${nextLesson.id}`}
            className="flex items-center gap-2 px-4 py-2 text-sm text-white bg-accent rounded-xl hover:bg-accent-hover hover:shadow-[0_0_20px_var(--accent-glow)] transition-all duration-200"
          >
            <span className="hidden sm:inline truncate max-w-[200px]">{nextLesson.title}</span>
            <span className="sm:hidden">Keyingi</span>
            <ChevronRight size={16} />
          </Link>
        ) : <div />}
      </div>
    </div>
  )
}
