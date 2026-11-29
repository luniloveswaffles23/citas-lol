import axios from 'axios'
<<<<<<< HEAD
import { CLAVE_SESION } from './context/AuthContext'
=======
>>>>>>> 4d3c01ef814c15a600b0286c37307a316e83b5e5

// URL del backend (Spring Boot en Render).
// En local, si no hay .env, usa el backend corriendo en tu PC.
export const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080'

const api = axios.create({
  baseURL: `${API_URL}/api`,
  // Render (plan gratis) puede tardar ~1 min en "despertar"
  timeout: 90000,
})

<<<<<<< HEAD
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
=======
>>>>>>> 4d3c01ef814c15a600b0286c37307a316e83b5e5
export const obtenerCampeones = () => api.get('/campeones').then((res) => res.data)
export const obtenerProductos = () => api.get('/productos').then((res) => res.data)

// ===== Usuarios =====
<<<<<<< HEAD
// registrarUsuario devuelve { id, nombre, correo, rol }
// iniciarSesion devuelve { id, nombre, correo, rol, token }
=======
// Devuelven { id, nombre, correo, rol } o lanzan un error de axios
>>>>>>> 4d3c01ef814c15a600b0286c37307a316e83b5e5
export const registrarUsuario = ({ nombre, correo, password }) =>
  api.post('/usuarios/registro', { nombre, correo, password }).then((res) => res.data)

export const iniciarSesion = ({ correo, password }) =>
  api.post('/usuarios/login', { correo, password }).then((res) => res.data)

<<<<<<< HEAD
// ===== Solo administrador =====
export const crearCampeon = (datos) => api.post('/campeones', datos).then((res) => res.data)
export const actualizarCampeon = (id, datos) => api.put(`/campeones/${id}`, datos).then((res) => res.data)
export const eliminarCampeon = (id) => api.delete(`/campeones/${id}`)

export const crearProducto = (datos) => api.post('/productos', datos).then((res) => res.data)
export const actualizarProducto = (id, datos) => api.put(`/productos/${id}`, datos).then((res) => res.data)
export const eliminarProducto = (id) => api.delete(`/productos/${id}`)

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
=======
// Convierte un error de axios en { mensaje, campo } para mostrarlo en el formulario.
// El backend responde errores como { "error": "...", "campo": "correo" }
export function leerError(error) {
  const datos = error?.response?.data
  if (datos?.error) {
    return { mensaje: datos.error, campo: datos.campo || null }
  }
  if (error?.code === 'ECONNABORTED') {
    return { mensaje: 'El servidor tardó demasiado en responder. Inténtalo de nuevo.', campo: null }
  }
  return { mensaje: 'No se pudo conectar con el servidor. Inténtalo de nuevo.', campo: null }
>>>>>>> 4d3c01ef814c15a600b0286c37307a316e83b5e5
}

export default api
