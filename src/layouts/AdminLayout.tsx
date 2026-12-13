import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { cerrarSesion } from '../store/authSlice';
import { useAppDispatch, useAppSelector } from '../store/hooks';

function AdminLayout() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const usuario = useAppSelector((state) => state.auth.usuario);

  const handleCerrarSesion = async () => {
    await dispatch(cerrarSesion());
    navigate('/', { replace: true });
  };

  return (
    <div className="min-h-screen bg-stone-100 text-stone-800">
      <header className="bg-stone-800 text-white">
        <nav className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-4 py-3">
          <span className="font-bold">Panel · La Rotise</span>
          <div className="flex flex-wrap items-center gap-4 text-sm">
            <NavLink
              to="/admin/platos"
              className={({ isActive }) => (isActive ? 'font-semibold underline' : 'hover:underline')}
            >
              Platos
            </NavLink>
            <Link to="/" className="hover:underline">
              Ver menú
            </Link>
            {usuario && <span className="text-stone-300">{usuario.nombre}</span>}
            <button
              type="button"
              onClick={handleCerrarSesion}
              className="rounded-md bg-white/10 px-3 py-1.5 font-medium hover:bg-white/20"
            >
              Cerrar sesión
            </button>
          </div>
        </nav>
      </header>
      <main className="mx-auto max-w-5xl px-4 py-6">
        <Outlet />
      </main>
    </div>
  );
}

export default AdminLayout;