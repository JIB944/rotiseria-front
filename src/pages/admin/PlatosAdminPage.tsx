import { Link, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import ConfirmModal from '../../components/ConfirmModal';
import {
  cambiarActivo,
  cambiarDisponible,
  eliminarPlato,
  obtenerPlatosAdmin,
} from '../../services/platos.service';
import type { EstadoFiltro, Plato } from '../../types/plato';
import { formatPrecio } from '../../utils/formatPrecio';
import { obtenerMensajeError } from '../../utils/errores';

type Accion = { tipo: 'baja' | 'eliminar'; plato: Plato };

const filtros: { valor: EstadoFiltro; texto: string }[] = [
  { valor: 'todos', texto: 'Todos' },
  { valor: 'activos', texto: 'Activos' },
  { valor: 'inactivos', texto: 'Dados de baja' },
];

const boton = 'rounded-md px-2.5 py-1 text-xs font-medium';
const botonNeutro = `${boton} border border-stone-300 hover:bg-stone-100`;
const botonAviso = `${boton} border border-amber-300 text-amber-800 hover:bg-amber-50`;
const botonPeligro = `${boton} border border-red-300 text-red-700 hover:bg-red-50`;

function PlatosAdminPage() {
  const [platos, setPlatos] = useState<Plato[]>([]);
  const [estado, setEstado] = useState<EstadoFiltro>('todos');
  const [recarga, setRecarga] = useState(0);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const location = useLocation();
  const [aviso, setAviso] = useState<string | null>((location.state as { aviso?: string } | null)?.aviso ?? null,);
  const [accion, setAccion] = useState<Accion | null>(null);
  const [procesando, setProcesando] = useState(false);

  useEffect(() => {
    let activo = true;

    obtenerPlatosAdmin(estado)
      .then((datos) => {
        if (!activo) return;
        setPlatos(datos);
        setError(null);
      })
      .catch((err) => {
        if (activo) setError(obtenerMensajeError(err, 'No se pudieron cargar los platos'));
      })
      .finally(() => {
        if (activo) setCargando(false);
      });

    return () => {
      activo = false;
    };
  }, [estado, recarga]);

  const recargar = (mensaje: string) => {
    setAviso(mensaje);
    setRecarga((valor) => valor + 1);
  };

  const cambiarFiltro = (nuevo: EstadoFiltro) => {
    if (nuevo === estado) return;
    setCargando(true);
    setEstado(nuevo);
  };

  const alternarDisponible = async (plato: Plato) => {
    try {
      await cambiarDisponible(plato._id, !plato.disponible);
      recargar(
        plato.disponible
          ? `"${plato.nombre}" quedó marcado como agotado`
          : `"${plato.nombre}" está disponible otra vez`,
      );
    } catch (err) {
      setAviso(obtenerMensajeError(err));
    }
  };

  const restaurar = async (plato: Plato) => {
    try {
      await cambiarActivo(plato._id, true);
      recargar(`"${plato.nombre}" fue restaurado y vuelve a verse en el menú`);
    } catch (err) {
      setAviso(obtenerMensajeError(err));
    }
  };

  const confirmarAccion = async () => {
    if (!accion) return;
    setProcesando(true);

    try {
      if (accion.tipo === 'baja') {
        await cambiarActivo(accion.plato._id, false);
        recargar(`"${accion.plato.nombre}" fue dado de baja`);
      } else {
        await eliminarPlato(accion.plato._id);
        recargar(`"${accion.plato.nombre}" fue eliminado definitivamente`);
      }
    } catch (err) {
      setAviso(obtenerMensajeError(err));
    } finally {
      setProcesando(false);
      setAccion(null);
    }
  };

  const esEliminar = accion?.tipo === 'eliminar';

  return (
    <section>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold">Platos</h1>
        <Link
          to="/admin/platos/nuevo"
          className="rounded-md bg-amber-700 px-4 py-2 text-sm font-medium text-white hover:bg-amber-800"
        >
          Nuevo plato
        </Link>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {filtros.map((filtro) => (
          <button
            key={filtro.valor}
            type="button"
            onClick={() => cambiarFiltro(filtro.valor)}
            className={`rounded-full px-3 py-1 text-sm font-medium ${
              estado === filtro.valor
                ? 'bg-stone-800 text-white'
                : 'border border-stone-300 bg-white hover:bg-stone-100'
            }`}
          >
            {filtro.texto}
          </button>
        ))}
      </div>

      {aviso && (
        <p role="status" className="mt-4 rounded-md border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900">
          {aviso}
        </p>
      )}

      {cargando ? (
        <p className="py-12 text-center text-stone-600">Cargando platos…</p>
      ) : error ? (
        <p className="mt-4 rounded-lg border border-red-200 bg-red-50 p-4 text-center text-red-700">{error}</p>
      ) : platos.length === 0 ? (
        <p className="mt-8 text-center text-stone-600">No hay platos para mostrar.</p>
      ) : (
        <div className="mt-4 overflow-x-auto rounded-xl border border-stone-200 bg-white">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="bg-stone-50 text-stone-600">
              <tr>
                <th className="px-4 py-3 font-medium">Plato</th>
                <th className="px-4 py-3 font-medium">Categoría</th>
                <th className="px-4 py-3 font-medium">Precio</th>
                <th className="px-4 py-3 font-medium">Estado</th>
                <th className="px-4 py-3 text-right font-medium">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {platos.map((plato) => (
                <tr
                  key={plato._id}
                  className={`border-t border-stone-100 ${plato.activo ? '' : 'bg-stone-50 text-stone-400'}`}
                >
                  <td className="px-4 py-3 font-medium">{plato.nombre}</td>
                  <td className="px-4 py-3">{plato.categoria?.nombre ?? '—'}</td>
                  <td className="px-4 py-3">{formatPrecio(plato.precio)}</td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap gap-1">
                      <span
                        className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                          plato.activo ? 'bg-green-100 text-green-800' : 'bg-stone-200 text-stone-600'
                        }`}
                      >
                        {plato.activo ? 'Activo' : 'Dado de baja'}
                      </span>
                      {!plato.disponible && (
                        <span className="rounded-full bg-red-100 px-2 py-0.5 text-xs font-medium text-red-700">
                          Agotado
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap justify-end gap-2">
                      {plato.activo ? (
                        <>
                          <button type="button" onClick={() => alternarDisponible(plato)} className={botonNeutro}>
                            {plato.disponible ? 'Marcar agotado' : 'Marcar disponible'}
                          </button>
                          <button
                            type="button"
                            onClick={() => setAccion({ tipo: 'baja', plato })}
                            className={botonAviso}
                          >
                            Dar de baja
                          </button>
                        </>
                      ) : (
                        <button type="button" onClick={() => restaurar(plato)} className={botonNeutro}>
                          Restaurar
                        </button>
                      )}
                      <Link to={`/admin/platos/${plato._id}/editar`} className={botonNeutro}>
                        Editar
                      </Link>
                      <button
                        type="button"
                        onClick={() => setAccion({ tipo: 'eliminar', plato })}
                        className={botonPeligro}
                      >
                        Eliminar
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <ConfirmModal
        abierto={accion !== null}
        titulo={esEliminar ? 'Eliminar definitivamente' : 'Dar de baja'}
        mensaje={
          esEliminar
            ? `¿Eliminar "${accion?.plato.nombre}" para siempre? Esta acción no se puede deshacer.`
            : `¿Dar de baja "${accion?.plato.nombre}"? Va a dejar de verse en el menú, pero vas a poder restaurarlo.`
        }
        textoConfirmar={esEliminar ? 'Eliminar' : 'Dar de baja'}
        peligroso={esEliminar}
        procesando={procesando}
        onConfirmar={confirmarAccion}
        onCancelar={() => setAccion(null)}
      />
    </section>
  );
}

export default PlatosAdminPage;