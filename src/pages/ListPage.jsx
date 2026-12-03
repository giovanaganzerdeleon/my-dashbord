import { useState } from 'react';
import Panel from '../components/Painel.jsx';
import ListItem from '../components/ListItem.jsx';
import { useGames } from '../context/GamesContext.js';
import { Link } from 'react-router-dom';

const filterOptions = [
  { id: 'all', label: 'Todos' },
  { id: 'jogando', label: 'Jogando' },
  { id: 'concluido', label: 'concluido' },
  { id: 'platinado', label: 'platinado' },
];

function ListPage() {
  const { games, resetGames, deleteGame } = useGames();
  const [statusFilter, setStatusFilter] = useState('all');
  const [search, setSearch] = useState('');
  const searchTerm = search.trim().toLowerCase();
  const visibleGames = games.filter((game) => {
    const matchesSearch = game.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    if (statusFilter === 'jogando') {
      return !game.isCompleted && !game.isPlatinado && matchesSearch;
    }

    if (statusFilter === 'concluido') {
      return game.isCompleted && !game.isPlatinado && matchesSearch;
    }
    if (statusFilter === 'platinado') {
      return game.isCompleted && game.isPlatinado && matchesSearch;
    }

    return matchesSearch;
  });

  function handleDelete(game) {
    if (window.confirm(`Excluir "${game.title}"? Essa ação não tem volta.`)) {
      deleteGame(game.id);
    }
  }

  function handleReset() {
    if (window.confirm('Voltar para a lista inicial do arquivo de dados?')) {
      resetGames();
    }
  }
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
      {games.length === 0 && (
        <p className="text-muted">
          Sua lista está vazia.{' '}
          <Link to="/novo" className="font-bold text-primary hover:underline">
            Cadastrar o primeiro jogo
          </Link>
        </p>
      )}

      {games.length > 0 && visibleGames.length === 0 && (
        <p className="text-muted">
          {search.trim()
            ? `Nenhum jogo encontrado para "${search}".`
            : 'Nenhum jogo encontrado nessa categoria.'}
        </p>
      )}

      {visibleGames.length > 0 && (
        <ul>
          {visibleGames.map((game) => (
            <ListItem
              id={game.id}
              key={game.id}
              title={game.title}
              conquistas={game.conquistas}
              isCompleted={game.isCompleted}
              isPlatinado={game.isPlatinado}
              onDelete={() => handleDelete(game)}
            />
          ))}
        </ul>
      )}
      <button
        type="button"
        onClick={handleReset}
        className="mt-4 text-sm text-muted underline hover:text-primary"
      >
        Restaurar dados iniciais
      </button>
    </Panel>
  );
}

export default ListPage;
