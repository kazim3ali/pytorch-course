import { useState } from 'react'
import { Link } from 'react-router'
import { lessons, modules } from '@/content/curriculum'
import { quizzes } from '@/content/quizzes'
import { resetProgress, useProgress } from '@/lib/progress'
import { useTitle } from '@/lib/useTitle'

export function ProgressPage() {
  useTitle('Your progress')
  const { done, quiz } = useProgress()
  const [confirming, setConfirming] = useState(false)
  const finished = lessons.filter((l) => done.includes(l.slug)).length
  const next = lessons.find((l) => !done.includes(l.slug))
  const empty = finished === 0 && Object.keys(quiz).length === 0

  return (
    <div className="wrap page">
      <h1>Your progress</h1>
      <p className="lede">
        {finished === lessons.length ? 'You finished every lesson.' : `You have finished ${finished} of ${lessons.length} lessons.`}
      </p>
      <progress value={finished} max={lessons.length} aria-label="Lessons finished" />
      {next && <p><Link className="button button--main" to={`/lessons/${next.slug}`}>{empty ? 'Start' : 'Go on'}: {next.title}</Link></p>}
      {modules.map((m) => (
        <section key={m.title}>
          <h2>{m.title}</h2>
          <div className="table-scroll">
            <table className="progress-table">
              <thead><tr><th scope="col">Lesson</th><th scope="col">Status</th><th scope="col">Best quiz score</th></tr></thead>
              <tbody>
                {m.lessons.map((l) => (
                  <tr key={l.slug}>
                    <td><Link to={`/lessons/${l.slug}`}>{l.title}</Link></td>
                    <td>{done.includes(l.slug) ? <b className="is-done">Done</b> : 'Not done'}</td>
                    <td>{quiz[l.slug] === undefined ? 'Not taken' : `${quiz[l.slug]} of ${quizzes[l.slug].length}`}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ))}
      <section>
        <h2>Your data</h2>
        <p>Progress is stored only in this browser. Clearing site data removes it, and it does not carry over to other devices.</p>
        {confirming ? (
          <p className="controls">
            <span>Delete all progress and quiz scores?</span>
            <button className="button button--danger" onClick={() => { resetProgress(); setConfirming(false) }}>Delete progress</button>
            <button className="button" onClick={() => setConfirming(false)}>Keep it</button>
          </p>
        ) : (
          <button className="button" disabled={empty} onClick={() => setConfirming(true)}>Reset progress</button>
        )}
      </section>
    </div>
  )
}
