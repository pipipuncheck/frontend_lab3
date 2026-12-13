import { useEffect } from 'react'

const STORE_NAME = 'Полка'

export function usePageTitle(title: string): void {
  useEffect(() => {
    document.title = `${title} — ${STORE_NAME}`
  }, [title])
}
