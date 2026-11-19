import { createContext, useContext } from 'react'

export const GamesContext = createContext(null)

export function useGames() {
  const context = useContext(GamesContext)
  if (!context) {
    throw new Error('useGames() precisa estar dentro do <GamesProvider>.')
  }
  return context
}
