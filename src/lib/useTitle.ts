import { useEffect } from 'react'

export function useTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} | Forward Pass` : 'Forward Pass: learn PyTorch free'
  }, [title])
}
