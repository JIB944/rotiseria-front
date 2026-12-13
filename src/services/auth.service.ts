import { api } from '../api/axios';
import type { Credenciales, RespuestaLogin } from '../types/auth';

export async function login(credenciales: Credenciales): Promise<RespuestaLogin> {
  const { data } = await api.post<RespuestaLogin>('/auth/login', credenciales);
  return data;
}