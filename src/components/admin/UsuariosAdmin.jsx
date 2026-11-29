import { useEffect, useState } from 'react'
import { Spinner, Table } from 'react-bootstrap'
import { obtenerUsuarios, cambiarRolUsuario, eliminarUsuario } from '../../api'

// Lista de usuarios registrados: cambiar rol (USUARIO <-> ADMIN) y eliminar.
// Un admin no puede quitarse su propio rol ni eliminarse a sí mismo.
function UsuariosAdmin({ usuarioActual, manejarError }) {
  const [lista, setLista] = useState([])
  const [cargando, setCargando] = useState(true)
  const [errorCarga, setErrorCarga] = useState('')
  const [aviso, setAviso] = useState(null)

  useEffect(() => {
    let activo = true
    obtenerUsuarios()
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
  }, [manejarError])

  const cambiarRol = async (u) => {
    const nuevoRol = u.rol === 'ADMIN' ? 'USUARIO' : 'ADMIN'
    const pregunta = nuevoRol === 'ADMIN'
      ? `¿Dar permisos de administrador a ${u.nombre}?`
      : `¿Quitar los permisos de administrador a ${u.nombre}?`
    if (!window.confirm(pregunta)) return
    try {
      const actualizado = await cambiarRolUsuario(u.id, nuevoRol)
      setLista((prev) => prev.map((x) => (x.id === actualizado.id ? actualizado : x)))
      setAviso({ tipo: 'ok', texto: `${actualizado.nombre} ahora es ${actualizado.rol}.` })
    } catch (error) {
      const info = manejarError(error)
      if (info) setAviso({ tipo: 'error', texto: info.mensaje })
    }
  }

  const borrar = async (u) => {
    if (!window.confirm(`¿Eliminar la cuenta de ${u.nombre} (${u.correo})? No se puede deshacer.`)) return
    try {
      await eliminarUsuario(u.id)
      setLista((prev) => prev.filter((x) => x.id !== u.id))
      setAviso({ tipo: 'ok', texto: `Cuenta de ${u.nombre} eliminada.` })
    } catch (error) {
      const info = manejarError(error)
      if (info) setAviso({ tipo: 'error', texto: info.mensaje })
    }
  }

  const fecha = (iso) => (iso ? new Date(iso).toLocaleDateString('es-CL') : '—')

  return (
    <section>
      <p className="texto-suave mb-3">{cargando ? 'Cargando…' : `${lista.length} usuarios registrados`}</p>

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
          <Spinner animation="border" size="sm" /> Cargando usuarios…
        </p>
      )}
      {errorCarga && <p className="text-danger">{errorCarga}</p>}

      {!cargando && !errorCarga && (
        <div className="tarjeta p-0">
          <Table responsive hover className="tabla-admin">
            <thead>
              <tr>
                <th>Nombre</th>
                <th>Correo</th>
                <th>Rol</th>
                <th>Registro</th>
                <th className="text-end">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {lista.map((u) => {
                const esYo = u.id === usuarioActual?.id
                return (
                  <tr key={u.id}>
                    <td className="fw-bold">
                      {u.nombre} {esYo && <span className="texto-suave fw-normal">(tú)</span>}
                    </td>
                    <td>{u.correo}</td>
                    <td>
                      <span className={u.rol === 'ADMIN' ? 'badge-rol admin' : 'badge-rol'}>{u.rol}</span>
                    </td>
                    <td>{fecha(u.fechaRegistro)}</td>
                    <td>
                      <div className="admin-acciones">
                        <button className="btn-secundario btn-chico" onClick={() => cambiarRol(u)} disabled={esYo}>
                          {u.rol === 'ADMIN' ? 'Quitar admin' : 'Hacer admin'}
                        </button>
                        <button className="btn-peligro btn-chico" onClick={() => borrar(u)} disabled={esYo}>
                          Eliminar
                        </button>
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </Table>
        </div>
      )}
    </section>
  )
}

export default UsuariosAdmin
