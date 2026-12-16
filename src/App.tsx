import { Navigate, Route, Routes } from 'react-router-dom';
import PublicLayout from './layouts/PublicLayout';
import AdminLayout from './layouts/AdminLayout';
import PrivateRoute from './routes/PrivateRoute';
import MenuPage from './pages/MenuPage';
import LoginPage from './pages/LoginPage';
import PlatosAdminPage from './pages/admin/PlatosAdminPage';
import NotFoundPage from './pages/NotFoundPage';
import PlatoFormPage from './pages/admin/PlatoFormPage';

function App() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<MenuPage />} />
        <Route path="/login" element={<LoginPage />} />
      </Route>

      <Route element={<PrivateRoute />}>
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Navigate to="platos" replace />} />
          <Route path="platos" element={<PlatosAdminPage />} />
          <Route path="platos/nuevo" element={<PlatoFormPage />} />
          <Route path="platos/:id/editar" element={<PlatoFormPage />} />
        </Route>
      </Route>

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export default App;