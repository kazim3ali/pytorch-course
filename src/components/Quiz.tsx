import { useRef, useState } from 'react'
import { quizzes } from '@/content/quizzes'
import { recordQuiz, useProgress } from '@/lib/progress'

export function Quiz({ slug }: { slug: string }) {
  const questions = quizzes[slug] ?? []
  const [picked, setPicked] = useState<(number | null)[]>(() => questions.map(() => null))
  const [checked, setChecked] = useState(false)
  const result = useRef<HTMLParagraphElement>(null)
  const best = useProgress().quiz[slug]
  if (!questions.length) return null

  const score = questions.filter((q, i) => picked[i] === q.answer).length
  const missing = picked.filter((p) => p === null).length

  const check = () => {
    setChecked(true)
    recordQuiz(slug, score)
    requestAnimationFrame(() => result.current?.focus())
  }
  const retry = () => {
    setPicked(questions.map(() => null))
    setChecked(false)
  }

  return (
    <section className="quiz" aria-labelledby="quiz-title">
      <h2 id="quiz-title">Check yourself</h2>
      {questions.map((q, i) => (
        <fieldset key={i} disabled={checked}>
          <legend>{i + 1}. {q.question}</legend>
          {q.options.map((option, j) => {
            const mark = !checked ? '' : j === q.answer ? 'is-right' : picked[i] === j ? 'is-wrong' : ''
            return (
              <label key={j} className={`option ${mark}`}>
                <input
                  type="radio"
                  name={`${slug}-${i}`}
                  checked={picked[i] === j}
                  onChange={() => setPicked(picked.map((p, k) => (k === i ? j : p)))}
                />
                <span>{option}</span>
                {mark && <b>{mark === 'is-right' ? 'Correct answer' : 'Your answer'}</b>}
              </label>
            )
          })}
          {checked && <p className="why">{q.why}</p>}
        </fieldset>
      ))}
      <div className="quiz__foot">
        {checked ? (
          <>
            <p ref={result} tabIndex={-1} className="quiz__score">
              You got {score} of {questions.length}.
            </p>
            <button className="button" onClick={retry}>Try again</button>
          </>
        ) : (
          <>
            <button className="button button--main" onClick={check} disabled={missing > 0}>Check answers</button>
            <span className="muted">
              {missing > 0 ? `${missing} left to answer` : 'Ready when you are'}
              {best !== undefined && ` · best so far ${best} of ${questions.length}`}
            </span>
          </>
        )}
      </div>
    </section>
  )
}
