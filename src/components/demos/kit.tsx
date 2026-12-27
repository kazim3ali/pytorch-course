import { createContext, useContext, useId, useState, type PointerEvent, type ReactNode } from 'react'

/** Demos sit under an h2 inside lessons, but directly under the page title elsewhere. */
export const DemoHeading = createContext<'h2' | 'h3'>('h3')

export function Demo({ title, hint, children }: { title: string; hint: string; children: ReactNode }) {
  const id = useId()
  const Heading = useContext(DemoHeading)
  return (
    <section className="demo" aria-labelledby={id}>
      <header>
        <Heading id={id} className="demo__title">{title}</Heading>
        <p>{hint}</p>
      </header>
      <div className="demo__body">{children}</div>
    </section>
  )
}

interface SliderProps {
  label: string
  value: number
  min: number
  max: number
  step: number
  onChange: (v: number) => void
  format?: (v: number) => string
}

export function Slider({ label, value, min, max, step, onChange, format = String }: SliderProps) {
  return (
    <label className="slider">
      <span>{label} <output>{format(value)}</output></span>
      <input type="range" aria-valuetext={format(value)} {...{ value, min, max, step }} onChange={(e) => onChange(+e.target.value)} />
    </label>
  )
}

export function Choice<T extends string | number>({ label, options, value, onChange }: {
  label: string
  options: readonly (readonly [T, string])[]
  value: T
  onChange: (v: T) => void
}) {
  const name = useId()
  return (
    <fieldset className="choice">
      <legend>{label}</legend>
      <div>
        {options.map(([v, text]) => (
          <label key={v}>
            <input type="radio" name={name} checked={v === value} onChange={() => onChange(v)} />
            <span>{text}</span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}

export type Tone = 'fwd' | 'back' | 'third' | 'ink'
export type Point = readonly [number, number]
export interface Series { name: string; tone: Tone; points: Point[]; dashed?: boolean }

const W = 460
const H = 270
const M = { l: 48, r: 14, t: 14, b: 42 }

export const fmt = (v: number) => {
  if (!Number.isFinite(v)) return '∞'
  const a = Math.abs(v)
  if (a !== 0 && (a >= 10000 || a < 0.001)) return v.toExponential(1)
  return String(+v.toFixed(a < 1 ? 3 : 2))
}

/** One-axis line/scatter plot with a crosshair readout. */
export function Plot({ x, y, xLabel, yLabel, series = [], dots = [], errors = [], label, marker }: {
  x: Point
  y: Point
  xLabel: string
  yLabel: string
  series?: Series[]
  dots?: { name: string; tone: Tone; points: Point[] }[]
  /** Vertical segments from a point to a prediction: [x, from, to]. */
  errors?: (readonly [number, number, number])[]
  label: string
  marker?: number
}) {
  const clip = useId()
  const [hover, setHover] = useState<number | null>(null)
  const sx = (v: number) => M.l + ((v - x[0]) / (x[1] - x[0])) * (W - M.l - M.r)
  // Keep far-off values near the frame so a diverging run still draws as a line leaving the plot.
  const sy = (v: number) => {
    const p = H - M.b - ((v - y[0]) / (y[1] - y[0])) * (H - M.t - M.b)
    return Number.isFinite(p) ? Math.max(-2000, Math.min(2000, p)) : -2000
  }
  const ticks = ([a, b]: Point) => [0, 0.25, 0.5, 0.75, 1].map((t) => a + t * (b - a))
  const path = (pts: Point[]) => pts.map((p, i) => `${i ? 'L' : 'M'}${sx(p[0]).toFixed(1)} ${sy(p[1]).toFixed(1)}`).join('')

  const move = (e: PointerEvent<SVGSVGElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    const v = x[0] + ((((e.clientX - r.left) / r.width) * W - M.l) / (W - M.l - M.r)) * (x[1] - x[0])
    setHover(v < x[0] || v > x[1] ? null : v)
  }
  const nearest = (pts: Point[]) =>
    hover === null || !pts.length ? null : pts.reduce((a, b) => (Math.abs(b[0] - hover) < Math.abs(a[0] - hover) ? b : a))
  const active = series.map((s) => [s, nearest(s.points)] as const).filter((h) => h[1])
  const legend = [...series, ...dots]

  return (
    <div className="plot">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label} onPointerMove={move} onPointerLeave={() => setHover(null)}>
        <clipPath id={clip}><rect x={M.l} y={M.t} width={W - M.l - M.r} height={H - M.t - M.b} /></clipPath>
        {ticks(y).map((t) => (
          <g key={t}>
            <line x1={M.l} x2={W - M.r} y1={sy(t)} y2={sy(t)} className="grid" />
            <text x={M.l - 8} y={sy(t) + 4} textAnchor="end">{fmt(t)}</text>
          </g>
        ))}
        {ticks(x).map((t) => <text key={t} x={sx(t)} y={H - M.b + 17} textAnchor="middle">{fmt(t)}</text>)}
        <text x={(M.l + W - M.r) / 2} y={H - 6} textAnchor="middle" className="axis-label">{xLabel}</text>
        <g clipPath={`url(#${clip})`}>
          {marker !== undefined && <line x1={sx(marker)} x2={sx(marker)} y1={M.t} y2={H - M.b} className="marker" />}
          {errors.map(([ex, a, b], i) => <line key={i} x1={sx(ex)} x2={sx(ex)} y1={sy(a)} y2={sy(b)} className="stroke-back thin" />)}
          {series.map((s) => <path key={s.name} d={path(s.points)} className={`line stroke-${s.tone}`} strokeDasharray={s.dashed ? '6 5' : undefined} />)}
          {dots.map((d) => d.points.map((p, i) => <circle key={d.name + i} cx={sx(p[0])} cy={sy(p[1])} r="5" className={`dot fill-${d.tone}`} />))}
          {hover !== null && active.length > 0 && (
            <>
              <line x1={sx(active[0][1]![0])} x2={sx(active[0][1]![0])} y1={M.t} y2={H - M.b} className="crosshair" />
              {active.map(([s, p]) => <circle key={s.name} cx={sx(p![0])} cy={sy(p![1])} r="4.5" className={`dot fill-${s.tone}`} />)}
            </>
          )}
        </g>
      </svg>
      <p className="legend">
        <span className="legend__axis">{yLabel}</span>
        {legend.map((s) => {
          const p = active.find(([a]) => a.name === s.name)?.[1]
          return (
            <span key={s.name}>
              <i className={`key bg-${s.tone}`} />
              {s.name}{p && <b> {fmt(p[1])}</b>}
            </span>
          )
        })}
        {active.length > 0 && <span>{xLabel} <b>{fmt(active[0][1]![0])}</b></span>}
      </p>
    </div>
  )
}

export const range = (n: number) => Array.from({ length: n }, (_, i) => i)
export const curve = (f: (x: number) => number, a: number, b: number, n = 120): Point[] =>
  range(n + 1).map((i) => { const x = a + ((b - a) * i) / n; return [x, f(x)] as const })
export function softmax(z: number[]) {
  const top = Math.max(...z)
  const e = z.map((v) => Math.exp(v - top))
  const sum = e.reduce((a, b) => a + b, 0)
  return e.map((v) => v / sum)
}
