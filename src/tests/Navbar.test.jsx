import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, test, expect } from 'vitest'
import '@testing-library/jest-dom'
import NavbarCitas from '../components/NavbarCitas'

describe('Pruebas de NavbarCitas (3 tests)', () => {
  test('1. Debe renderizar la barra de navegación y el enlace de Iniciar sesión', () => {
    render(
      <MemoryRouter>
        <NavbarCitas totalItems={0} />
      </MemoryRouter>
    )

    expect(screen.getByRole('navigation')).toBeInTheDocument()
    expect(screen.getByText(/Iniciar sesión/i)).toBeInTheDocument()
  })

  test('2. Debe mostrar 0 ítems cuando el carrito está vacío', () => {
    render(
      <MemoryRouter>
        <NavbarCitas totalItems={0} />
      </MemoryRouter>
    )

    expect(screen.getByText('Mi carrito (0)')).toBeInTheDocument()
  })

  test('3. Debe actualizar dinámicamente el contador cuando hay productos en el carrito', () => {
    render(
      <MemoryRouter>
        <NavbarCitas totalItems={4} />
      </MemoryRouter>
    )

    expect(screen.getByText('Mi carrito (4)')).toBeInTheDocument()
  })
})