import { useState } from 'react'
import { Demo, fmt, range, Slider, type Point, type Tone } from './kit'

// A long narrow valley: f(x, y) = 0.5 (x² + 12 y²)
const A = 1
const B = 12
const f = ([x, y]: Point) => 0.5 * (A * x * x + B * y * y)
const start: Point = [-4, 1.5]

function run(kind: 'sgd' | 'momentum' | 'adam', lr: number, steps: number): Point[] {
  const p = [...start]
  const m = [0, 0]
  const v = [0, 0]
  const path: Point[] = [start]
  for (let t = 1; t <= steps; t++) {
    const g = [A * p[0], B * p[1]]
    for (const i of [0, 1]) {
      if (kind === 'sgd') p[i] -= lr * g[i]
      else if (kind === 'momentum') { m[i] = 0.9 * m[i] + g[i]; p[i] -= lr * m[i] }
      else {
        m[i] = 0.9 * m[i] + 0.1 * g[i]
        v[i] = 0.999 * v[i] + 0.001 * g[i] ** 2
        p[i] -= (lr * (m[i] / (1 - 0.9 ** t))) / (Math.sqrt(v[i] / (1 - 0.999 ** t)) + 1e-8)
      }
    }
    path.push([p[0], p[1]])
  }
  return path
}

const racers: { kind: 'sgd' | 'momentum' | 'adam'; name: string; tone: Tone }[] = [
  { kind: 'sgd', name: 'SGD', tone: 'fwd' },
  { kind: 'momentum', name: 'SGD + momentum', tone: 'back' },
  { kind: 'adam', name: 'Adam', tone: 'third' },
]
const clamp = (v: number) => Math.max(-9999, Math.min(9999, v))
const sx = (x: number) => clamp(230 + x * 46)
const sy = (y: number) => clamp(130 - y * 46)

export default function OptimizerRace() {
  const [lr, setLr] = useState(0.05)
  const [steps, setSteps] = useState(30)
  return (
    <Demo title="Optimizer race" hint="All three start at the same point in a narrow valley and share one learning rate. The minimum is the cross.">
      <svg viewBox="0 0 460 260" className="race" role="img" aria-label={`Paths of three optimizers after ${steps} steps`}>
        {[0.5, 2, 5, 9, 15, 23, 33].map((c) => <ellipse key={c} cx={sx(0)} cy={sy(0)} rx={Math.sqrt((2 * c) / A) * 46} ry={Math.sqrt((2 * c) / B) * 46} className="contour" />)}
        <path d={`M${sx(0) - 6} ${sy(0)}h12m-6-6v12`} className="cross" />
        {racers.map((r) => {
          const path = run(r.kind, lr, steps)
          const end = path[steps]
          return (
            <g key={r.kind}>
              <path d={path.map((p, i) => `${i ? 'L' : 'M'}${sx(p[0]).toFixed(1)} ${sy(p[1]).toFixed(1)}`).join('')} className={`line stroke-${r.tone}`} />
              {range(steps + 1).map((i) => <circle key={i} cx={sx(path[i][0])} cy={sy(path[i][1])} r="2" className={`fill-${r.tone}`} />)}
              <circle cx={sx(end[0])} cy={sy(end[1])} r="6" className={`dot fill-${r.tone}`} />
            </g>
          )
        })}
      </svg>
      <div className="controls">
        <Slider label="Learning rate" min={0.005} max={0.2} step={0.005} value={lr} onChange={setLr} format={(v) => v.toFixed(3)} />
        <Slider label="Steps" min={0} max={100} step={1} value={steps} onChange={setSteps} />
      </div>
      <dl className="readout">
        {racers.map((r) => {
          const end = f(run(r.kind, lr, steps)[steps])
          return <div key={r.kind}><dt><i className={`key bg-${r.tone}`} />{r.name}</dt><dd>{end > 1e4 ? 'diverged' : fmt(end)}</dd></div>
        })}
      </dl>
      <p className="muted">Numbers show the loss at the end of each path. Starting loss is {fmt(f(start))}.</p>
    </Demo>
  )
}
