import { useState } from 'react'
import { GamesContext } from './GamesContext.js'
import { initialGames } from '../data/games.js'

function GamesProvider({ children }) {
  const [games, setGames] = useState(initialGames)

  function addGame(newGame) {
    setGames([...games, newGame])
  }

  const value = { games, addGame }

  return <GamesContext value={value}>{children}</GamesContext>
}

export default GamesProvider
