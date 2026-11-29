<<<<<<< HEAD
import { useCallback, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  leerError,
  obtenerCampeones, crearCampeon, actualizarCampeon, eliminarCampeon,
  obtenerProductos, crearProducto, actualizarProducto, eliminarProducto,
} from '../api'
import { useAuth } from '../context/AuthContext'
import CrudTabla from '../components/admin/CrudTabla'
import UsuariosAdmin from '../components/admin/UsuariosAdmin'

const RAZAS = ['Humanos', 'Vastayas', 'Del Vacío', 'Yordles']

// ===== Campeones =====
const CAMPOS_CAMPEON = [
  { nombre: 'nombre', etiqueta: 'Nombre', tipo: 'text', requerido: true, placeholder: 'Ej: Ahri' },
  { nombre: 'raza', etiqueta: 'Raza', tipo: 'select', requerido: true, opciones: RAZAS },
  { nombre: 'distancia_km', etiqueta: 'Distancia (km)', tipo: 'number', requerido: true, min: 0, max: 1000 },
  { nombre: 'instagram', etiqueta: 'Instagram', tipo: 'text', placeholder: '@usuario' },
  { nombre: 'descripcion', etiqueta: 'Descripción', tipo: 'textarea', completo: true },
  { nombre: 'imagen', etiqueta: 'URL de la imagen', tipo: 'url', completo: true, placeholder: 'https://…' },
  { nombre: 'posicion', etiqueta: 'Encuadre de la foto', tipo: 'text', placeholder: '50% 20%',
    ayuda: 'Opcional. Qué parte de la foto se ve en la tarjeta (CSS object-position).' },
]
const COLUMNAS_CAMPEON = [
  { titulo: 'Foto', render: (c) => (c.imagen ? <img className="admin-miniatura" src={c.imagen} alt="" /> : '—') },
  { titulo: 'Nombre', render: (c) => <span className="fw-bold">{c.nombre}</span> },
  { titulo: 'Raza', render: (c) => c.raza || '—' },
  { titulo: 'Distancia', render: (c) => (c.distancia_km ?? '—') + ' km' },
  { titulo: 'Instagram', render: (c) => c.instagram || '—' },
]
const CAMPEON_VACIO = { raza: 'Humanos', distancia_km: 10 }

// ===== Regalos =====
const CAMPOS_REGALO = [
  { nombre: 'nombre', etiqueta: 'Nombre', tipo: 'text', requerido: true, placeholder: 'Ej: Espada de Doran' },
  { nombre: 'precio_oro', etiqueta: 'Precio (oro)', tipo: 'number', requerido: true, min: 0 },
  { nombre: 'impresion', etiqueta: 'Impresión (1 a 5)', tipo: 'select', requerido: true, opciones: ['1', '2', '3', '4', '5'] },
  { nombre: 'ideal_para', etiqueta: 'Ideal para', tipo: 'text', placeholder: 'Ej: Primera cita tranquila' },
  { nombre: 'descripcion', etiqueta: 'Descripción', tipo: 'textarea', completo: true },
  { nombre: 'mensaje', etiqueta: 'Mensaje', tipo: 'textarea', completo: true, placeholder: 'Ej: Eres práctico y vas paso a paso.' },
  { nombre: 'imagen', etiqueta: 'URL de la imagen', tipo: 'url', completo: true, placeholder: 'https://…' },
]
const COLUMNAS_REGALO = [
  { titulo: 'Foto', render: (p) => (p.imagen ? <img className="admin-miniatura contain" src={p.imagen} alt="" /> : '—') },
  { titulo: 'Nombre', render: (p) => <span className="fw-bold">{p.nombre}</span> },
  { titulo: 'Precio', render: (p) => `${p.precio_oro ?? 0} de oro` },
  { titulo: 'Impresión', render: (p) => <span style={{ color: 'var(--accent)' }}>{'♥'.repeat(p.impresion || 0)}</span> },
  { titulo: 'Ideal para', render: (p) => p.ideal_para || '—' },
]
const REGALO_VACIO = { impresion: 3, precio_oro: 0 }

const SECCIONES = [
  { id: 'campeones', texto: 'Campeones' },
  { id: 'regalos', texto: 'Regalos' },
  { id: 'usuarios', texto: 'Usuarios' },
]

function Admin() {
  const { usuario, cerrar } = useAuth()
  const navigate = useNavigate()
  const [seccion, setSeccion] = useState('campeones')

  // Si el backend dice que la sesión expiró (401) o que ya no es admin (403),
  // se cierra la sesión y el login muestra el mensaje.
  const manejarError = useCallback((error) => {
    const info = leerError(error)
    if (info.estado === 401 || info.estado === 403) {
      cerrar(info.mensaje)
      navigate('/login', { replace: true })
      return null
    }
    return info
  }, [cerrar, navigate])

  return (
    <div className="container mt-4 pb-5">
      <h1 className="mb-1">Panel de administración</h1>
      <p className="texto-suave mb-4">Hola, {usuario?.nombre}. Aquí puedes gestionar el contenido de citas.lol.</p>

      <div className="d-flex flex-wrap gap-2 mb-4" role="tablist" aria-label="Secciones del panel">
        {SECCIONES.map((s) => (
          <button
            key={s.id}
            role="tab"
            aria-selected={seccion === s.id}
            className={seccion === s.id ? 'chip activo' : 'chip'}
            onClick={() => setSeccion(s.id)}
          >
            {s.texto}
          </button>
        ))}
      </div>

      {seccion === 'campeones' && (
        <CrudTabla
          singular="campeón"
          campos={CAMPOS_CAMPEON}
          columnas={COLUMNAS_CAMPEON}
          vacio={CAMPEON_VACIO}
          cargar={obtenerCampeones}
          crear={crearCampeon}
          actualizar={actualizarCampeon}
          eliminar={eliminarCampeon}
          manejarError={manejarError}
        />
      )}

      {seccion === 'regalos' && (
        <CrudTabla
          singular="regalo"
          campos={CAMPOS_REGALO}
          columnas={COLUMNAS_REGALO}
          vacio={REGALO_VACIO}
          cargar={obtenerProductos}
          crear={crearProducto}
          actualizar={actualizarProducto}
          eliminar={eliminarProducto}
          manejarError={manejarError}
        />
      )}

      {seccion === 'usuarios' && <UsuariosAdmin usuarioActual={usuario} manejarError={manejarError} />}
    </div>
  )
}

export default Admin
=======
function Admin() {
  return (
    <div className="container mt-4">
      <h1>Panel de administración</h1>
    </div>
  )
}
export default Admin
>>>>>>> 4d3c01ef814c15a600b0286c37307a316e83b5e5
