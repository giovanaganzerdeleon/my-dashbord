import { useState } from 'react';
import { Link } from 'react-router-dom';

const inputClass =
  'mt-1 w-full rounded-lg border bg-background px-3 py-2 focus:border-primary focus:outline-none';

function ItemForm({ onSave, initialValues, submitLabel = 'Salvar' }) {
  const [title, setTitle] = useState(initialValues?.title ?? '');

  const [conquistas, setConquistas] = useState(
    initialValues ? String(initialValues.conquistas) : '',
  );

  const [isCompleted, setIsCompleted] = useState(
    initialValues?.isCompleted ?? false,
  );

  const [isPlatinado, setIsPlatinado] = useState(
    initialValues?.isPlatinado ?? false,
  );
  const [platform, setPlatform] = useState(initialValues?.platform ?? '');

  const [errors, setErrors] = useState({});

  function validate() {
    const newErrors = {};

    if (title.trim() === '') {
      newErrors.title = 'Informe o nome do jogo.';
    } else if (title.trim().length < 2) {
      newErrors.title = 'O nome precisa de pelo menos 2 letras.';
    }

    if (conquistas === '') {
      newErrors.conquistas = 'Informe a quantidade de conquistas.';
    } else if (
      !Number.isInteger(Number(conquistas)) ||
      Number(conquistas) < 0
    ) {
      newErrors.conquistas = 'Informe uma quantidade válida.';
    }

    if (isPlatinado && !isCompleted) {
      newErrors.isPlatinado = 'Um jogo platinado precisa estar concluído.';
    }

    if (platform.trim() === '') {
      newErrors.platform = 'informe a plataforma que foi jogado';
    } else if (platform.trim().length < 2) {
      newErrors.title = 'A plataforma precisa de pelo menos 2 letras.';
    }

    return newErrors;
  }

  // Restante das funções e JSX...

  function handleSubmit(event) {
    event.preventDefault();

    const newErrors = validate();
    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) return;

    onSave({
      title: title.trim(),
      conquistas: Number(conquistas),
      isCompleted,
      isPlatinado,
      platform: platform.trim(),
    });
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-4 md:max-w-xl">
      <div>
        <label htmlFor="game-title" className="font-bold">
          Nome do jogo
        </label>
        <input
          id="game-title"
          type="text"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          aria-invalid={Boolean(errors.title)}
          className={`${inputClass} ${errors.title ? 'border-danger' : 'border-border'}`}
        />
        {errors.title && (
          <p className="mt-1 text-sm text-danger">{errors.title}</p>
        )}
      </div>

      <div>
        <label htmlFor="game-conquistas" className="font-bold">
          Conquistas
        </label>
        <input
          id="game-conquistas"
          type="number"
          min="0"
          step="1"
          value={conquistas}
          onChange={(event) => setConquistas(event.target.value)}
          aria-invalid={Boolean(errors.conquistas)}
          className={`${inputClass} ${errors.conquistas ? 'border-danger' : 'border-border'}`}
        />
        {errors.conquistas && (
          <p className="mt-1 text-sm text-danger">{errors.conquistas}</p>
        )}
      </div>

      <div className="flex items-center gap-2">
        <input
          id="game-completed"
          type="checkbox"
          checked={isCompleted}
          onChange={(event) => {
            setIsCompleted(event.target.checked);
            if (!event.target.checked) setIsPlatinado(false);
          }}
          className="size-5 accent-primary"
        />
        <label htmlFor="game-completed">Já zerei este jogo</label>
      </div>

      <div className="flex items-center gap-2">
        <input
          id="game-platinado"
          type="checkbox"
          checked={isPlatinado}
          disabled={!isCompleted}
          onChange={(event) => setIsPlatinado(event.target.checked)}
          className="size-5 accent-primary"
        />
        <label htmlFor="game-platinado">Já platinei este jogo</label>
      </div>
      <div>
        <label htmlFor="game-platform" className="font-bold">
          Plataforma
        </label>
        <input
          id="game-platform"
          type="text"
          value={platform}
          onChange={(event) => setPlatform(event.target.value)}
          aria-invalid={Boolean(errors.platform)}
          aria-describedby={errors.platform ? 'game-platform-error' : undefined}
          className={`${inputClass} ${errors.platform ? 'border-danger' : 'border-border'}`}
        />
        {errors.platform && (
          <p id="game-platform-error" className="mt-1 text-sm text-danger">
            {errors.platform}
          </p>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          className="rounded-lg bg-primary px-4 py-2 font-bold text-background hover:opacity-90"
        >
          {submitLabel}
        </button>

        <Link to="/lista" className="text-muted hover:text-primary">
          Cancelar
        </Link>
      </div>
    </form>
  );
}

export default ItemForm;
