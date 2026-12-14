import { useEffect } from 'react'

const STORE_NAME = 'Корешок'

export function usePageTitle(title: string): void {
  useEffect(() => {
    document.title = `${title} — ${STORE_NAME}`
  }, [title])
}
