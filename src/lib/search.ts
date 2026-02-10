import Fuse from 'fuse.js'
import lessonsData from '../data/lessons.json'
import glossaryData from '../data/glossary.json'

export interface SearchItem {
  type: 'lesson' | 'glossary'
  id: string
  title: string
  content: string
}

const searchItems: SearchItem[] = [
  ...lessonsData.map(l => ({
    type: 'lesson' as const,
    id: l.id,
    title: l.title,
    content: `${l.oneSentence} ${l.simpleExplanation} ${l.oneMinuteSummary}`,
  })),
  ...glossaryData.map(g => ({
    type: 'glossary' as const,
    id: g.id,
    title: g.term,
    content: `${g.uzbekDefinition} ${g.analogy}`,
  })),
]

export const fuse = new Fuse(searchItems, {
  keys: ['title', 'content'],
  threshold: 0.4,
  includeMatches: true,
})
