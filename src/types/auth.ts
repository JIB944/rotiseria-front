export interface Usuario {
  id: string;
  email: string;
  nombre: string;
}

export interface Credenciales {
  email: string;
  password: string;
}

export interface RespuestaLogin {
  token: string;
  usuario: Usuario;
}