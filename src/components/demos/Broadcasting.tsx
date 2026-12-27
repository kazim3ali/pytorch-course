import { useId, useState } from 'react'
import { Demo } from './kit'

const presets = [['3, 1', '1, 4'], ['32, 10', '10'], ['8, 3, 28, 28', '3, 1, 1'], ['4, 3', '4']]

function parse(text: string): number[] | null {
  const t = text.replace(/[()[\]\s]/g, '').replace(/,$/, '')
  if (t === '') return []
  const dims = t.split(',').map(Number)
  return dims.length <= 6 && dims.every((d) => Number.isInteger(d) && d > 0 && d < 1e6) ? dims : null
}

export default function Broadcasting() {
  const [a, setA] = useState('3, 1')
  const [b, setB] = useState('1, 4')
  const id = useId()
  const A = parse(a)
  const B = parse(b)

  let body = <p className="verdict is-bad" role="status">Use whole numbers separated by commas, up to six dimensions. For example: 3, 1</p>
  if (A && B) {
    const n = Math.max(A.length, B.length)
    const cols = Array.from({ length: n }, (_, i) => {
      const da = A[i - (n - A.length)]
      const db = B[i - (n - B.length)]
      const ok = da === undefined || db === undefined || da === db || da === 1 || db === 1
      return { da, db, ok, out: ok ? (da === undefined ? db : db === undefined ? da : da === 1 ? db : da) : null }
    })
    const bad = cols.find((c) => !c.ok)
    const cell = (d: number | undefined, out: number | null) => (
      <>{d ?? '–'}{out !== null && d !== out && <small> stretches to {out}</small>}</>
    )
    body = (
      <>
        <div className="table-scroll">
          <table className="align-table">
            <tbody>
              <tr><th scope="row">A</th>{cols.map((c, i) => <td key={i}>{cell(c.da, c.out)}</td>)}</tr>
              <tr><th scope="row">B</th>{cols.map((c, i) => <td key={i}>{cell(c.db, c.out)}</td>)}</tr>
              <tr className="result"><th scope="row">A + B</th>{cols.map((c, i) => <td key={i} className={c.ok ? '' : 'is-bad'}>{c.out ?? 'clash'}</td>)}</tr>
            </tbody>
          </table>
        </div>
        <p className={bad ? 'verdict is-bad' : 'verdict'} role="status">
          {bad
            ? `Error: ${bad.da} and ${bad.db} differ and neither is 1, so these shapes cannot be combined.`
            : `Result shape: (${cols.map((c) => c.out).join(', ')}${n === 1 ? ',' : ''})`}
        </p>
      </>
    )
  }

  return (
    <Demo title="Broadcasting checker" hint="Type two shapes. They are lined up from the right, one dimension at a time.">
      <div className="controls">
        <label className="field" htmlFor={`${id}a`}>Shape A<input id={`${id}a`} value={a} onChange={(e) => setA(e.target.value)} spellCheck={false} /></label>
        <label className="field" htmlFor={`${id}b`}>Shape B<input id={`${id}b`} value={b} onChange={(e) => setB(e.target.value)} spellCheck={false} /></label>
      </div>
      {body}
      <div className="controls">
        {presets.map(([p, q]) => <button key={p + q} className="button button--small" onClick={() => { setA(p); setB(q) }}>({p}) + ({q})</button>)}
      </div>
    </Demo>
  )
}
