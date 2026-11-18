import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Menu from './components/Menu.jsx';
import SummaryCard from './components/SummaryCard.jsx';
import Panel from './components/Painel.jsx';
import InfoRow from './components/InfoRow.jsx';
import StatusBadge from './components/StatusBadge.jsx';
import DetailsToggle from './components/DetailsToggle.jsx';
import ListItem from './components/ListItem.jsx';
import { useState } from 'react';
import { games } from './data/games.js';

const filterOptions = [
  { id: 'all', label: 'Todos' },
  { id: 'jogando', label: 'Jogando' },
  { id: 'platinado', label: 'Completo' },
];

function App() {
  const totalConquistas = games.reduce(
    (total, game) => total + game.conquistas,
    0,
  );
  const completedCount = games.filter((game) => game.isCompleted).length;
  const [statusFilter, setStatusFilter] = useState('all');
  const [search, setSearch] = useState('');
  const searchTerm = search.trim().toLowerCase();

  const visibleGames = games.filter((game) => {
    const matchesSearch = game.title.toLowerCase().includes(searchTerm);
    if (statusFilter === 'platinado') return game.isCompleted && matchesSearch;
    if (statusFilter === 'jogando') return !game.isCompleted && matchesSearch;
    return matchesSearch;
  });

  const summaryCards = [
    { id: 'games', title: 'Jogos', value: games.length, icon: '🎮' },
    { id: 'hours', title: 'Conquistas', value: totalConquistas, icon: '🏅' },
    {
      id: 'completed',
      title: 'Platinados',
      value: completedCount,
      icon: '🏆',
      isHighlighted: true,
    },
    { id: 'playing', title: 'Jogando', value: games.length - completedCount },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Header />
      <main
        className="grid flex-1 grid-cols-1 content-start gap-4 p-4
          md:grid-cols-2 md:gap-6 md:p-6
          xl:grid-cols-[15rem_1fr_1fr] xl:p-8"
      >
        <Menu />
        <Panel id="summary" title="Resumo" className="md:col-span-2">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {summaryCards.map((card) => (
              <SummaryCard
                key={card.id}
                title={card.title}
                value={card.value}
                icon={card.icon}
                isHighlighted={card.isHighlighted}
              />
            ))}
          </div>
        </Panel>

        <Panel
          id="highlight"
          title="Mais jogado do Mês"
          className="md:col-span-2"
        >
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-heading text-xl font-bold">AION2</h3>
            <StatusBadge label="Multiplayer" isActive />
            <StatusBadge label="Novo:2026" isActive />
            <StatusBadge label="RPG Massivo" />
          </div>
          <p className="mt-1 text-muted">360 horas nas duas ultimas semanas</p>
          <div className="mt-4 grid gap-x-6 md:grid-cols-2">
            <InfoRow label="Plataforma" value="PC" />
            <InfoRow label="Gênero" value="RPG" />
            <InfoRow label="Ano de lançamento" value="2026" />
            <InfoRow label="Conquistas" value="-" />
            <DetailsToggle>
              <p>Horas Totais : 500 horas</p>
            </DetailsToggle>
          </div>
        </Panel>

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
        <Panel id="chart" title="Gráfico" className="xl:min-h-80">
          <p className="text-muted">Em construção.</p>
        </Panel>
      </main>
      <Footer />
    </div>
  );
}

export default App;
