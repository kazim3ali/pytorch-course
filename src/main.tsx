import '@fontsource-variable/atkinson-hyperlegible-next'
import '@fontsource-variable/atkinson-hyperlegible-mono'
import 'katex/dist/katex.min.css'
import './styles/global.css'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import { Layout } from './components/Layout'
import { CheatSheetPage, AboutPage } from './pages/Documents'
import { ErrorPage } from './pages/ErrorPage'
import { GlossaryPage } from './pages/Glossary'
import { HomePage } from './pages/Home'
import { DemosPage } from './pages/Demos'
import { LessonPage } from './pages/Lesson'
import { LessonsPage } from './pages/Lessons'
import { NotFoundPage } from './pages/NotFound'
import { ProgressPage } from './pages/Progress'

const router = createBrowserRouter(
  [
    {
      element: <Layout />,
      errorElement: <ErrorPage />,
      children: [
        { index: true, element: <HomePage /> },
        { path: 'lessons', element: <LessonsPage /> },
        { path: 'lessons/:slug', element: <LessonPage /> },
        { path: 'demos', element: <DemosPage /> },
        { path: 'cheat-sheet', element: <CheatSheetPage /> },
        { path: 'glossary', element: <GlossaryPage /> },
        { path: 'progress', element: <ProgressPage /> },
        { path: 'about', element: <AboutPage /> },
        { path: '*', element: <NotFoundPage /> },
      ],
    },
  ],
  { basename: import.meta.env.BASE_URL },
)

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
