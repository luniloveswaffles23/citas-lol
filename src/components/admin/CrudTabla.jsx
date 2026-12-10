import { useEffect, useState } from 'react'
import { Spinner, Table } from 'react-bootstrap'
import FormularioAdmin from './FormularioAdmin'

// Tabla con Crear / Editar / Eliminar para una entidad (campeones o regalos).
// - campos: inputs del formulario (ver FormularioAdmin)
// - columnas: [{ titulo, render: (item) => contenido }]
// - cargar / crear / actualizar / eliminar: funciones de api.js
// - manejarError: convierte el error en { mensaje, campo } (o null si la sesión expiró)
function CrudTabla({ singular, campos, columnas, vacio, cargar, crear, actualizar, eliminar, manejarError }) {
  const [lista, setLista] = useState([])
  const [cargando, setCargando] = useState(true)
  const [errorCarga, setErrorCarga] = useState('')
  const [editando, setEditando] = useState(null) // objeto en edición, {} para nuevo, o null
  const [aviso, setAviso] = useState(null) // { tipo: 'ok' | 'error', texto }

  useEffect(() => {
    let activo = true
    cargar()
      .then((datos) => {
        if (!activo) return
        setLista(datos)
        setCargando(false)
      })
      .catch((error) => {
        if (!activo) return
        setErrorCarga(manejarError(error)?.mensaje || '')
        setCargando(false)
      })
    return () => {
      activo = false
    }
  }, [cargar, manejarError])

  // Lo llama el formulario. Devuelve null si salió bien, o { mensaje, campo } si hubo error.
  const guardar = async (datos) => {
    try {
      if (editando.id) {
        const actualizado = await actualizar(editando.id, datos)
        setLista((prev) => prev.map((x) => (x.id === actualizado.id ? actualizado : x)))
        setAviso({ tipo: 'ok', texto: `"${actualizado.nombre}" actualizado.` })
      } else {
        const nuevo = await crear(datos)
        setLista((prev) => [...prev, nuevo])
        setAviso({ tipo: 'ok', texto: `"${nuevo.nombre}" creado.` })
      }
      setEditando(null)
      return null
    } catch (error) {
      return manejarError(error)
    }
  }

  const borrar = async (item) => {
    if (!window.confirm(`¿Eliminar "${item.nombre}"? Esta acción no se puede deshacer.`)) return
    try {
      await eliminar(item.id)
      setLista((prev) => prev.filter((x) => x.id !== item.id))
      setAviso({ tipo: 'ok', texto: `"${item.nombre}" eliminado.` })
    } catch (error) {
      const info = manejarError(error)
      if (info) setAviso({ tipo: 'error', texto: info.mensaje })
    }
  }

  return (
    <section>
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3">
        <p className="texto-suave mb-0">{cargando ? 'Cargando…' : `${lista.length} en total`}</p>
        <button className="btn-accent" onClick={() => { setAviso(null); setEditando({ ...vacio }) }}>
          + Nuevo {singular}
        </button>
      </div>

      {aviso && (
        <div
          className={`alert ${aviso.tipo === 'ok' ? 'alert-success' : 'alert-danger'} py-2 small fw-bold d-flex justify-content-between align-items-center`}
          role="status"
        >
          <span>{aviso.texto}</span>
          <button type="button" className="btn-close btn-sm" aria-label="Cerrar aviso" onClick={() => setAviso(null)} />
        </div>
      )}

      {cargando && (
        <p className="texto-suave d-flex align-items-center gap-2">
          <Spinner animation="border" size="sm" /> Cargando… si el servidor estaba dormido puede tardar hasta un minuto.
        </p>
      )}
      {errorCarga && <p className="text-danger">{errorCarga}</p>}

      {!cargando && !errorCarga && (
        <div className="tarjeta p-0">
          <Table responsive hover className="tabla-admin">
            <thead>
              <tr>
                {columnas.map((col) => <th key={col.titulo}>{col.titulo}</th>)}
                <th className="text-end">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {lista.map((item) => (
                <tr key={item.id}>
                  {columnas.map((col) => <td key={col.titulo}>{col.render(item)}</td>)}
                  <td>
                    <div className="admin-acciones">
                      <button className="btn-secundario btn-chico" onClick={() => { setAviso(null); setEditando(item) }}>
                        Editar
                      </button>
                      <button className="btn-peligro btn-chico" onClick={() => borrar(item)}>
                        Eliminar
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {lista.length === 0 && (
                <tr>
                  <td colSpan={columnas.length + 1} className="texto-suave text-center py-4">
                    No hay registros todavía.
                  </td>
                </tr>
              )}
            </tbody>
          </Table>
        </div>
      )}

      {editando && (
        <FormularioAdmin
          key={editando.id ?? 'nuevo'}
          titulo={editando.id ? `Editar ${singular}` : `Nuevo ${singular}`}
          campos={campos}
          inicial={editando}
          onGuardar={guardar}
          onCerrar={() => setEditando(null)}
          manejarError={manejarError}
        />
      )}
    </section>
  )
}

export default CrudTabla
