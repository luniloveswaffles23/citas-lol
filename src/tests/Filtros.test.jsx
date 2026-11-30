import { render, screen, fireEvent } from '@testing-library/react'
import { describe, test, expect, vi } from 'vitest'
import '@testing-library/jest-dom'
import PanelFiltros from '../components/PanelFiltros'

describe('Pruebas de PanelFiltros (3 tests)', () => {
  test('1. Debe renderizar el buscador y las opciones de raza', () => {
    render(
      <PanelFiltros
        busqueda=""
        setBusqueda={vi.fn()}
        distancia={25}
        setDistancia={vi.fn()}
        raza="Todas"
        setRaza={vi.fn()}
      />
    )

    expect(screen.getByLabelText(/Buscar campeón/i)).toBeInTheDocument()
    expect(screen.getByText('Vastayas')).toBeInTheDocument()
  })

  test('2. Debe actualizar el texto de búsqueda al escribir un nombre', () => {
    const setBusqueda = vi.fn()
    render(
      <PanelFiltros
        busqueda=""
        setBusqueda={setBusqueda}
        distancia={25}
        setDistancia={vi.fn()}
        raza="Todas"
        setRaza={vi.fn()}
      />
    )

    fireEvent.change(screen.getByLabelText(/Buscar campeón/i), {
      target: { value: 'Ahri' }
    })
    expect(setBusqueda).toHaveBeenCalledWith('Ahri')
  })

  test('3. Debe cambiar el filtro de raza al hacer clic en una categoría', () => {
    const setRaza = vi.fn()
    render(
      <PanelFiltros
        busqueda=""
        setBusqueda={vi.fn()}
        distancia={25}
        setDistancia={vi.fn()}
        raza="Todas"
        setRaza={setRaza}
      />
    )

    fireEvent.click(screen.getByText('Vastayas'))
    expect(setRaza).toHaveBeenCalledWith('Vastayas')
  })
})