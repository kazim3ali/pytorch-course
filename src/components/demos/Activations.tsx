import { useState } from 'react'
import { Choice, curve, Demo, Plot } from './kit'

const sig = (x: number) => 1 / (1 + Math.exp(-x))
const pdf = (x: number) => Math.exp((-x * x) / 2) / Math.sqrt(2 * Math.PI)
/** Normal CDF, Abramowitz and Stegun 26.2.17 (error below 1e-7). */
const cdf = (x: number): number => {
  if (x < 0) return 1 - cdf(-x)
  const t = 1 / (1 + 0.2316419 * x)
  return 1 - pdf(x) * t * (0.31938153 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429))))
}
const fns = {
  relu: { f: (x: number) => Math.max(0, x), d: (x: number) => (x > 0 ? 1 : 0), note: 'Cheap, and its slope is a steady 1 for positive inputs. Units stuck on the negative side get no gradient.' },
  sigmoid: { f: sig, d: (x: number) => sig(x) * (1 - sig(x)), note: 'Squashes to 0–1. Its slope never exceeds 0.25, so gradients shrink through many layers.' },
  tanh: { f: Math.tanh, d: (x: number) => 1 - Math.tanh(x) ** 2, note: 'Like sigmoid but centred on zero, with a slope of up to 1. It still flattens at both ends.' },
  gelu: { f: (x: number) => x * cdf(x), d: (x: number) => cdf(x) + x * pdf(x), note: 'A smooth relative of ReLU that lets small negative values through. Common in transformers.' },
}

export default function Activations() {
  const [k, setK] = useState<keyof typeof fns>('relu')
  const { f, d, note } = fns[k]
  return (
    <Demo title="Activation explorer" hint="Watch the red slope. Where it is flat at zero, nothing upstream can learn.">
      <Choice label="Function" value={k} onChange={setK} options={[['relu', 'ReLU'], ['sigmoid', 'Sigmoid'], ['tanh', 'Tanh'], ['gelu', 'GELU']]} />
      <Plot
        x={[-4, 4]} y={[-1, 3]} xLabel="input" yLabel="value" label={`${k} and its derivative`}
        series={[{ name: 'output', tone: 'fwd', points: curve(f, -4, 4, 160) }, { name: 'slope', tone: 'back', points: curve(d, -4, 4, 160), dashed: true }]}
      />
      <p className="verdict" role="status">{note}</p>
    </Demo>
  )
}
