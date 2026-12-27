import { lazy, Suspense } from 'react'
import { Link } from 'react-router'
import { DemoHeading } from '@/components/demos/kit'
import LineFit from '@/components/demos/LineFit'
import { useTitle } from '@/lib/useTitle'

const demos = [
  ['linear-regression', 'Linear regression from scratch', LineFit],
  ['autograd', 'Autograd', lazy(() => import('@/components/demos/GradientGraph'))],
  ['shapes-and-broadcasting', 'Shapes and broadcasting', lazy(() => import('@/components/demos/Broadcasting'))],
  ['shapes-and-broadcasting', 'Shapes and broadcasting', lazy(() => import('@/components/demos/ReshapeTranspose'))],
  ['activations-and-losses', 'Activations and losses', lazy(() => import('@/components/demos/Activations'))],
  ['activations-and-losses', 'Activations and losses', lazy(() => import('@/components/demos/SoftmaxLoss'))],
  ['optimizers', 'Optimizers', lazy(() => import('@/components/demos/OptimizerRace'))],
  ['overfitting', 'Overfitting and regularisation', lazy(() => import('@/components/demos/OverfitCurve'))],
  ['convolutional-networks', 'Convolutional networks', lazy(() => import('@/components/demos/Convolution'))],
  ['attention-and-transformers', 'Attention and transformers', lazy(() => import('@/components/demos/AttentionMap'))],
] as const

export function DemosPage() {
  useTitle('Interactive demos')
  return (
    <div className="wrap page">
      <h1>Interactive demos</h1>
      <p className="lede">Every demo from the lessons in one place. They run real calculations in your browser, with nothing to install.</p>
      <Suspense fallback={<p role="status">Loading demos…</p>}>
        <DemoHeading value="h2"><div className="demo-grid">
          {demos.map(([slug, title, Component], i) => (
            <div key={i}>
              <Component />
              <p className="muted">From the lesson <Link to={`/lessons/${slug}`}>{title}</Link></p>
            </div>
          ))}
        </div></DemoHeading>
      </Suspense>
    </div>
  )
}
