import { Fragment, type ReactNode } from 'react'

function Figure({ caption, children }: { caption: string; children: ReactNode }) {
  return <figure className="diagram">{children}<figcaption>{caption}</figcaption></figure>
}

interface Step { name: string; shape?: string; note?: string; tone?: 'fwd' | 'back' | 'quiet' }

/** Boxes joined by arrows. Runs left to right, and top to bottom on phones. */
export function Flow({ steps, caption }: { steps: Step[]; caption: string }) {
  return (
    <Figure caption={caption}>
      <ol className="flow">
        {steps.map((s, i) => (
          <li key={i} className={`flow__step tone-${s.tone ?? 'plain'}`}>
            <b>{s.name}</b>
            {s.shape && <code>{s.shape}</code>}
            {s.note && <span>{s.note}</span>}
          </li>
        ))}
      </ol>
    </Figure>
  )
}

const Head = ({ id, tone }: { id: string; tone: string }) => (
  <marker id={id} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 10 5 0 10z" className={`fill-${tone}`} /></marker>
)

export function TrainingLoop() {
  const top = [['1. Predict', 'model(x)'], ['2. Score', 'loss_fn(pred, y)']]
  const low = [['5. Clear', 'zero_grad()'], ['4. Update', 'step()'], ['3. Trace back', 'backward()']]
  const box = (x: number, y: number, [t, c]: string[], tone: string) => (
    <g key={t} transform={`translate(${x} ${y})`}>
      <rect width="150" height="56" rx="6" className={`box box-${tone}`} />
      <text x="75" y="23" textAnchor="middle" className="strong">{t}</text>
      <text x="75" y="43" textAnchor="middle" className="mono">{c}</text>
    </g>
  )
  return (
    <Figure caption="The loop behind every model in this course. Blue computes the loss, red uses it to improve the weights.">
      <svg viewBox="0 0 560 220" role="img" aria-label="Cycle: predict, score, trace back, update, clear, then predict again">
        <defs><Head id="tl-f" tone="fwd" /><Head id="tl-b" tone="back" /></defs>
        {box(100, 20, top[0], 'fwd')}{box(310, 20, top[1], 'fwd')}
        {box(10, 140, low[0], 'back')}{box(205, 140, low[1], 'back')}{box(400, 140, low[2], 'back')}
        <path d="M252 48h54" className="arrow stroke-fwd" markerEnd="url(#tl-f)" />
        <path d="M462 48q30 40 18 88" className="arrow stroke-back" markerEnd="url(#tl-b)" />
        <path d="M398 168h-39" className="arrow stroke-back" markerEnd="url(#tl-b)" />
        <path d="M203 168h-39" className="arrow stroke-back" markerEnd="url(#tl-b)" />
        <path d="M75 138q-10-60 21-88" className="arrow stroke-fwd" markerEnd="url(#tl-f)" />
      </svg>
    </Figure>
  )
}

export function TensorRanks() {
  const grid = (x: number, y: number, r: number, c: number, s = 20) =>
    Array.from({ length: r * c }, (_, i) => <rect key={i} x={x + (i % c) * s} y={y + Math.floor(i / c) * s} width={s - 2} height={s - 2} rx="2" className="box box-fwd" />)
  const label = (x: number, a: string, b: string) => <><text x={x} y="122" textAnchor="middle" className="strong">{a}</text><text x={x} y="142" textAnchor="middle" className="mono">{b}</text></>
  return (
    <Figure caption="Each extra dimension stacks copies of the one before. The shape lists the sizes from outermost to innermost.">
      <svg viewBox="0 0 560 155" role="img" aria-label="A scalar, a vector of four, a three by four matrix, and a stack of two such matrices">
        {grid(50, 45, 1, 1)}{label(59, 'Scalar', '()')}
        {grid(140, 45, 1, 4)}{label(179, 'Vector', '(4,)')}
        {grid(280, 25, 3, 4)}{label(319, 'Matrix', '(3, 4)')}
        {grid(445, 12, 3, 4)}{grid(433, 28, 3, 4)}{label(478, '3-D tensor', '(2, 3, 4)')}
      </svg>
    </Figure>
  )
}

