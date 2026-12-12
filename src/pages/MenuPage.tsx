import { useEffect, useState } from 'react';
import PlatoCard from '../components/PlatoCard';
import { obtenerCategorias, obtenerPlatos } from '../services/platos.service';
import type { Categoria, Plato } from '../types/plato';

function MenuPage() {
  const [platos, setPlatos] = useState<Plato[]>([]);
  const [categorias, setCategorias] = useState<Categoria[]>([]);
  const [categoriaId, setCategoriaId] = useState<string | null>(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let activo = true;

    Promise.all([obtenerPlatos(), obtenerCategorias()])
      .then(([platosApi, categoriasApi]) => {
        if (!activo) return;
        setPlatos(platosApi);
        setCategorias(categoriasApi);
      })
      .catch(() => {
        if (activo) setError('No pudimos cargar el menú. Probá de nuevo en unos minutos.');
      })
      .finally(() => {
        if (activo) setCargando(false);
      });

    return () => {
      activo = false;
    };
  }, []);

  const platosVisibles = categoriaId
    ? platos.filter((plato) => plato.categoria._id === categoriaId)
    : platos;

  if (cargando) {
    return <p className="py-12 text-center text-stone-600">Cargando menú…</p>;
  }

  if (error) {
    return (
      <p className="rounded-lg border border-red-200 bg-red-50 p-4 text-center text-red-700">{error}</p>
    );
  }

  const claseFiltro = (activoFiltro: boolean) =>
    `rounded-full px-3 py-1 text-sm font-medium ${
      activoFiltro
        ? 'bg-amber-700 text-white'
        : 'border border-amber-300 bg-white text-amber-800 hover:bg-amber-100'
    }`;

  return (
    <section>
      <h1 className="text-2xl font-bold">Menú</h1>

      <div className="mt-4 flex flex-wrap gap-2">
        <button type="button" onClick={() => setCategoriaId(null)} className={claseFiltro(categoriaId === null)}>
          Todos
        </button>
        {categorias.map((categoria) => (
          <button
            key={categoria._id}
            type="button"
            onClick={() => setCategoriaId(categoria._id)}
            className={claseFiltro(categoriaId === categoria._id)}
          >
            {categoria.nombre}
          </button>
        ))}
      </div>

      {platosVisibles.length === 0 ? (
        <p className="mt-8 text-center text-stone-600">No hay platos en esta categoría.</p>
      ) : (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {platosVisibles.map((plato) => (
            <PlatoCard key={plato._id} plato={plato} />
          ))}
        </div>
      )}
    </section>
  );
}

export default MenuPage;