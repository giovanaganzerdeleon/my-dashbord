import { useEffect, useState } from 'react';
import Painel from './Painel.jsx';

const API_URL = import.meta.env.VITE_API_URL;

function ApiPanel() {
  const [items, setItems] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    async function loadGames() {
      try {
        if (!API_URL) {
          throw new Error('VITE_API_URL não está configurada');
        }
        const response = await fetch(API_URL, { signal: controller.signal });
        const data = await response.json();
        setItems(data.slice(0, 5));
      } catch (err) {
        if (err.name === 'AbortError') return;
        setError(`Não foi possível carregar os jogos (${err.message}).`);
      } finally {
        if (!controller.signal.aborted) setIsLoading(false);
      }
    }

    loadGames();

    return () => controller.abort();
  }, []);

  return (
    <Painel
      id="api"
      title="Jogos grátis em alta"
      className="md:col-span-2 xl:col-start-2"
    >
      {isLoading && (
        <p role="status" className="text-muted">
          Carregando jogos...
        </p>
      )}
      {error && (
        <p role="alert" className="text-danger">
          {error}
        </p>
      )}
      {!isLoading && !error && items.length === 0 && (
        <p className="text-muted">Nenhum jogo encontrado.</p>
      )}
      {items.length > 0 && (
        <ul className="grid gap-3">
          {items.map((item) => (
            <li key={item.id} className="flex items-center gap-3">
              <img
                src={item.thumbnail}
                alt=""
                width="96"
                height="54"
                className="rounded-md"
              />
              <div>
                <a
                  href={item.game_url}
                  target="_blank"
                  rel="noreferrer"
                  className="font-bold hover:text-primary hover:underline"
                >
                  {item.title}
                </a>
                <p className="text-sm text-muted">
                  {item.genre} · {item.platform}
                </p>
              </div>
            </li>
          ))}
        </ul>
      )}
      <p className="mt-4 text-xs text-muted">Dados: FreeToGame.com</p>
    </Painel>
  );
}
console.log('URL da API:', API_URL);
export default ApiPanel;
