import { api } from '../api/axios';
import type { Categoria, EstadoFiltro, Plato, PlatoFormData  } from '../types/plato';

// ---------- Públicos ----------

export async function obtenerPlatos(): Promise<Plato[]> {
  const { data } = await api.get<Plato[]>('/platos');
  return data;
}

export async function obtenerCategorias(): Promise<Categoria[]> {
  const { data } = await api.get<Categoria[]>('/categorias');
  return data;
}

// ---------- Privados (el interceptor agrega el token) ----------

export async function obtenerPlatosAdmin(estado: EstadoFiltro = 'todos'): Promise<Plato[]> {
  const { data } = await api.get<Plato[]>('/platos/admin', { params: { estado } });
  return data;
}

export async function cambiarDisponible(id: string, disponible: boolean): Promise<Plato> {
  const { data } = await api.patch<Plato>(`/platos/${id}/disponible`, { disponible });
  return data;
}

export async function cambiarActivo(id: string, activo: boolean): Promise<Plato> {
  const { data } = await api.patch<Plato>(`/platos/${id}/activo`, { activo });
  return data;
}

export async function eliminarPlato(id: string): Promise<void> {
  await api.delete(`/platos/${id}`);
}
export async function crearPlato(datos: PlatoFormData): Promise<Plato> {
  const { data } = await api.post<Plato>('/platos', datos);
  return data;
}

export async function actualizarPlato(id: string, datos: PlatoFormData): Promise<Plato> {
  const { data } = await api.put<Plato>(`/platos/${id}`, datos);
  return data;
}