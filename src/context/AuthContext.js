import { createContext, useContext } from 'react'

<<<<<<< HEAD
// Clave de localStorage donde se guarda la sesión ({ id, nombre, correo, rol, token })
export const CLAVE_SESION = 'citaslol-usuario'

// Guarda el usuario que inició sesión: { id, nombre, correo, rol, token } o null
export const AuthContext = createContext({
  usuario: null,
  aviso: null,
=======
// Guarda el usuario que inició sesión: { id, nombre, correo, rol } o null
export const AuthContext = createContext({
  usuario: null,
>>>>>>> 4d3c01ef814c15a600b0286c37307a316e83b5e5
  iniciar: () => {},
  cerrar: () => {},
})

<<<<<<< HEAD
// Uso: const { usuario, aviso, iniciar, cerrar } = useAuth()
=======
// Uso: const { usuario, iniciar, cerrar } = useAuth()
>>>>>>> 4d3c01ef814c15a600b0286c37307a316e83b5e5
export const useAuth = () => useContext(AuthContext)
