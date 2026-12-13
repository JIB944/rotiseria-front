import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { login } from '../services/auth.service';
import type { Credenciales, RespuestaLogin, Usuario } from '../types/auth';
import { borrarSesion, guardarSesion, leerSesion } from '../utils/sesion';
import { obtenerMensajeError } from '../utils/errores';

interface AuthState {
  token: string | null;
  usuario: Usuario | null;
  cargando: boolean;
  error: string | null;
}

const sesionGuardada = leerSesion();

const initialState: AuthState = {
  token: sesionGuardada?.token ?? null,
  usuario: sesionGuardada?.usuario ?? null,
  cargando: false,
  error: null,
};

export const iniciarSesion = createAsyncThunk<RespuestaLogin, Credenciales, { rejectValue: string }>(
  'auth/iniciarSesion',
  async (credenciales, { rejectWithValue }) => {
    try {
      const respuesta = await login(credenciales);
      guardarSesion(respuesta);
      return respuesta;
    } catch (error) {
      return rejectWithValue(obtenerMensajeError(error, 'No se pudo iniciar sesión'));
    }
  },
);

export const cerrarSesion = createAsyncThunk('auth/cerrarSesion', async () => {
  borrarSesion();
});

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(iniciarSesion.pending, (state) => {
        state.cargando = true;
        state.error = null;
      })
      .addCase(iniciarSesion.fulfilled, (state, action) => {
        state.cargando = false;
        state.token = action.payload.token;
        state.usuario = action.payload.usuario;
      })
      .addCase(iniciarSesion.rejected, (state, action) => {
        state.cargando = false;
        state.error = action.payload ?? 'No se pudo iniciar sesión';
      })
      .addCase(cerrarSesion.fulfilled, (state) => {
        state.token = null;
        state.usuario = null;
        state.error = null;
      });
  },
});

export default authSlice.reducer;