import { useRef, useState, type ComponentProps, type ReactNode } from 'react'
import { Link } from 'react-router'

function Pre({ children, ...rest }: ComponentProps<'pre'>) {
  const ref = useRef<HTMLPreElement>(null)
  const [label, setLabel] = useState('Copy')
  const className = (children as { props?: { className?: string } })?.props?.className ?? ''
  const isOutput = className.includes('language-text')

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(ref.current?.innerText ?? '')
      setLabel('Copied')
    } catch {
      setLabel('Press Ctrl+C')
      const range = document.createRange()
      range.selectNodeContents(ref.current!)
      getSelection()?.removeAllRanges()
      getSelection()?.addRange(range)
    }
    setTimeout(() => setLabel('Copy'), 1800)
  }

  return (
    <div className={isOutput ? 'code code--output' : 'code'}>
      <div className="code__bar">
        <span>{isOutput ? 'Output' : className.includes('bash') ? 'Terminal' : 'Python'}</span>
        {!isOutput && <button onClick={copy} aria-live="polite">{label}</button>}
      </div>
      <pre ref={ref} tabIndex={0} {...rest}>{children}</pre>
    </div>
  )
}

function Anchor({ href = '', children, ...rest }: ComponentProps<'a'>) {
  if (href.startsWith('/')) return <Link to={href}>{children}</Link>
  const external = href.startsWith('http')
  return <a href={href} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})} {...rest}>{children}</a>
}

const Table = (props: ComponentProps<'table'>) => (
  <div className="table-scroll" tabIndex={0} role="group" aria-label="Table"><table {...props} /></div>
)

export function Note({ title, children }: { title: string; children: ReactNode }) {
  return (
    <aside className="note">
      <p className="note__title">{title}</p>
      {children}
    </aside>
  )
}

export function Exercise({ children }: { children: ReactNode }) {
  return <section className="exercise" aria-label="Exercise">{children}</section>
}

export function Solution({ children }: { children: ReactNode }) {
  return (
    <details className="solution">
      <summary>Show a solution</summary>
      {children}
    </details>
  )
}

export const mdxComponents = { pre: Pre, a: Anchor, table: Table, Note, Exercise, Solution }
