import mdx from '@mdx-js/rollup'
import react from '@vitejs/plugin-react'
import rehypeHighlight from 'rehype-highlight'
import rehypeKatex from 'rehype-katex'
import rehypeSlug from 'rehype-slug'
import remarkGfm from 'remark-gfm'
import remarkMath from 'remark-math'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'

/**
 * GitHub project sites live at /<repo>/, everything else lives at /.
 * The deploy workflow sets BASE_PATH for us, so nothing here needs editing
 * when the repository is renamed or a custom domain is added.
 */
const base = `/${(process.env.BASE_PATH ?? '').replace(/^\/+|\/+$/g, '')}/`.replace('//', '/')

export default defineConfig({
  base,
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  plugins: [
    {
      enforce: 'pre',
      // Equations and syntax highlighting are rendered at build time,
      // so visitors never download KaTeX or a highlighter.
      ...mdx({
        remarkPlugins: [remarkGfm, remarkMath],
        rehypePlugins: [rehypeSlug, rehypeKatex, rehypeHighlight],
      }),
    },
    react({ include: /\.(mdx|tsx?)$/ }),
  ],
})
