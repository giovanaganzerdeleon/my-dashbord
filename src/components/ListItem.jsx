import StatusBadge from './StatusBadge.jsx';
import { Link } from 'react-router-dom';

function ListItem({
  id,
  title,
  conquistas,
  isCompleted = false,
  isPlatinado = false,
  onDelete,
}) {
  return (
    <li
      className="flex flex-wrap items-center justify-between gap-2
        border-b border-border py-3"
    >
      <div>
        <p className="font-bold">
          {isPlatinado && isCompleted && <span aria-hidden="true">🏆</span>}
          {title}
        </p>

        <p className="text-sm text-muted">
          {conquistas}{' '}
          {isPlatinado
            ? 'platinado'
            : isCompleted
              ? 'completo'
              : 'conquistas até agora'}
        </p>
      </div>

      <div className="flex items-center gap-1">
        <StatusBadge
          label={
            isPlatinado ? 'Platinado' : isCompleted ? 'Concluído' : 'Jogando'
          }
          isActive={!isCompleted}
        />

        {onDelete && (
          <>
            <Link
              to={`/editar/${id}`}
              aria-label={`Editar ${title}`}
              className="inline-flex min-h-11 items-center rounded-lg px-2 text-sm font-bold text-primary hover:underline"
            >
              Editar
            </Link>

            <button
              type="button"
              onClick={onDelete}
              aria-label={`Excluir ${title}`}
              className="inline-flex min-h-11 items-center rounded-lg px-2 text-sm font-bold text-danger hover:underline"
            >
              Excluir
            </button>
          </>
        )}
      </div>
    </li>
  );
}

export default ListItem;
