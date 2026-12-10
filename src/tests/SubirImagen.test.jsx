import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { describe, test, expect, vi, beforeEach } from 'vitest'
import '@testing-library/jest-dom'
import FormularioAdmin from '../components/admin/FormularioAdmin'
import { subirImagen } from '../api'

// No se llama al backend real: se reemplaza subirImagen por una función falsa
vi.mock('../api', async (importOriginal) => {
  const real = await importOriginal()
  return { ...real, subirImagen: vi.fn() }
})

const CAMPOS = [
  { nombre: 'imagen', etiqueta: 'Imagen', tipo: 'url', completo: true, subir: true },
]

const mostrarFormulario = () =>
  render(
    <FormularioAdmin
      titulo="Nuevo campeón"
      campos={CAMPOS}
      inicial={{}}
      onGuardar={vi.fn()}
      onCerrar={vi.fn()}
    />
  )

const elegirArchivo = (archivo) =>
  fireEvent.change(document.getElementById('archivo-imagen'), { target: { files: [archivo] } })

describe('Subida de imágenes a ImgBB en el panel admin (4 tests)', () => {
  beforeEach(() => {
    subirImagen.mockReset()
  })

  test('1. Debe mostrar el botón para subir una imagen', () => {
    mostrarFormulario()
    expect(screen.getByRole('button', { name: /Subir imagen/i })).toBeInTheDocument()
  })

  test('2. Debe rechazar un archivo que no es imagen sin llamar al backend', () => {
    mostrarFormulario()
    elegirArchivo(new File(['hola'], 'documento.pdf', { type: 'application/pdf' }))

    expect(screen.getByText(/Formato no permitido/i)).toBeInTheDocument()
    expect(subirImagen).not.toHaveBeenCalled()
  })

  test('3. Debe rechazar una imagen de más de 5 MB sin llamar al backend', () => {
    mostrarFormulario()
    const grande = new File([new Uint8Array(5 * 1024 * 1024 + 1)], 'grande.png', { type: 'image/png' })
    elegirArchivo(grande)

    expect(screen.getByText(/pesa más de 5 MB/i)).toBeInTheDocument()
    expect(subirImagen).not.toHaveBeenCalled()
  })

  test('4. Debe subir una imagen válida y escribir la URL de ImgBB en el campo', async () => {
    subirImagen.mockResolvedValue('https://i.ibb.co/abc123/jinx.png')
    mostrarFormulario()
    const archivo = new File(['png'], 'jinx.png', { type: 'image/png' })
    elegirArchivo(archivo)

    await waitFor(() =>
      expect(screen.getByLabelText('Imagen')).toHaveValue('https://i.ibb.co/abc123/jinx.png')
    )
    expect(subirImagen).toHaveBeenCalledWith(archivo)
  })
})
