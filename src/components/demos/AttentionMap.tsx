import { useState } from 'react'
import { Choice, Demo, range, softmax } from './kit'

const words = ['The', 'cat', 'slept', 'because', 'it', 'was', 'tired']
// Hand-picked 4-d vectors so that the pattern is readable. A real model learns these.
const Q = [[1, 2, 0, 0], [0, 2, 1, 0], [0, 4, 0, 0], [0, 0, 3, 1], [0, 5, 0, 0], [0, 2, 1, 2], [0, 4, 1, 1]]
const K = [[1, 0, 0, 0], [0, 2, 0, 0], [0, 0, 2, 0], [0, 0, 1, 0], [0, 1, 0, 0], [0, 0, 1, 1], [0, 0, 1, 2]]

export default function AttentionMap() {
  const [row, setRow] = useState(4)
  const [mask, setMask] = useState(0)
  const [scaled, setScaled] = useState(1)
  const weights = Q.map((q, i) => softmax(K.map((k, j) => (mask && j > i ? -Infinity : q.reduce((s, v, d) => s + v * k[d], 0) / (scaled ? 2 : 1)))))
  const w = weights[row]
  const top = w.indexOf(Math.max(...w))
  return (
    <Demo title="Who attends to whom" hint="Each row is one word asking a question of every word. Rows add up to 100%. Vectors here are hand-picked, not trained.">
      <div className="controls">
        <Choice label="Causal mask" value={mask} onChange={setMask} options={[[0, 'Off'], [1, 'On']]} />
        <Choice label="Divide by √d" value={scaled} onChange={setScaled} options={[[1, 'Yes'], [0, 'No']]} />
      </div>
      <div className="table-scroll">
        <table className="heat">
          <thead><tr><td />{words.map((t) => <th key={t} scope="col">{t}</th>)}</tr></thead>
          <tbody>
            {range(words.length).map((i) => (
              <tr key={i} className={i === row ? 'is-row' : ''}>
                <th scope="row"><button aria-pressed={i === row} onClick={() => setRow(i)}>{words[i]}</button></th>
                {weights[i].map((v, j) => (
                  <td key={j} onPointerEnter={() => setRow(i)} style={{ background: `color-mix(in srgb, var(--fwd) ${v * 55}%, var(--mid))` }}>
                    {mask && j > i ? '–' : Math.round(v * 100)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="verdict" role="status">“{words[row]}” looks most at “{words[top]}” ({Math.round(w[top] * 100)}%).{mask ? ' Later words are hidden, as in a text generator.' : ''}</p>
    </Demo>
  )
}
