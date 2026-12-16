import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import PlatoForm from '../../components/PlatoForm';
import {
  actualizarPlato,
  crearPlato,
  obtenerCategorias,
  obtenerPlatosAdmin,
} from '../../services/platos.service';
import type { Categoria, Plato, PlatoFormData } from '../../types/plato';
import { obtenerMensajeError } from '../../utils/errores';

function PlatoFormPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [categorias, setCategorias] = useState<Categoria[]>([]);
  const [valoresIniciales, setValoresIniciales] = useState<PlatoFormData | undefined>(undefined);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [errorGuardar, setErrorGuardar] = useState<string | null>(null);

  useEffect(() => {
    let activo = true;
    const pedirPlatos = id ? obtenerPlatosAdmin('todos') : Promise.resolve([] as Plato[]);

    Promise.all([obtenerCategorias(), pedirPlatos])
      .then(([categoriasApi, platosApi]) => {
        if (!activo) return;
        setCategorias(categoriasApi);

        if (id) {
          const plato = platosApi.find((p) => p._id === id);
          if (!plato) {
            setError('No encontramos ese plato. Puede que haya sido eliminado.');
            return;
          }
          setValoresIniciales({
            nombre: plato.nombre,
            descripcion: plato.descripcion,
            precio: plato.precio,
            categoria: plato.categoria?._id ?? '',
            imagenUrl: plato.imagenUrl,
            disponible: plato.disponible,
            destacado: plato.destacado,
            dias: plato.dias,
          });
        }
      })
      .catch((err) => {
        if (activo) setError(obtenerMensajeError(err, 'No se pudieron cargar los datos'));
      })
      .finally(() => {
        if (activo) setCargando(false);
      });

    return () => {
      activo = false;
    };
  }, [id]);

  const guardar = async (datos: PlatoFormData) => {
    setErrorGuardar(null);
    try {
      if (id) {
        await actualizarPlato(id, datos);
        navigate('/admin/platos', { state: { aviso: `"${datos.nombre}" se actualizó` } });
      } else {
        await crearPlato(datos);
        navigate('/admin/platos', { state: { aviso: `"${datos.nombre}" se creó` } });
      }
    } catch (err) {
      setErrorGuardar(obtenerMensajeError(err, 'No se pudo guardar el plato'));
    }
  };

  if (cargando) {
    return <p className="py-12 text-center text-stone-600">Cargando…</p>;
  }

  if (error) {
    return <p className="rounded-lg border border-red-200 bg-red-50 p-4 text-center text-red-700">{error}</p>;
  }

  return (
    <section className="mx-auto max-w-2xl">
      <h1 className="text-2xl font-bold">{id ? 'Editar plato' : 'Nuevo plato'}</h1>

      {errorGuardar && (
        <p role="alert" className="mt-4 rounded-md bg-red-50 p-3 text-sm text-red-700">
          {errorGuardar}
        </p>
      )}

      <div className="mt-4">
        <PlatoForm
          categorias={categorias}
          valoresIniciales={valoresIniciales}
          textoBoton={id ? 'Guardar cambios' : 'Crear plato'}
          onGuardar={guardar}
          onCancelar={() => navigate('/admin/platos')}
        />
      </div>
    </section>
  );
}

export default PlatoFormPage;