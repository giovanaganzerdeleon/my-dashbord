import Panel from '../components/Painel.jsx';
import ItemForm from '../components/ItemForm';
import { useGames } from '../context/GamesContext.js';
import { useNavigate } from 'react-router-dom';

function NewItemPage() {
  const { addGame } = useGames();
  const navigate = useNavigate();
  function handleSave(values) {
    const newGame = { id: String(Date.now()), ...values };
    addGame(newGame);
    navigate('/list');
  }
  return (
    <Panel
      id="new-item"
      title="Novo jogo"
      className="md:col-span-2 xl:row-span-3"
    >
      <ItemForm onSave={handleSave} />
    </Panel>
  );
}

export default NewItemPage;
