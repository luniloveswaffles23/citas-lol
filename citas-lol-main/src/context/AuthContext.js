import { createContext, useContext } from 'react'

// Clave de localStorage donde se guarda la sesión ({ id, nombre, correo, rol, token })
export const CLAVE_SESION = 'citaslol-usuario'

// Guarda el usuario que inició sesión: { id, nombre, correo, rol, token } o null
export const AuthContext = createContext({
  usuario: null,
  aviso: null,
  iniciar: () => {},
  cerrar: () => {},
})

// Uso: const { usuario, aviso, iniciar, cerrar } = useAuth()
export const useAuth = () => useContext(AuthContext)
