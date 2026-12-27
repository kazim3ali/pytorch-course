// Gives every route its own HTML file, so a static host can answer direct
// visits to /lessons/tensors with a real page (status 200) and a proper title.
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { lessons, staticPages } from '../src/content/curriculum.ts'

const dist = join(dirname(fileURLToPath(import.meta.url)), '..', 'dist')
const shell = await readFile(join(dist, 'index.html'), 'utf8')
const site = process.env.SITE_URL?.replace(/\/+$/, '')

const escape = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

function page({ path, title, description }) {
  let html = shell
  if (title) {
    const full = escape(`${title} | Forward Pass`)
    html = html
      .replace(/<title>.*?<\/title>/, () => `<title>${full}</title>`)
      .replace(/(<meta property="og:title" content=")[^"]*/, (_, a) => a + full)
      .replace(/(<meta (?:name="description"|property="og:description") content=")[^"]*/g, (_, a) => a + escape(description))
  }
  if (site && path !== undefined) {
    const url = `${site}/${path ? `${path}/` : ''}`
    html = html.replace('</head>', () => `  <link rel="canonical" href="${url}" />\n    <meta property="og:url" content="${url}" />\n  </head>`)
  }
  return html
}

const pages = [
  { path: '' },
  ...staticPages,
  ...lessons.map((l) => ({ path: `lessons/${l.slug}`, title: l.title, description: l.summary })),
]

for (const p of pages) {
  const dir = join(dist, p.path)
  await mkdir(dir, { recursive: true })
  await writeFile(join(dir, 'index.html'), page(p))
}
await writeFile(join(dist, '404.html'), page({ title: 'Page not found', description: 'There is nothing at this address.' }))

if (site) {
  const urls = pages.map((p) => `  <url><loc>${site}/${p.path ? `${p.path}/` : ''}</loc></url>`).join('\n')
  await writeFile(join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`)
}
console.log(`Prerendered ${pages.length} pages and 404.html${site ? `, sitemap for ${site}` : ''}`)
