import { Link } from 'react-router-dom';
import { useGames } from '../context/GamesContext.js';
import Painel from '../components/Painel';
import DetailsToggle from '../components/DetailsToggle';
import InfoRow from '../components/InfoRow';
import StatusBadge from '../components/StatusBadge';
import SummaryCard from '../components/SummaryCard';
import ListItem from '../components/ListItem';
import ApiPanel from '../components/ApiPanel.jsx';
import HoursChart from '../components/HoursChart.jsx'

function DashboardPages() {
  const { games } = useGames();
  //usado para calcular os cards
  const totalConquistas = games.reduce(
    (total, game) => total + game.conquistas,
    0,
  );
  const firstItems = games.slice(0, 3);
  const completedCount = games.filter((game) => game.isCompleted).length;
  const platinadoCount = games.filter((game) => game.isPlatinado).length;

  const summaryCards = [
    { id: 'games', title: 'Jogos', value: games.length, icon: '🎮' },
    { id: 'hours', title: 'Conquistas', value: totalConquistas, icon: '🏅' },
    {
      id: 'completed',
      title: 'Platinados',
      value: platinadoCount,
      icon: '🏆',
      isHighlighted: true,
    },
    { id: 'playing', title: 'Jogando', value: games.length - completedCount },
  ];

  return (
    <>
      <Painel id="summary" title="Resumo" className="md:col-span-2">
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
      </Painel>

      <Painel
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
      </Painel>

      <Painel id="list" title="Meus jogos" className="xl:min-h-80">
        {firstItems.map((game) => (
          <ListItem
            key={game.id}
            title={game.title}
            conquistas={game.conquistas}
            isCompleted={game.isCompleted}
            isPlatinado={game.isPlatinado}
          />
        ))}
        <Link
          to="/List"
          className="mt-4 inline-block font-bold text-primary hover:underline"
        >
          Ver todos os jogos {games.length} ... →
        </Link>
      </Painel>
      <Painel id="chart" title="Gráfico" className="xl:min-h-80">
         <HoursChart items={games} />
      </Painel>
      <ApiPanel />
    </>
  );
}

export default DashboardPages;
