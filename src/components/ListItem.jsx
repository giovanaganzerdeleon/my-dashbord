import StatusBadge from './StatusBadge.jsx';

function ListItem({
  title,
  conquistas,
  isCompleted = false,
  isPlatinado = false,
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
          {conquistas} {isPlatinado
            ? 'platinado'
            : isCompleted
              ? 'completo'
              : 'conquistas até agora'}
        </p>
      </div>

      <StatusBadge
        label={
          isPlatinado
            ? 'platinado'
            : isCompleted
              ? 'Concluído'
              : 'Jogando'
        }
        isActive={!isCompleted}
      />
    </li>
  );
}

export default ListItem;
