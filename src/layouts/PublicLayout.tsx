import { Link, Outlet } from 'react-router-dom';
import { useAppSelector } from '../store/hooks';

function PublicLayout() {
  const token = useAppSelector((state) => state.auth.token);

  return (
    <div className="min-h-screen bg-amber-50 text-stone-800">
      <header className="border-b border-amber-200 bg-white">
        <nav className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
          <Link to="/" className="text-xl font-bold text-amber-800">
            La Rotise
          </Link>
          <Link
            to={token ? '/admin/platos' : '/login'}
            className="rounded-md bg-amber-700 px-3 py-1.5 text-sm font-medium text-white hover:bg-amber-800"
          >
            {token ? 'Ir al panel' : 'Ingresar'}
          </Link>
        </nav>
      </header>
      <main className="mx-auto max-w-5xl px-4 py-6">
        <Outlet />
      </main>
    </div>
  );
}

export default PublicLayout;