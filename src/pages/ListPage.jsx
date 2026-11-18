import { useState } from 'react';
import Panel from '../components/Painel.jsx';
import ListItem from '../components/ListItem.jsx';
import { games } from '../data/games.js';

const filterOptions = [
  { id: 'all', label: 'Todos' },
  { id: 'jogando', label: 'Jogando' },
  { id: 'platinado', label: 'Completo' },
];

function ListPage() {
  const [statusFilter, setStatusFilter] = useState('all');
  const [search, setSearch] = useState('');
  const searchTerm = search.trim().toLowerCase();
  const visibleGames = games.filter((game) => {
    const matchesSearch = game.title.toLowerCase().includes(searchTerm);
    if (statusFilter === 'platinado') return game.isCompleted && matchesSearch;
    if (statusFilter === 'jogando') return !game.isCompleted && matchesSearch;
    return matchesSearch;
  });

  return (
    <Panel id="list" title="Meus jogos" className="xl:min-h-80">
      <label htmlFor="game-search" className="text-sm text-muted">
        Buscar pelo nome
      </label>
      <input
        id="game-search"
        type="search"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        placeholder="Ex.: hades"
        className="mt-1 mb-3 w-full rounded-lg border border-border bg-background
    px-3 py-2 focus:border-primary focus:outline-none"
      />
      <div className="mb-4 flex flex-wrap gap-2">
        {filterOptions.map((option) => (
          <button
            key={option.id}
            type="button"
            onClick={() => setStatusFilter(option.id)}
            aria-pressed={statusFilter === option.id}
            className={
              statusFilter === option.id
                ? 'rounded-full border border-primary bg-primary px-3 py-1 text-sm font-bold text-background'
                : 'rounded-full border border-border px-3 py-1 text-sm font-bold text-muted hover:border-primary'
            }
          >
            {option.label}
          </button>
        ))}
      </div>
      <ul>
        {visibleGames.map((game) => (
          <ListItem
            key={game.id}
            title={game.title}
            conquistas={game.conquistas}
            isCompleted={game.isCompleted}
          />
        ))}
      </ul>
    </Panel>
  );
}

export default ListPage;
