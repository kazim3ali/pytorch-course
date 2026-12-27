import { lazy, useEffect, useState, type ComponentType, type LazyExoticComponent } from 'react'
import { Link, useLocation, useParams } from 'react-router'
import type { MDXProps } from 'mdx/types'
import { mdxComponents } from '@/components/mdx'
import { Quiz } from '@/components/Quiz'
import { lessonBySlug, lessons, modules } from '@/content/curriculum'
import { toggleDone, useProgress, visit } from '@/lib/progress'
import { useTitle } from '@/lib/useTitle'
import { NotFoundPage } from './NotFound'

// One chunk per lesson, fetched only when it is opened.
const files = import.meta.glob<{ default: ComponentType<MDXProps> }>('../content/lessons/*.mdx')
const bodies = new Map<string, LazyExoticComponent<ComponentType<MDXProps>>>(
  Object.entries(files).map(([path, load]) => [path.split('/').pop()!.replace('.mdx', ''), lazy(load)]),
)

/** Reports the lesson's section headings once its content is on the page. */
function Ready({ onReady }: { onReady: () => void }) {
  useEffect(onReady, [onReady])
  return null
}

export function LessonPage() {
  const { slug = '' } = useParams()
  return lessonBySlug.has(slug) && bodies.has(slug) ? <LessonView key={slug} slug={slug} /> : <NotFoundPage />
}

function LessonView({ slug }: { slug: string }) {
  const lesson = lessonBySlug.get(slug)!
  const Body = bodies.get(slug)!
  const index = lessons.indexOf(lesson)
  const next = lessons[index + 1]
  const prev = lessons[index - 1]
  const { done } = useProgress()
  const isDone = done.includes(slug)
  const { hash } = useLocation()
  const [toc, setToc] = useState<{ id: string; text: string }[]>([])
  const [ready, setReady] = useState(false)
  const [onReady] = useState(() => () => setReady(true))
  useTitle(lesson.title)

  useEffect(() => visit(slug), [slug])
  useEffect(() => {
    if (!ready) return
    setToc([...document.querySelectorAll<HTMLElement>('.prose > h2[id]')].map((h) => ({ id: h.id, text: h.textContent ?? '' })))
    if (hash) document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView()
  }, [ready, hash])

  return (
    <div className="wrap lesson">
      <nav className="lesson__side" aria-label="Course">
        <details open={matchMedia('(min-width: 64rem)').matches}>
          <summary>All lessons</summary>
          {modules.map((m) => (
            <div key={m.title}>
              <p>{m.title}</p>
              <ul>
                {m.lessons.map((l) => (
                  <li key={l.slug}>
                    <Link to={`/lessons/${l.slug}`} aria-current={l.slug === slug ? 'page' : undefined}>
                      {l.title}{done.includes(l.slug) && <span className="tick" role="img" aria-label="done">✓</span>}
                    </Link>
                    {l.slug === slug && toc.length > 0 && (
                      <ul className="toc">{toc.map((h) => <li key={h.id}><a href={`#${h.id}`}>{h.text}</a></li>)}</ul>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </details>
      </nav>
      <article>
        <header className="lesson__head">
          <p className="muted">Lesson {index + 1} of {lessons.length}, about {lesson.minutes} minutes</p>
          <h1>{lesson.title}</h1>
          <p className="lede">{lesson.summary}</p>
          <div className="goals">
            <p>After this lesson you can:</p>
            <ul>{lesson.goals.map((g) => <li key={g}>{g}</li>)}</ul>
          </div>
        </header>
        <div className="prose">
          <Body components={mdxComponents} />
        </div>
        <Ready onReady={onReady} />
        <Quiz slug={slug} />
        <div className="finish">
          <button className={isDone ? 'button' : 'button button--main'} aria-pressed={isDone} onClick={() => toggleDone(slug)}>
            {isDone ? 'Done. Mark as not done' : 'Mark as done'}
          </button>
        </div>
        <nav className="pager" aria-label="Previous and next lesson">
          {prev && <Link to={`/lessons/${prev.slug}`}><span>Previous</span>{prev.title}</Link>}
          {next ? <Link className="pager__next" to={`/lessons/${next.slug}`}><span>Next</span>{next.title}</Link>
            : <Link className="pager__next" to="/progress"><span>Finish</span>See your progress</Link>}
        </nav>
      </article>
    </div>
  )
}
