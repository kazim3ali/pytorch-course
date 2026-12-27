import { useState } from 'react'
import { Link } from 'react-router'
import { glossary } from '@/content/glossary'
import { lessonBySlug } from '@/content/curriculum'
import { useTitle } from '@/lib/useTitle'

export function GlossaryPage() {
  useTitle('Glossary')
  const [query, setQuery] = useState('')
  const q = query.trim().toLowerCase()
  const shown = glossary.filter((g) => `${g.term} ${g.meaning}`.toLowerCase().includes(q))
  return (
    <div className="wrap page">
      <h1>Glossary</h1>
      <p className="lede">Short definitions, each with a link to the lesson that explains it properly.</p>
      <label className="field field--search">Find a term
        <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="logit, epoch, stride…" />
      </label>
      <p className="muted" role="status">{q ? `${shown.length} of ${glossary.length} terms` : `${glossary.length} terms`}</p>
      <dl className="glossary">
        {shown.map((g) => (
          <div key={g.term}>
            <dt>{g.term}</dt>
            <dd>{g.meaning} <Link to={`/lessons/${g.lesson}`}>{lessonBySlug.get(g.lesson)?.title}</Link></dd>
          </div>
        ))}
      </dl>
      {shown.length === 0 && <p>No term matches “{query}”.</p>}
    </div>
  )
}
