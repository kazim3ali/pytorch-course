import { Link } from 'react-router'
import { DemoHeading } from '@/components/demos/kit'
import LineFit from '@/components/demos/LineFit'
import { LessonList } from '@/components/LessonList'
import { lessonBySlug, lessons } from '@/content/curriculum'
import { useProgress } from '@/lib/progress'
import { useTitle } from '@/lib/useTitle'

export function HomePage() {
  useTitle()
  const { done, last } = useProgress()
  const next = (last && !done.includes(last) && lessonBySlug.get(last)) || lessons.find((l) => !done.includes(l.slug))
  const started = !!last || done.length > 0
  return (
    <>
      <section className="hero wrap">
        <div className="hero__text">
          <h1>Learn PyTorch by watching it learn</h1>
          <p className="lede">
            Eighteen short lessons take you from your first tensor to a working transformer. You can poke at every key idea in the browser before you write the code.
          </p>
          <div className="hero__actions">
            <Link className="button button--main" to={next ? `/lessons/${next.slug}` : '/progress'}>
              {!started ? 'Start lesson 1' : next ? `Continue: ${next.title}` : 'See your results'}
            </Link>
            <Link className="button" to="/demos">Play with the demos</Link>
          </div>
          <p className="muted">Free, with no account. You need basic Python and nothing else.</p>
        </div>
        <DemoHeading value="h2"><LineFit /></DemoHeading>
      </section>
      <div className="wrap"><LessonList /></div>
    </>
  )
}
