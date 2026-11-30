import { useState } from 'react'
import { Modal } from 'react-bootstrap'

// Pasa los valores del objeto a texto para los inputs ('' si no hay valor)
function aTexto(inicial, campos) {
  const valores = {}
  campos.forEach((c) => {
    const v = inicial?.[c.nombre]
    valores[c.nombre] = v === null || v === undefined ? '' : String(v)
  })
  return valores
}

// Formulario en un modal para crear o editar. Se arma a partir de la lista "campos":
// { nombre, etiqueta, tipo: 'text' | 'number' | 'textarea' | 'select' | 'url',
//   requerido, min, max, opciones, placeholder, ayuda, completo (ocupa todo el ancho) }
function FormularioAdmin({ titulo, campos, inicial, onGuardar, onCerrar }) {
  const [valores, setValores] = useState(() => aTexto(inicial, campos))
  const [errores, setErrores] = useState({})
  const [errorGeneral, setErrorGeneral] = useState('')
  const [guardando, setGuardando] = useState(false)

  const cambiar = (nombre, valor) => {
    setValores((prev) => ({ ...prev, [nombre]: valor }))
    // al escribir, se quita el error de ese campo
    setErrores((prev) => ({ ...prev, [nombre]: undefined }))
  }

  const validar = () => {
    const nuevos = {}
    campos.forEach((c) => {
      const v = valores[c.nombre].trim()
      if (c.requerido && v === '') {
        nuevos[c.nombre] = 'Este campo es obligatorio.'
      } else if (c.tipo === 'number' && v !== '') {
        const n = Number(v)
        if (!Number.isInteger(n)) nuevos[c.nombre] = 'Debe ser un número entero.'
        else if (c.min !== undefined && n < c.min) nuevos[c.nombre] = `Debe ser ${c.min} o más.`
        else if (c.max !== undefined && n > c.max) nuevos[c.nombre] = `Debe ser ${c.max} o menos.`
      }
    })
    setErrores(nuevos)
    return Object.keys(nuevos).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setErrorGeneral('')
    if (!validar() || guardando) return

    // Convierte el texto de los inputs al tipo que espera el backend
    const datos = {}
    campos.forEach((c) => {
      const v = valores[c.nombre].trim()
      if (v === '') datos[c.nombre] = null
      else datos[c.nombre] = c.tipo === 'number' ? Number(v) : v
    })

    setGuardando(true)
    const error = await onGuardar(datos) // devuelve null si salió bien
    if (error) {
      setGuardando(false)
      if (error.campo && campos.some((c) => c.nombre === error.campo)) {
        setErrores({ [error.campo]: error.mensaje })
      } else {
        setErrorGeneral(error.mensaje)
      }
    }
  }

  const renderInput = (c) => {
    const comun = {
      id: `campo-${c.nombre}`,
      className: 'input-citas',
      value: valores[c.nombre],
      onChange: (e) => cambiar(c.nombre, e.target.value),
      placeholder: c.placeholder,
    }
    if (c.tipo === 'textarea') return <textarea rows={3} {...comun} />
    if (c.tipo === 'select') {
      return (
        <select {...comun}>
          <option value="">Elige una opción</option>
          {c.opciones.map((op) => (
            <option key={op} value={op}>{op}</option>
          ))}
        </select>
      )
    }
    return <input type={c.tipo === 'number' ? 'number' : c.tipo === 'url' ? 'url' : 'text'} min={c.min} max={c.max} {...comun} />
  }

  return (
    <Modal show onHide={onCerrar} centered size="lg" contentClassName="modal-citas" aria-labelledby="form-admin-titulo">
      <form onSubmit={handleSubmit} noValidate>
        <Modal.Body className="p-4">
          <h2 id="form-admin-titulo" className="h4 mb-3">{titulo}</h2>

          {errorGeneral && (
            <div className="alert alert-danger py-2 small fw-bold" role="alert">{errorGeneral}</div>
          )}

          <div className="row g-3">
            {campos.map((c) => (
              <div key={c.nombre} className={c.completo ? 'col-12' : 'col-12 col-md-6'}>
                <label htmlFor={`campo-${c.nombre}`} className="d-block fw-bold mb-1">
                  {c.etiqueta}
                  {c.requerido && <span style={{ color: 'var(--accent)' }}> *</span>}
                </label>
                {renderInput(c)}
                {c.ayuda && !errores[c.nombre] && <small className="texto-suave d-block mt-1">{c.ayuda}</small>}
                {errores[c.nombre] && <small className="text-danger d-block mt-1">{errores[c.nombre]}</small>}
                {c.tipo === 'url' && valores[c.nombre].trim() && (
                  <img
                    key={valores[c.nombre].trim()}
                    className="admin-preview mt-2"
                    src={valores[c.nombre].trim()}
                    alt="Vista previa"
                    onError={(e) => { e.currentTarget.style.display = 'none' }}
                  />
                )}
              </div>
            ))}
          </div>

          <div className="d-flex flex-wrap gap-2 justify-content-end mt-4">
            <button type="button" className="btn-secundario" onClick={onCerrar} disabled={guardando}>
              Cancelar
            </button>
            <button type="submit" className="btn-accent" disabled={guardando}>
              {guardando ? 'Guardando…' : 'Guardar'}
            </button>
          </div>
        </Modal.Body>
      </form>
    </Modal>
  )
}

export default FormularioAdmin
