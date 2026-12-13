import { useForm } from 'react-hook-form';
import { joiResolver } from '@hookform/resolvers/joi';
import { Navigate, useNavigate } from 'react-router-dom';
import { iniciarSesion } from '../store/authSlice';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import type { Credenciales } from '../types/auth';
import { loginSchema } from '../validations/login.schema';

function LoginPage() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { token, cargando, error } = useAppSelector((state) => state.auth);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Credenciales>({ resolver: joiResolver(loginSchema) });

  if (token) {
    return <Navigate to="/admin/platos" replace />;
  }

  const onSubmit = async (datos: Credenciales) => {
    const resultado = await dispatch(iniciarSesion(datos));
    if (iniciarSesion.fulfilled.match(resultado)) {
      navigate('/admin/platos', { replace: true });
    }
  };

  const claseInput =
    'mt-1 w-full rounded-md border border-stone-300 px-3 py-2 focus:border-amber-600 focus:outline-none';

  return (
    <section className="mx-auto max-w-sm">
      <h1 className="text-2xl font-bold">Ingresar</h1>
      <p className="mt-1 text-sm text-stone-600">Acceso para el administrador de la rotisería.</p>

      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="mt-6 flex flex-col gap-4 rounded-xl border border-amber-200 bg-white p-6 shadow-sm"
      >
        <div>
          <label htmlFor="email" className="block text-sm font-medium">
            Email
          </label>
          <input id="email" type="email" autoComplete="username" {...register('email')} className={claseInput} />
          {errors.email && <p className="mt-1 text-sm text-red-700">{errors.email.message}</p>}
        </div>

        <div>
          <label htmlFor="password" className="block text-sm font-medium">
            Contraseña
          </label>
          <input
            id="password"
            type="password"
            autoComplete="current-password"
            {...register('password')}
            className={claseInput}
          />
          {errors.password && <p className="mt-1 text-sm text-red-700">{errors.password.message}</p>}
        </div>

        {error && (
          <p role="alert" className="rounded-md bg-red-50 p-2 text-sm text-red-700">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={cargando}
          className="rounded-md bg-amber-700 py-2 font-medium text-white hover:bg-amber-800 disabled:opacity-60"
        >
          {cargando ? 'Ingresando…' : 'Ingresar'}
        </button>
      </form>
    </section>
  );
}

export default LoginPage;