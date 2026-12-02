import { useState } from 'react';
import { GamesContext } from './GamesContext.js';
import { initialGames } from '../data/games.js';
import { useEffect } from 'react';

const STORAGE_KEY = 'my-dashboard:games';

function loadGames() {
  const saved = localStorage.getItem(STORAGE_KEY);
  return saved ? JSON.parse(saved) : initialGames;
}

function GamesProvider({ children }) {
  const [games, setGames] = useState(loadGames);
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(games));
  }, [games]);

  function addGame(newGame) {
    setGames([...games, newGame]);
  }
  function resetGames() {
    setGames(initialGames);
  }

  const value = { games, addGame,resetGames };

  return <GamesContext value={value}>{children}</GamesContext>;
}

export default GamesProvider;
