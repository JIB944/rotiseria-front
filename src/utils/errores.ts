import axios from 'axios';

export function obtenerMensajeError(error: unknown, porDefecto = 'Ocurrió un error inesperado'): string {
  if (axios.isAxiosError<{ error?: string }>(error)) {
    if (!error.response) {
      return 'No se pudo conectar con el servidor';
    }
    return error.response.data?.error ?? porDefecto;
  }
  return porDefecto;
}