import { render, screen, fireEvent } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, test, expect, vi } from 'vitest'
import '@testing-library/jest-dom'
import TarjetaRegalo from '../components/TarjetaRegalo'
import Carrito from '../pages/Carrito'

describe('Pruebas del Carrito de Regalos (3 tests)', () => {
  test('1. Debe renderizar correctamente el nombre y precio de la tarjeta de regalo', () => {
    const productoMock = { id: 1, nombre: 'Espada de Doran', precio_oro: 450 }
    render(<TarjetaRegalo producto={productoMock} onAgregar={vi.fn()} />)

    expect(screen.getByText('Espada de Doran')).toBeInTheDocument()
    expect(screen.getByText(/450/)).toBeInTheDocument()
  })

  test('2. Debe ejecutar la función agregar al hacer clic en el botón Agregar', () => {
    const productoMock = { id: 1, nombre: 'Espada de Doran', precio_oro: 450 }
    const funcionAgregar = vi.fn()

    render(<TarjetaRegalo producto={productoMock} onAgregar={funcionAgregar} />)
    fireEvent.click(screen.getByText('Agregar'))

    expect(funcionAgregar).toHaveBeenCalledTimes(1)
    expect(funcionAgregar).toHaveBeenCalledWith(productoMock)
  })

  test('3. Debe calcular correctamente el total de oro acumulado en el carrito', () => {
    const carritoMock = [
      { id: 1, nombre: 'Espada de Doran', precio_oro: 450, cantidad: 2 },
      { id: 2, nombre: 'Espadón', precio_oro: 1300, cantidad: 1 }
    ]

    render(
      <MemoryRouter>
        <Carrito carrito={carritoMock} />
      </MemoryRouter>
    )

    expect(screen.getByText('2200 de oro')).toBeInTheDocument()
  })
})