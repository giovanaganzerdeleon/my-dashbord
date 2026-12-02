import { useNavigate, useParams } from 'react-router-dom'
import Painel from '../components/Painel.jsx'
import ItemForm from '../components/ItemForm.jsx'
import NotFoundPage from './NotFoundPage.jsx'
import { useGames } from '../context/GamesContext.js'

function EditItemPage() {
  const { id } = useParams()
  const { games, updateGame } = useGames()
  const navigate = useNavigate()

  const game = games.find((item) => item.id === id)

  if (!game) {
    return <NotFoundPage />
  }

  function handleSave(values) {
    updateGame(game.id, values)
    navigate('/lista')
  }

  return (
    <Painel
      id="edit-item"
      title="Editar jogo"
      className="md:col-span-2 xl:row-span-3"
    >
      <ItemForm
        key={game.id}
        initialValues={game}
        submitLabel="Salvar alterações"
        onSave={handleSave}
      />
    </Painel>
  )
}

export default EditItemPage
