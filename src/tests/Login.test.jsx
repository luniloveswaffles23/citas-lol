import { render, screen, fireEvent } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, test, expect } from 'vitest'
import '@testing-library/jest-dom'
import Login from '../pages/Login'

describe('Pruebas de validación en Login (3 tests)', () => {
  test('1. Debe renderizar los campos de correo, contraseña y el botón Entrar', () => {
    render(
      <MemoryRouter>
        <Login />
      </MemoryRouter>
    )

    expect(screen.getByLabelText(/Correo electrónico/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/Contraseña/i)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /Entrar/i })).toBeInTheDocument()
  })

  test('2. Debe mostrar error si el correo electrónico tiene formato inválido', () => {
    render(
      <MemoryRouter>
        <Login />
      </MemoryRouter>
    )

    fireEvent.change(screen.getByLabelText(/Correo electrónico/i), {
      target: { value: 'correo-sin-arroba' }
    })
    fireEvent.change(screen.getByLabelText(/Contraseña/i), {
      target: { value: 'Clave123' }
    })
    fireEvent.click(screen.getByRole('button', { name: /Entrar/i }))

    expect(screen.getByText(/Ingresa un correo electrónico válido/i)).toBeInTheDocument()
  })

  test('3. Debe mostrar error si la contraseña tiene menos de 6 caracteres', () => {
    render(
      <MemoryRouter>
        <Login />
      </MemoryRouter>
    )

    fireEvent.change(screen.getByLabelText(/Correo electrónico/i), {
      target: { value: 'invocador@lol.cl' }
    })
    fireEvent.change(screen.getByLabelText(/Contraseña/i), {
      target: { value: '123' }
    })
    fireEvent.click(screen.getByRole('button', { name: /Entrar/i }))

    expect(screen.getByText(/La contraseña debe tener al menos 6 caracteres/i)).toBeInTheDocument()
  })
})