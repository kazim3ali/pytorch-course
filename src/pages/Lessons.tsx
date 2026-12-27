import { useState } from 'react'
import { LessonList } from '@/components/LessonList'
import { lessons, type Lesson } from '@/content/curriculum'
import { useTitle } from '@/lib/useTitle'

export function LessonsPage() {
  useTitle('Lessons')
  const [query, setQuery] = useState('')
  const words = query.toLowerCase().split(/\s+/).filter(Boolean)
  const match = (l: Lesson) => {
    const text = [l.title, l.summary, ...l.goals].join(' ').toLowerCase()
    return words.every((w) => text.includes(w))
  }
  const count = lessons.filter(match).length
  return (
    <div className="wrap page">
      <h1>Lessons</h1>
      <p className="lede">Take them in order the first time. Each one builds on the last.</p>
      <label className="field field--search">Find a lesson
        <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="gradient, images, save…" />
      </label>
      <p className="muted" role="status">{words.length ? `${count} ${count === 1 ? 'lesson matches' : 'lessons match'}` : ''}</p>
      {count === 0 && <p>Nothing matches “{query}”. Try a shorter word, or look in the glossary.</p>}
      <LessonList match={match} />
    </div>
  )
}