export function Network() {
  const layers = [[60, 3, 'Input', '3 features'], [230, 4, 'Hidden', '4 units'], [400, 2, 'Output', '2 scores']] as const
  const at = (n: number, i: number) => 105 + (i - (n - 1) / 2) * 44
  return (
    <Figure caption="A small fully connected network. Every line is one weight: 3 × 4 plus 4 × 2, and each hidden and output unit adds a bias, for 26 parameters.">
      <svg viewBox="0 0 460 240" role="img" aria-label="Three inputs connected to four hidden units connected to two outputs">
        {layers.slice(0, -1).map(([x, n], l) => { const [x2, n2] = layers[l + 1]; return Array.from({ length: n * n2 }, (_, i) => <line key={`${l}-${i}`} x1={x} y1={at(n, i % n)} x2={x2} y2={at(n2, Math.floor(i / n))} className="edge" />) })}
        {layers.map(([x, n, a, b]) => (
          <Fragment key={a}>
            {Array.from({ length: n }, (_, i) => <circle key={i} cx={x} cy={at(n, i)} r="14" className="box box-fwd" />)}
            <text x={x} y="212" textAnchor="middle" className="strong">{a}</text>
            <text x={x} y="230" textAnchor="middle">{b}</text>
          </Fragment>
        ))}
      </svg>
    </Figure>
  )
}

export function LossCurves() {
  return (
    <Figure caption="A sketch of a typical run. The best checkpoint is at the lowest point of the validation curve, not at the end.">
      <svg viewBox="0 0 500 230" role="img" aria-label="Training loss keeps falling while validation loss falls and then rises">
        <path d="M50 20v160h420" className="axis" />
        <path d="M50 35C110 120 180 150 460 168" className="line stroke-fwd" />
        <path d="M50 42C110 115 170 135 240 133S380 110 460 78" className="line stroke-back" />
        <path d="M228 20v160" className="marker" />
        <text x="236" y="34" className="strong">stop here</text>
        <text x="455" y="158" textAnchor="end">training loss</text>
        <text x="455" y="68" textAnchor="end">validation loss</text>
        <text x="260" y="208" textAnchor="middle">epochs</text>
        <text x="22" y="100" textAnchor="middle" transform="rotate(-90 22 100)">loss</text>
      </svg>
    </Figure>
  )
}

export function Recurrent() {
  const words = ['the', 'film', 'was', 'great']
  return (
    <Figure caption="The same LSTM cell is reused at every step. Only its memory (h, c) moves along.">
      <svg viewBox="0 0 560 200" role="img" aria-label="One LSTM cell applied to four words in turn, passing its state to the right">
        <defs><Head id="rn-f" tone="fwd" /></defs>
        {words.map((w, i) => {
          const x = 40 + i * 125
          return (
            <g key={w}>
              <rect x={x} y="60" width="80" height="50" rx="6" className="box box-fwd" />
              <text x={x + 40} y="90" textAnchor="middle" className="strong">LSTM</text>
              <path d={`M${x + 40} 148v-34`} className="arrow stroke-fwd" markerEnd="url(#rn-f)" />
              <text x={x + 40} y="168" textAnchor="middle" className="mono">{w}</text>
              <path d={`M${x + 82} 85h39`} className="arrow stroke-fwd" markerEnd="url(#rn-f)" />
              {i < 3 && <text x={x + 102} y="74" textAnchor="middle">h, c</text>}
            </g>
          )
        })}
        <text x="522" y="80" className="strong">final</text>
        <text x="522" y="98" className="strong">state</text>
      </svg>
    </Figure>
  )
}

export function TransformerBlock() {
  const box = (y: number, t: string, tone = 'plain') => <><rect x="130" y={y} width="180" height="36" rx="6" className={`box box-${tone}`} /><text x="220" y={y + 23} textAnchor="middle" className="strong">{t}</text></>
  return (
    <Figure caption="A pre-norm transformer block. The side paths are residual connections: each sub-layer adds a correction to its input. The shape never changes.">
      <svg viewBox="0 0 440 350" className="tall" role="img" aria-label="Input goes through layer norm and attention, is added back, then layer norm and feed-forward, and is added back again">
        <defs><Head id="tb-f" tone="fwd" /></defs>
        <text x="220" y="18" textAnchor="middle" className="mono">(batch, time, dim)</text>
        {[[24, 24], [86, 12], [136, 11], [176, 24], [238, 12], [288, 11], [328, 18]].map(([y, h]) => <path key={y} d={`M220 ${y}v${h}`} className="arrow stroke-fwd" markerEnd="url(#tb-f)" />)}
        {box(50, 'LayerNorm')}{box(100, 'Self-attention', 'fwd')}{box(202, 'LayerNorm')}{box(252, 'Feed-forward', 'fwd')}
        {[162, 314].map((y) => <g key={y}><circle cx="220" cy={y} r="13" className="box" /><text x="220" y={y + 5} textAnchor="middle" className="strong">+</text></g>)}
        <path d="M220 34H350V162H237" className="arrow stroke-fwd" markerEnd="url(#tb-f)" />
        <path d="M220 188H350V314H237" className="arrow stroke-fwd" markerEnd="url(#tb-f)" />
        <text x="360" y="102">residual</text><text x="360" y="255">residual</text>
      </svg>
    </Figure>
  )
}
