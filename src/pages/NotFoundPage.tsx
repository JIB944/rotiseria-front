import { Link } from 'react-router-dom';

function NotFoundPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-amber-50 px-4 text-center">
      <h1 className="text-3xl font-bold text-amber-800">Página no encontrada</h1>
      <p className="text-stone-600">La dirección que buscás no existe.</p>
      <Link to="/" className="rounded-md bg-amber-700 px-4 py-2 font-medium text-white hover:bg-amber-800">
        Volver al menú
      </Link>
    </main>
  );
}

export default NotFoundPage;