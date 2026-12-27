// Fails the build when the curriculum, lesson files, quizzes, glossary or internal links disagree.
import { readdir, readFile } from 'node:fs/promises'
import { lessons, staticPages } from '../src/content/curriculum.ts'
import { glossary } from '../src/content/glossary.ts'
import { quizzes } from '../src/content/quizzes.ts'

const root = new URL('../src/content/', import.meta.url)
const problems = []
const slugs = new Set(lessons.map((l) => l.slug))
const files = (await readdir(new URL('lessons/', root))).filter((f) => f.endsWith('.mdx'))

if (slugs.size !== lessons.length) problems.push('Two lessons share a slug')
for (const s of slugs) {
  if (!files.includes(`${s}.mdx`)) problems.push(`No file for lesson "${s}"`)
  if (!quizzes[s]?.length) problems.push(`No quiz for lesson "${s}"`)
}
for (const f of files) if (!slugs.has(f.replace('.mdx', ''))) problems.push(`${f} is not listed in curriculum.ts`)
for (const [slug, list] of Object.entries(quizzes)) {
  if (!slugs.has(slug)) problems.push(`Quiz for unknown lesson "${slug}"`)
  list.forEach((q, i) => {
    if (!q.options[q.answer]) problems.push(`Quiz "${slug}" question ${i + 1} has no such answer`)
    if (new Set(q.options).size !== q.options.length) problems.push(`Quiz "${slug}" question ${i + 1} repeats an option`)
  })
}
for (const g of glossary) if (!slugs.has(g.lesson)) problems.push(`Glossary term "${g.term}" links to unknown lesson "${g.lesson}"`)

const routes = new Set(['/', ...staticPages.map((p) => `/${p.path}`), ...lessons.map((l) => `/lessons/${l.slug}`)])
for (const f of [...files.map((f) => `lessons/${f}`), 'cheat-sheet.mdx', 'about.mdx']) {
  const text = await readFile(new URL(f, root), 'utf8')
  for (const [, href] of text.matchAll(/\]\((\/[^)#]*)/g)) if (!routes.has(href)) problems.push(`${f} links to missing page ${href}`)
}

if (problems.length) {
  console.error(problems.map((p) => `- ${p}`).join('\n'))
  process.exit(1)
}
console.log(`Content OK: ${lessons.length} lessons, ${Object.values(quizzes).flat().length} quiz questions, ${glossary.length} glossary terms`)
