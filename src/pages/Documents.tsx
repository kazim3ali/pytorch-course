import { lazy } from 'react'
import { mdxComponents } from '@/components/mdx'
import { useTitle } from '@/lib/useTitle'

const CheatSheet = lazy(() => import('@/content/cheat-sheet.mdx'))
const About = lazy(() => import('@/content/about.mdx'))

export function CheatSheetPage() {
  useTitle('PyTorch cheat sheet')
  return <div className="wrap page prose"><CheatSheet components={mdxComponents} /></div>
}

export function AboutPage() {
  useTitle('About and references')
  return <div className="wrap page prose"><About components={mdxComponents} /></div>
}
