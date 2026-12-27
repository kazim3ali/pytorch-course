import { useSyncExternalStore } from 'react'

const KEY = 'forward-pass:progress'

export interface Progress {
  done: string[]
  /** Best quiz score per lesson, as a count of correct answers. */
  quiz: Record<string, number>
  last?: string
}

const empty: Progress = { done: [], quiz: {} }

function parse(raw: string | null): Progress {
  try {
    const p = JSON.parse(raw ?? '')
    return {
      done: Array.isArray(p.done) ? p.done.filter((s: unknown) => typeof s === 'string') : [],
      quiz: p.quiz && typeof p.quiz === 'object' ? p.quiz : {},
      last: typeof p.last === 'string' ? p.last : undefined,
    }
  } catch {
    return empty
  }
}

function read(): Progress {
  try {
    return parse(localStorage.getItem(KEY))
  } catch {
    return empty // storage blocked: progress lasts until the tab closes
  }
}

let state = read()
const listeners = new Set<() => void>()
const notify = () => listeners.forEach((l) => l())

function set(next: Progress) {
  state = next
  try {
    localStorage.setItem(KEY, JSON.stringify(next))
  } catch {
    /* storage blocked or full */
  }
  notify()
}

window.addEventListener('storage', (e) => {
  if (e.key === KEY || e.key === null) {
    state = read()
    notify()
  }
})

export const useProgress = () =>
  useSyncExternalStore((l) => {
    listeners.add(l)
    return () => listeners.delete(l)
  }, () => state)

export function toggleDone(slug: string) {
  const done = state.done.includes(slug) ? state.done.filter((s) => s !== slug) : [...state.done, slug]
  set({ ...state, done })
}

export function recordQuiz(slug: string, score: number) {
  set({ ...state, quiz: { ...state.quiz, [slug]: Math.max(score, state.quiz[slug] ?? 0) } })
}

export function visit(slug: string) {
  if (state.last !== slug) set({ ...state, last: slug })
}

export const resetProgress = () => set(empty)
