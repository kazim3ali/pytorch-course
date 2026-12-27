import { useMemo, useState } from 'react'
import { curve, Demo, fmt, Plot, range, Slider, type Point } from './kit'

const train: Point[] = [[-0.98, -0.42], [-0.77, -1.12], [-0.55, -0.78], [-0.34, -0.95], [-0.12, -0.1], [0.1, 0.05], [0.31, 0.88], [0.54, 0.78], [0.75, 1.16], [0.97, 0.5]]
const val: Point[] = [[-0.88, -0.95], [-0.66, -1.05], [-0.45, -1.0], [-0.23, -0.42], [0, 0.08], [0.2, 0.55], [0.43, 0.8], [0.64, 1.08], [0.86, 0.8]]

/** Chebyshev features keep the least-squares system well conditioned at high degree. */
function features(x: number, degree: number) {
  const t = [1, x]
  for (let i = 2; i <= degree; i++) t.push(2 * x * t[i - 1] - t[i - 2])
  return t.slice(0, degree + 1)
}

function fit(degree: number, decay: number) {
  const X = train.map(([x]) => features(x, degree))
  const n = degree + 1
  const M = range(n).map((i) => [
    ...range(n).map((j) => X.reduce((s, r) => s + r[i] * r[j], 0) + (i === j && i > 0 ? decay : 0)),
    X.reduce((s, r, k) => s + r[i] * train[k][1], 0),
  ])
  for (let c = 0; c < n; c++) {
    const pivot = range(n).slice(c).reduce((a, b) => (Math.abs(M[b][c]) > Math.abs(M[a][c]) ? b : a))
    ;[M[c], M[pivot]] = [M[pivot], M[c]]
    for (let r = 0; r < n; r++) {
      if (r === c) continue
      const k = M[r][c] / M[c][c]
      for (let j = c; j <= n; j++) M[r][j] -= k * M[c][j]
    }
  }
  const w = M.map((row, i) => row[n] / row[i])
  return (x: number) => features(x, degree).reduce((s, v, i) => s + v * w[i], 0)
}
const mse = (f: (x: number) => number, pts: Point[]) => pts.reduce((s, [x, y]) => s + (f(x) - y) ** 2, 0) / pts.length

export default function OverfitCurve() {
  const [degree, setDegree] = useState(3)
  const [log, setLog] = useState(-5)
  const decay = log === -5 ? 0 : 10 ** log
  const f = useMemo(() => fit(degree, decay), [degree, decay])
  const a = mse(f, train)
  const b = mse(f, val)
  return (
    <Demo title="Watch a model overfit" hint="Raise the degree to 9 and the curve hits every training point, but look at the validation error. Then add weight decay.">
      <Plot
        x={[-1.2, 1.2]} y={[-2, 2]} xLabel="input x" yLabel="y" label={`Degree ${degree} polynomial fitted to ten points`}
        series={[{ name: 'model', tone: 'fwd', points: curve(f, -1.05, 1.05, 200) }]}
        dots={[{ name: 'training data', tone: 'ink', points: train }, { name: 'validation data', tone: 'third', points: val }]}
      />
      <dl className="readout">
        <div><dt>training error</dt><dd>{fmt(a)}</dd></div>
        <div className={b > 2.5 * Math.max(a, 0.02) ? 'is-back' : ''}><dt>validation error</dt><dd>{fmt(b)}</dd></div>
      </dl>
      <div className="controls">
        <Slider label="Polynomial degree" min={1} max={9} step={1} value={degree} onChange={setDegree} />
        <Slider label="Weight decay" min={-5} max={1} step={0.5} value={log} onChange={setLog} format={() => (decay ? fmt(decay) : 'off')} />
      </div>
    </Demo>
  )
}
