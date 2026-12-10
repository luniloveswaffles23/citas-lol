import axios from 'axios'
import { CLAVE_SESION } from './context/AuthContext'

// URL del backend (Spring Boot en Render).
// En local, si no hay .env, usa el backend corriendo en tu PC.
export const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080'

const api = axios.create({
  baseURL: `${API_URL}/api`,
  // Render (plan gratis) puede tardar ~1 min en "despertar"
  timeout: 90000,
})

// Si hay sesión iniciada, cada petición lleva el token: "Authorization: Bearer <token>".
// El backend lo exige para crear, editar y eliminar (solo administradores).
api.interceptors.request.use((config) => {
  try {
    const sesion = JSON.parse(localStorage.getItem(CLAVE_SESION) || 'null')
    if (sesion?.token) {
      config.headers.Authorization = `Bearer ${sesion.token}`
    }
  } catch {
    // sin sesión guardada
  }
  return config
})

// ===== Público =====
export const obtenerCampeones = () => api.get('/campeones').then((res) => res.data)
export const obtenerProductos = () => api.get('/productos').then((res) => res.data)

// ===== Usuarios =====
// registrarUsuario devuelve { id, nombre, correo, rol }
// iniciarSesion devuelve { id, nombre, correo, rol, token }
export const registrarUsuario = ({ nombre, correo, password }) =>
  api.post('/usuarios/registro', { nombre, correo, password }).then((res) => res.data)

export const iniciarSesion = ({ correo, password }) =>
  api.post('/usuarios/login', { correo, password }).then((res) => res.data)

// ===== Solo administrador =====
export const crearCampeon = (datos) => api.post('/campeones', datos).then((res) => res.data)
export const actualizarCampeon = (id, datos) => api.put(`/campeones/${id}`, datos).then((res) => res.data)
export const eliminarCampeon = (id) => api.delete(`/campeones/${id}`)

export const crearProducto = (datos) => api.post('/productos', datos).then((res) => res.data)
export const actualizarProducto = (id, datos) => api.put(`/productos/${id}`, datos).then((res) => res.data)
export const eliminarProducto = (id) => api.delete(`/productos/${id}`)

// Sube un archivo de imagen: el backend lo manda a ImgBB y devuelve la URL (https://i.ibb.co/...)
export const subirImagen = (archivo) => {
  const datos = new FormData()
  datos.append('imagen', archivo)
  return api.post('/imagenes', datos).then((res) => res.data.url)
}

export const obtenerUsuarios = () => api.get('/usuarios').then((res) => res.data)
export const cambiarRolUsuario = (id, rol) => api.put(`/usuarios/${id}/rol`, { rol }).then((res) => res.data)
export const eliminarUsuario = (id) => api.delete(`/usuarios/${id}`)

// Convierte un error de axios en { mensaje, campo, estado } para mostrarlo en pantalla.
// El backend responde errores como { "error": "...", "campo": "correo" }
// estado = código HTTP (401 sesión expirada, 403 sin permisos, etc.)
export function leerError(error) {
  const estado = error?.response?.status ?? null
  const datos = error?.response?.data
  if (datos?.error) {
    return { mensaje: datos.error, campo: datos.campo || null, estado }
  }
  if (error?.code === 'ECONNABORTED') {
    return { mensaje: 'El servidor tardó demasiado en responder. Inténtalo de nuevo.', campo: null, estado }
  }
  return { mensaje: 'No se pudo conectar con el servidor. Inténtalo de nuevo.', campo: null, estado }
}

export default api
