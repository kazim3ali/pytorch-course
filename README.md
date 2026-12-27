# Forward Pass

A free, interactive course that teaches PyTorch from the first tensor to a working transformer. It runs entirely in the browser, with no backend, account or API key.

![The home page, with a live gradient descent demo](docs/screenshots/home.png)

## What is in it

- **18 lessons in 4 modules**: foundations, building and training, going deeper, and practice
- **10 interactive demos** that run real calculations: gradient descent, autograd, broadcasting, reshape and transpose, activations, softmax and loss, optimizers, overfitting, convolution and attention
- **69 quiz questions**, each with an explanation
- **Exercises with solutions** in every lesson
- **Progress tracking** in the browser, with best quiz scores
- **Cheat sheet and searchable glossary**
- Light and dark themes, a mobile layout and keyboard support

| Lesson | Demos | Phone |
| --- | --- | --- |
| ![A lesson page in the dark theme](docs/screenshots/lesson-dark.png) | ![The demos page](docs/screenshots/demos.png) | ![A lesson on a phone](docs/screenshots/mobile.png) |

## Run it on your computer

You need [Node.js](https://nodejs.org/) 22.18 or newer. The current LTS version is a good choice.

```bash
npm install
npm run dev
```

Open the address it prints, usually <http://localhost:5173>. The page updates as you edit.

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server |
| `npm run build` | Checks types and content, then builds the site into `dist/` |
| `npm run preview` | Serves the built site for a final look |
| `npm run typecheck` | Checks TypeScript only |
| `npm run check:content` | Checks that lessons, quizzes, glossary and links agree |

## Publish it

Push to the `main` branch and the included GitHub Actions workflow builds the site and publishes it to GitHub Pages. [DEPLOYMENT.md](DEPLOYMENT.md) explains every step for first-time users, and also covers Vercel, Netlify and custom domains.

## Technology

| Part | Choice |
| --- | --- |
| Interface | React 19 and TypeScript |
| Build | Vite 8 |
| Pages | React Router 8 |
| Lessons | MDX: Markdown with React components |
| Equations | KaTeX, rendered at build time |
| Code colouring | highlight.js, applied at build time |
| Charts and diagrams | Hand-written SVG and CSS |
| Storage | The browser's `localStorage` |

## Folder structure

```text
├── .github/workflows/deploy.yml   Builds and publishes to GitHub Pages
├── docs/screenshots/              Images for this README
├── public/                        Files copied as they are, such as the icon
├── scripts/
│   ├── check-content.mjs          Stops the build if lessons, quizzes or links disagree
│   └── prerender.mjs              Writes one HTML file per page, plus 404.html
├── src/
│   ├── components/
│   │   ├── demos/                 The interactive demos and their shared parts
│   │   ├── diagrams/              The diagrams used in lessons
│   │   ├── Layout.tsx             Header, navigation and footer
│   │   ├── Quiz.tsx               The quiz at the end of each lesson
│   │   └── mdx.tsx                Code blocks, notes and exercises for lessons
│   ├── content/
│   │   ├── lessons/               One .mdx file per lesson
│   │   ├── curriculum.ts          Order, titles and summaries
│   │   ├── quizzes.ts             Quiz questions
│   │   └── glossary.ts            Glossary terms
│   ├── lib/                       Progress storage and page titles
│   ├── pages/                     One component per page type
│   └── styles/global.css          All styling, with colours at the top
├── netlify.toml, vercel.json      Settings for the alternative hosts
└── vite.config.ts                 Build settings, including the base path
```

## Add or change a lesson

1. Edit a file in `src/content/lessons/`. It is Markdown, with `$...$` for equations.
2. For a new lesson, add an `.mdx` file and an entry with the same `slug` in `src/content/curriculum.ts`.
3. Add its questions to `src/content/quizzes.ts`.
4. Run `npm run build`. It tells you if something is missing.

A Python block marked `norun` needs a GPU, a download, another package or your own files, or is a fragment or deliberately wrong. Every other block runs in order within its lesson. They were tested with PyTorch 2.16.

## Credits and references

The lessons, demos, diagrams and quizzes were written for this project. The sources behind them, including the PyTorch documentation and the original papers, are listed on the site's **About and references** page (`src/content/about.mdx`).

- Typefaces: [Atkinson Hyperlegible Next and Mono](https://www.brailleinstitute.org/freefont/) by the Braille Institute, SIL Open Font License
- Equations: [KaTeX](https://katex.org/), MIT licence
- Code colouring: [highlight.js](https://highlightjs.org/), BSD 3-Clause licence

This is an independent project. It is not affiliated with or endorsed by the PyTorch Foundation. PyTorch is a trademark of The Linux Foundation.

## Licence

[MIT](LICENSE). You may use, change and share it, including for teaching.
