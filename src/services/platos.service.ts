import { api } from '../api/axios';
import type { Categoria, Plato } from '../types/plato';

export async function obtenerPlatos(): Promise<Plato[]> {
  const { data } = await api.get<Plato[]>('/platos');
  return data;
}

export async function obtenerCategorias(): Promise<Categoria[]> {
  const { data } = await api.get<Categoria[]>('/categorias');
  return data;
}