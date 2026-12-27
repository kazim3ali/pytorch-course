import { Link } from 'react-router'
import { lessons, modules, type Lesson } from '@/content/curriculum'
import { useProgress } from '@/lib/progress'

export function LessonList({ match = () => true }: { match?: (l: Lesson) => boolean }) {
  const { done } = useProgress()
  return modules.map((m) => {
    const shown = m.lessons.filter(match)
    if (!shown.length) return null
    return (
      <section key={m.title} className="module">
        <header>
          <h2>{m.title}</h2>
          <p>{m.blurb}</p>
        </header>
        <ol>
          {shown.map((l) => (
            <li key={l.slug} value={lessons.indexOf(l) + 1}>
              <Link to={`/lessons/${l.slug}`} className="lesson-row">
                <span className="lesson-row__n" aria-hidden="true">{lessons.indexOf(l) + 1}</span>
                <span className="lesson-row__text"><b>{l.title}</b><span>{l.summary}</span></span>
                <span className="lesson-row__meta">{done.includes(l.slug) ? <em>Done</em> : `${l.minutes} min`}</span>
              </Link>
            </li>
          ))}
        </ol>
      </section>
    )
  })
}
