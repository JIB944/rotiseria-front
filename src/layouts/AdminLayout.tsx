import { Link, NavLink, Outlet } from 'react-router-dom';

function AdminLayout() {
  return (
    <div className="min-h-screen bg-stone-100 text-stone-800">
      <header className="bg-stone-800 text-white">
        <nav className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3">
          <span className="font-bold">Panel · La Rotise</span>
          <div className="flex items-center gap-4 text-sm">
            <NavLink
              to="/admin/platos"
              className={({ isActive }) => (isActive ? 'font-semibold underline' : 'hover:underline')}
            >
              Platos
            </NavLink>
            <Link to="/" className="hover:underline">
              Ver menú
            </Link>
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