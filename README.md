# Rotisería online · Frontend

Aplicación web de una rotisería: muestra el menú del día y tiene un panel privado para que el administrador gestione los platos.
Es el frontend del trabajo final; la API está en [rotiseria-api](https://github.com/JIB944/rotiseria-api).

| | URL |
| --- | --- |
| Frontend en producción | https://rotiseria-front.vercel.app |
| API | https://rotiseria-api.vercel.app |

## Tecnologías

- **React** con **TypeScript**, armado con **Vite**
- **Tailwind CSS** para los estilos (Flexbox y Grid)
- **React Router** para las rutas públicas y privadas
- **Redux Toolkit** para la sesión del usuario
- **React Hook Form + Joi** para validar los formularios
- **Axios** para hablar con la API, con el token agregado automáticamente
- **ESLint** para revisar el código
- Despliegue en **Vercel**, con deploy automático desde `main` y Preview por pull request

## Rutas

| Ruta | Acceso | Qué muestra |
| --- | --- | --- |
| `/` | Pública | Menú con los platos activos, traídos de la API |
| `/login` | Pública | Formulario de ingreso con validaciones |
| `/admin/platos` | Privada | Lista de todos los platos: agotar, dar de baja, restaurar, eliminar |
| `/admin/platos/nuevo` | Privada | Alta de un plato |
| `/admin/platos/:id/editar` | Privada | Modificación de un plato |
| cualquier otra | Pública | Página "no encontrada" |

Si alguien entra a una ruta privada sin haber iniciado sesión, `PrivateRoute` lo manda a `/login`. Al cerrar sesión vuelve al menú público.

## Cómo viajan los datos

```
Página → servicio (src/services) → Axios (agrega el token) → API → MongoDB
   ↑                                                              │
   └──────────── la respuesta actualiza el estado y la vista ─────┘
```

Todo cambio hecho en el panel (alta, edición, agotado, baja lógica o física) se guarda en la base, y el menú público lo muestra la próxima vez que se carga.

Si la API responde 401 (token vencido o inválido), Axios borra la sesión y redirige a `/login`.

## Carpetas

| Carpeta | Responsabilidad |
| --- | --- |
| `src/api` | Instancia de Axios con la URL de la API y los interceptores |
| `src/services` | Funciones que llaman a cada endpoint |
| `src/store` | Store de Redux y el slice de autenticación |
| `src/types` | Tipos de TypeScript de platos, categorías y usuario |
| `src/validations` | Esquemas Joi del login y del formulario de platos |
| `src/routes` | `PrivateRoute`, que protege el panel |
| `src/layouts` | Estructura común de las páginas públicas y del panel |
| `src/components` | Tarjeta de plato, formulario y modal de confirmación |
| `src/pages` | Las pantallas: menú, login, panel y "no encontrada" |
| `src/utils` | Sesión en `localStorage`, formato de precios y mensajes de error |

## Correr el proyecto en local

Requisitos: Node.js (LTS) y la API corriendo (en local o en Vercel).

```bash
git clone https://github.com/JIB944/rotiseria-front.git
cd rotiseria-front
npm install
```

Crear un archivo `.env`:

| Variable | Valor |
| --- | --- |
| `VITE_API_URL` | `http://localhost:3000/api` en local, o `https://rotiseria-api.vercel.app/api` |

Las variables `VITE_` quedan visibles en el navegador, así que nunca llevan contraseñas ni claves.

| Script | Qué hace |
| --- | --- |
| `npm run dev` | Levanta la app en http://localhost:5173 |
| `npm run build` | Revisa los tipos y genera la versión de producción |
| `npm run lint` | Revisa el código con ESLint |
| `npm run preview` | Sirve localmente la versión ya compilada |

## Usuario de prueba

Las credenciales del administrador se entregan por el canal de la entrega, para no publicarlas en un repositorio público.

## Autor

Bacella Juan Ignacio · Proyecto Final Metodologías y Desarrollo Web