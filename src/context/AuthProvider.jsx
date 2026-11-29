<<<<<<< HEAD
import { useCallback, useMemo, useState } from 'react'
import { AuthContext, CLAVE_SESION } from './AuthContext'

// Lee la sesión guardada para no perderla al recargar la página.
// Se guardan id, nombre, correo, rol y el token de sesión (nunca la contraseña).
function leerSesionGuardada() {
  try {
    const guardado = localStorage.getItem(CLAVE_SESION)
=======
import { useState } from 'react'
import { AuthContext } from './AuthContext'

const CLAVE = 'citaslol-usuario'

// Lee la sesión guardada para no perderla al recargar la página.
// Solo se guardan id, nombre, correo y rol (nunca la contraseña).
function leerSesionGuardada() {
  try {
    const guardado = localStorage.getItem(CLAVE)
>>>>>>> 4d3c01ef814c15a600b0286c37307a316e83b5e5
    return guardado ? JSON.parse(guardado) : null
  } catch {
    return null
  }
}

function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(leerSesionGuardada)
<<<<<<< HEAD
  // Aviso para mostrar en el login, ej: "Tu sesión expiró. Vuelve a iniciar sesión."
  const [aviso, setAviso] = useState(null)

  const iniciar = useCallback((datosUsuario) => {
    setUsuario(datosUsuario)
    setAviso(null)
    try {
      localStorage.setItem(CLAVE_SESION, JSON.stringify(datosUsuario))
    } catch {
      // Si el navegador no deja guardar, la sesión dura hasta recargar
    }
  }, [])

  // cerrar() al pulsar "Cerrar sesión"; cerrar('mensaje') si la sesión se cerró sola
  const cerrar = useCallback((mensaje = null) => {
    setUsuario(null)
    setAviso(mensaje)
    try {
      localStorage.removeItem(CLAVE_SESION)
    } catch {
      // nada
    }
  }, [])

  const valor = useMemo(() => ({ usuario, aviso, iniciar, cerrar }), [usuario, aviso, iniciar, cerrar])

  return <AuthContext.Provider value={valor}>{children}</AuthContext.Provider>
=======

  const iniciar = (datosUsuario) => {
    setUsuario(datosUsuario)
    try {
      localStorage.setItem(CLAVE, JSON.stringify(datosUsuario))
    } catch {
      // Si el navegador no deja guardar, la sesión dura hasta recargar
    }
  }

  const cerrar = () => {
    setUsuario(null)
    try {
      localStorage.removeItem(CLAVE)
    } catch {
      // nada
    }
  }

  return (
    <AuthContext.Provider value={{ usuario, iniciar, cerrar }}>
      {children}
    </AuthContext.Provider>
  )
>>>>>>> 4d3c01ef814c15a600b0286c37307a316e83b5e5
}

export default AuthProvider
