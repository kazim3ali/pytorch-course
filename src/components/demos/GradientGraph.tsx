import { useState } from 'react'
import { Demo, fmt, Slider } from './kit'

const x = 2
const target = 1
const captions = [
  'Nothing computed yet. Step forward.',
  'Forward: multiply weight by input, u = w × x.',
  'Forward: add the bias, p = u + b.',
  'Forward: subtract the target, e = p − 1.',
  'Forward: square the error, L = e². The graph is complete.',
  'Backward: the slope of e² is 2e, so dL/de = 2e.',
  'Backward: subtracting a constant has slope 1, so the gradient passes through.',
  'Backward: addition hands the same gradient to both u and b.',
  'Backward: multiplication scales by the other input, so dL/dw = dL/du × x.',
]

export default function GradientGraph() {
  const [w, setW] = useState(1.5)
  const [b, setB] = useState(-0.5)
  const [stage, setStage] = useState(0)
  const u = w * x
  const p = u + b
  const e = p - target
  const g = 2 * e

  // id, label, x, y, value, stage the value appears, gradient, stage the gradient appears
  const nodes: [string, number, number, number, number, number | null, number][] = [
    ['w', 45, 40, w, 0, g * x, 8],
    ['x', 45, 150, x, 0, null, 0],
    ['u = w·x', 160, 95, u, 1, g, 7],
    ['b', 160, 205, b, 0, g, 7],
    ['p = u + b', 285, 95, p, 2, g, 6],
    ['e = p − 1', 410, 95, e, 3, g, 5],
    ['L = e²', 530, 95, e * e, 4, 1, 5],
  ]
  const edges = [[0, 2], [1, 2], [2, 4], [3, 4], [4, 5], [5, 6]]

  return (
    <Demo title="Step through a gradient" hint="Blue numbers flow forward. Red gradients flow back along the same edges.">
      <div className="scroll-x" tabIndex={0} role="region" aria-label="Computation graph">
        <svg viewBox="0 0 580 260" className="graph" role="img" aria-label={captions[stage]}>
          {edges.map(([a, c], i) => <line key={i} x1={nodes[a][1] + 40} y1={nodes[a][2]} x2={nodes[c][1] - 40} y2={nodes[c][2]} className="edge" />)}
          {nodes.map(([name, nx, ny, value, from, grad, back]) => (
            <g key={name} transform={`translate(${nx} ${ny})`}>
              <rect x="-42" y="-24" width="84" height="48" rx="6" className={stage >= from ? 'node is-on' : 'node'} />
              <text y="-5" textAnchor="middle">{name}</text>
              {stage >= from && <text y="14" textAnchor="middle" className="value">{fmt(value)}</text>}
              {grad !== null && stage >= back && <text y="42" textAnchor="middle" className="gradient">grad {fmt(grad)}</text>}
            </g>
          ))}
        </svg>
      </div>
      <p className="verdict" role="status">{captions[stage]}</p>
      <div className="controls">
        <button className="button button--main" disabled={stage === 8} onClick={() => setStage(stage + 1)}>{stage < 4 ? 'Step forward' : 'Step backward'}</button>
        <button className="button" disabled={stage === 8} onClick={() => setStage(8)}>Run all</button>
        <button className="button" disabled={stage === 0} onClick={() => setStage(0)}>Reset</button>
      </div>
      <div className="controls">
        <Slider label="w" min={-2} max={2} step={0.1} value={w} onChange={setW} format={(v) => v.toFixed(1)} />
        <Slider label="b" min={-2} max={2} step={0.1} value={b} onChange={setB} format={(v) => v.toFixed(1)} />
      </div>
    </Demo>
  )
}
