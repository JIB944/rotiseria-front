import type { Plato } from '../types/plato';
import { formatPrecio } from '../utils/formatPrecio';

interface PlatoCardProps {
  plato: Plato;
}

function PlatoCard({ plato }: PlatoCardProps) {
  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-amber-200 bg-white shadow-sm">
      {plato.imagenUrl ? (
        <img src={plato.imagenUrl} alt={plato.nombre} className="h-40 w-full object-cover" />
      ) : (
        <div className="flex h-40 items-center justify-center bg-amber-100 text-4xl" aria-hidden="true">
          🍽️
        </div>
      )}

      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex items-start justify-between gap-2">
          <h2 className="font-semibold">{plato.nombre}</h2>
          {plato.destacado && (
            <span className="shrink-0 rounded-full bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-800">
              Destacado
            </span>
          )}
        </div>

        <p className="text-sm text-stone-600">{plato.descripcion}</p>

        <div className="mt-auto flex items-center justify-between pt-2">
          <span className="text-lg font-bold text-amber-800">{formatPrecio(plato.precio)}</span>
          {!plato.disponible && <span className="text-sm font-medium text-red-700">Agotado</span>}
        </div>
      </div>
    </article>
  );
}

export default PlatoCard;