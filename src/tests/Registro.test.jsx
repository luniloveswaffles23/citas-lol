import { render, screen, fireEvent } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, test, expect } from 'vitest'
import '@testing-library/jest-dom'
import Registro from '../pages/Registro'

describe('Pruebas de validación en Registro (3 tests)', () => {
  test('1. Debe renderizar el formulario de registro completo', () => {
    render(
      <MemoryRouter>
        <Registro />
      </MemoryRouter>
    )

    expect(screen.getByLabelText(/Nombre de Invocador/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/Correo electrónico/i)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /Registrarse/i })).toBeInTheDocument()
  })

  test('2. Debe validar que el nombre de invocador tenga al menos 3 caracteres', () => {
    render(
      <MemoryRouter>
        <Registro />
      </MemoryRouter>
    )

    fireEvent.change(screen.getByLabelText(/Nombre de Invocador/i), {
      target: { value: 'ab' }
    })
    fireEvent.click(screen.getByRole('button', { name: /Registrarse/i }))

    expect(screen.getByText(/al menos 3 caracteres/i)).toBeInTheDocument()
  })

  test('3. Debe mostrar error cuando las contraseñas no coinciden', () => {
    render(
      <MemoryRouter>
        <Registro />
      </MemoryRouter>
    )

    fireEvent.change(screen.getByLabelText(/^Contraseña$/i), {
      target: { value: 'Clave123' }
    })
    fireEvent.change(screen.getByLabelText(/Confirmar contraseña/i), {
      target: { value: 'OtraClave99' }
    })
    fireEvent.click(screen.getByRole('button', { name: /Registrarse/i }))

    expect(screen.getByText(/Las contraseñas no coinciden/i)).toBeInTheDocument()
  })
})