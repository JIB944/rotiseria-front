export interface Categoria {
  _id: string;
  nombre: string;
  orden?: number;
}

export type Dia = 'lun' | 'mar' | 'mie' | 'jue' | 'vie' | 'sab' | 'dom';

export interface Plato {
  _id: string;
  nombre: string;
  descripcion: string;
  precio: number;
  categoria: Categoria;
  imagenUrl: string;
  disponible: boolean;
  destacado: boolean;
  dias: Dia[];
  activo: boolean;
}

export type EstadoFiltro = 'todos' | 'activos' | 'inactivos';

export interface PlatoFormData {
  nombre: string;
  descripcion: string;
  precio: number;
  categoria: string;
  imagenUrl: string;
  disponible: boolean;
  destacado: boolean;
  dias: Dia[];
}