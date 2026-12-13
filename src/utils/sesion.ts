import type { RespuestaLogin } from '../types/auth';

const CLAVE = 'rotiseria-sesion';

export function leerSesion(): RespuestaLogin | null {
  try {
    const texto = localStorage.getItem(CLAVE);
    return texto ? (JSON.parse(texto) as RespuestaLogin) : null;
  } catch {
    return null;
  }
}

export function guardarSesion(sesion: RespuestaLogin): void {
  localStorage.setItem(CLAVE, JSON.stringify(sesion));
}

export function borrarSesion(): void {
  localStorage.removeItem(CLAVE);
}