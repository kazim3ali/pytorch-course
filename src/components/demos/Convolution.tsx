import { useState } from 'react'
import { Choice, Demo, fmt, range } from './kit'

const N = 8
const kernels = {
  vertical: { name: 'Vertical edges', k: [-1, 0, 1, -1, 0, 1, -1, 0, 1] },
  horizontal: { name: 'Horizontal edges', k: [-1, -1, -1, 0, 0, 0, 1, 1, 1] },
  blur: { name: 'Blur', k: Array(9).fill(1 / 9) as number[] },
  sharpen: { name: 'Sharpen', k: [0, -1, 0, -1, 5, -1, 0, -1, 0] },
}
const square = range(N * N).map((i) => { const r = Math.floor(i / N); const c = i % N; return r > 1 && r < 6 && c > 1 && c < 6 ? 1 : 0 })

export default function Convolution() {
  const [img, setImg] = useState<number[]>(square)
  const [kind, setKind] = useState<keyof typeof kernels>('vertical')
  const [padding, setPadding] = useState(0)
  const [stride, setStride] = useState(1)
  const [sel, setSel] = useState<[number, number]>([1, 1])
  const { k } = kernels[kind]
  const out = Math.floor((N + 2 * padding - 3) / stride) + 1
  const row = Math.min(sel[0], out - 1)
  const col = Math.min(sel[1], out - 1)
  const px = (r: number, c: number) => (r < 0 || c < 0 || r >= N || c >= N ? 0 : img[r * N + c])
  const terms = (r: number, c: number) => range(9).map((i) => px(r * stride - padding + Math.floor(i / 3), c * stride - padding + (i % 3)))
  const value = (r: number, c: number) => terms(r, c).reduce((s, v, i) => s + v * k[i], 0)
  const max = Math.max(1, ...range(out * out).map((i) => Math.abs(value(Math.floor(i / out), i % out))))
  const top = row * stride - padding
  const left = col * stride - padding
  const inWindow = (r: number, c: number) => r >= top && r < top + 3 && c >= left && c < left + 3
  const sum = terms(row, col).map((v, i) => [v, k[i]]).filter(([v, w]) => v && w).map(([v, w]) => `${v}×${fmt(w)}`)

  return (
    <Demo title="Slide a filter" hint="Click input pixels to draw. Point at or focus an output cell to see the nine inputs it came from.">
      <Choice label="Filter" value={kind} onChange={setKind} options={Object.entries(kernels).map(([id, v]) => [id as keyof typeof kernels, v.name] as const)} />
      <div className="controls">
        <Choice label="Padding" value={padding} onChange={setPadding} options={[[0, '0'], [1, '1']]} />
        <Choice label="Stride" value={stride} onChange={setStride} options={[[1, '1'], [2, '2']]} />
      </div>
      <div className="conv">
        <div>
          <p className="conv__label">Input {N} × {N}</p>
          <div className="pixels" style={{ gridTemplateColumns: `repeat(${N}, 1fr)` }}>
            {img.map((v, i) => {
              const r = Math.floor(i / N)
              const c = i % N
              return <button key={i} aria-pressed={v === 1} aria-label={`Pixel row ${r + 1}, column ${c + 1}`} className={`${v ? 'is-lit' : ''} ${inWindow(r, c) ? 'in-window' : ''}`} onClick={() => setImg(img.map((o, j) => (j === i ? 1 - o : o)))} />
            })}
          </div>
        </div>
        <div>
          <p className="conv__label">Filter 3 × 3</p>
          <div className="pixels pixels--kernel" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
            {k.map((w, i) => <span key={i}>{w === 1 / 9 ? '1/9' : w}</span>)}
          </div>
        </div>
        <div>
          <p className="conv__label">Output {out} × {out}</p>
          <div className="pixels" style={{ gridTemplateColumns: `repeat(${out}, 1fr)` }}>
            {range(out * out).map((i) => {
              const r = Math.floor(i / out)
              const c = i % out
              const v = value(r, c)
              return (
                <button key={i} aria-label={`Output row ${r + 1}, column ${c + 1}: ${fmt(v)}`} className={r === row && c === col ? 'in-window' : ''}
                  style={{ background: `color-mix(in srgb, var(${v < 0 ? '--back' : '--fwd'}) ${(Math.abs(v) / max) * 100}%, var(--mid))` }}
                  onPointerEnter={() => setSel([r, c])} onFocus={() => setSel([r, c])} onClick={() => setSel([r, c])} />
              )
            })}
          </div>
        </div>
      </div>
      <p className="legend"><span><i className="key bg-back" />negative</span><span><i className="key bg-mid" />zero</span><span><i className="key bg-fwd" />positive</span></p>
      <p className="verdict">Output ({row + 1}, {col + 1}) = {sum.length ? sum.join(' + ') : 'no lit pixels under the filter'} = <b>{fmt(value(row, col))}</b></p>
      <p className="muted">Output size = ⌊({N} + 2×{padding} − 3) / {stride}⌋ + 1 = {out}</p>
    </Demo>
  )
}
