import { useContext } from 'react'
import { StoreContext, type StoreValue } from './store-context'

export function useStore(): StoreValue {
  const store = useContext(StoreContext)

  if (store === null) {
    throw new Error('useStore должен вызываться внутри StoreProvider')
  }

  return store
}
