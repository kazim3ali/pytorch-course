import { useState } from 'react'
import { Choice, Demo, Slider, softmax } from './kit'

const names = ['cat', 'dog', 'bird']

export default function SoftmaxLoss() {
  const [z, setZ] = useState([2, 1, -1])
  const [truth, setTruth] = useState(0)
  const p = softmax(z)
  const loss = -Math.log(p[truth])
  return (
    <Demo title="From logits to loss" hint="Move the raw scores and see the probabilities and the cross-entropy loss respond.">
      <div className="controls">
        {names.map((n, i) => (
          <Slider key={n} label={`${n} logit`} min={-5} max={5} step={0.1} value={z[i]} onChange={(v) => setZ(z.map((o, j) => (j === i ? v : o)))} format={(v) => v.toFixed(1)} />
        ))}
      </div>
      <Choice label="True class" value={truth} onChange={setTruth} options={names.map((n, i) => [i, n] as const)} />
      <div className="bars">
        {names.map((n, i) => (
          <div key={n}>
            <span>{n}{i === truth && ' (true)'}</span>
            <span className="bar"><i style={{ width: `${p[i] * 100}%` }} /></span>
            <b>{(p[i] * 100).toFixed(1)}%</b>
          </div>
        ))}
      </div>
      <p className="verdict" role="status">
        Loss = −ln({p[truth].toFixed(3)}) = {loss.toFixed(3)}. {loss < 0.1 ? 'Confident and right.' : loss > 3 ? 'Confident and wrong, which costs the most.' : ''}
      </p>
    </Demo>
  )
}
