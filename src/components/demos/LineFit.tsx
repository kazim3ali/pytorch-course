import { useEffect, useState } from 'react'
import { Demo, fmt, Plot, Slider, type Point } from './kit'

const data: Point[] = [
  [-1, -1.15], [-0.8, -0.35], [-0.6, -0.4], [-0.4, 0.45], [-0.2, 0.35], [0, 1.2],
  [0.2, 1.25], [0.4, 1.95], [0.6, 2.05], [0.8, 2.8], [1, 2.85],
]
const loss = (w: number, b: number) => data.reduce((s, [x, y]) => s + (w * x + b - y) ** 2, 0) / data.length
const start = { w: -1, b: 0, history: [[0, loss(-1, 0)]] as Point[] }

function step(s: typeof start, lr: number) {
  let gw = 0
  let gb = 0
  for (const [x, y] of data) {
    const e = s.w * x + s.b - y
    gw += (2 * e * x) / data.length
    gb += (2 * e) / data.length
  }
  const w = s.w - lr * gw
  const b = s.b - lr * gb
  return { w, b, history: [...s.history, [s.history.length, loss(w, b)] as const] }
}

export default function LineFit() {
  const [s, setS] = useState(start)
  const [lr, setLr] = useState(0.1)
  const [running, setRunning] = useState(false)
  const n = s.history.length - 1
  const now = s.history[n][1]
  const diverged = now > 1e4
  const finished = diverged || n >= 100

  useEffect(() => {
    if (!running) return
    if (finished) return setRunning(false)
    const t = setTimeout(() => setS(step(s, lr)), 90)
    return () => clearTimeout(t)
  }, [running, s, lr, finished])

  const reset = () => { setRunning(false); setS(start) }

  return (
    <Demo title="Fit a line" hint="Each step moves the line to shrink the red gaps. Then raise the learning rate past 1 and see what breaks.">
      <Plot
        x={[-1.2, 1.2]} y={[-3, 5]} xLabel="input x" yLabel="y"
        series={[{ name: 'prediction', tone: 'fwd', points: [[-1.2, -1.2 * s.w + s.b], [0, s.b], [1.2, 1.2 * s.w + s.b]] }]}
        errors={data.map(([x, y]) => [x, y, s.w * x + s.b])}
        dots={[{ name: 'data', tone: 'ink', points: data }]}
        label={`Scatter of 11 points with a fitted line, slope ${fmt(s.w)}, intercept ${fmt(s.b)}`}
      />
      <dl className="readout">
        <div><dt>step</dt><dd>{n}</dd></div>
        <div><dt>weight</dt><dd>{fmt(s.w)}</dd></div>
        <div><dt>bias</dt><dd>{fmt(s.b)}</dd></div>
        <div className="is-back"><dt>loss</dt><dd>{fmt(now)}</dd></div>
      </dl>
      <div className="controls">
        <button className="button button--main" disabled={finished} onClick={() => setRunning(!running)}>{running ? 'Pause' : 'Train'}</button>
        <button className="button" disabled={running || finished} onClick={() => setS(step(s, lr))}>One step</button>
        <button className="button" disabled={n === 0} onClick={reset}>Reset</button>
        <Slider label="Learning rate" min={0.01} max={1.2} step={0.01} value={lr} onChange={setLr} format={(v) => v.toFixed(2)} />
      </div>
      <p className="verdict" role="status">
        {diverged ? 'Diverged. Each step overshot by more than the last. Lower the learning rate and reset.'
          : n >= 100 ? `Finished 100 steps with loss ${fmt(now)}.` : n === 0 ? 'Press Train to start.' : ''}
      </p>
    </Demo>
  )
}
