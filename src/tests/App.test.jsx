import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest' // Importamos 'vi' para espiar la consola
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { RecipeProvider } from '../context/RecipeContext'
import Home from '../pages/Home'
import RecipeDetail from '../pages/RecipeDetail'
import { server } from '../mocks/server'
import { http, graphql, HttpResponse } from 'msw'

// Wrapper para proveer contexto y router
const renderWithContext = (component, initialEntry = '/') => {
  return render(
    <RecipeProvider>
      <MemoryRouter initialEntries={[initialEntry]}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/receta/:id" element={<RecipeDetail />} />
        </Routes>
      </MemoryRouter>
    </RecipeProvider>
  )
}

describe('Aplicación de Recetas Chilenas - Cobertura Completa', () => {

  // 1. TEST DE ERRORES EN CONTEXTO (API REST)
  it('Debe manejar errores al cargar recetas (Catch Block del Context)', async () => {
    // Silenciamos el console.error para que no ensucie la terminal
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {})
    
    // Forzamos que la API falle con error 500
    server.use(
      http.get('/api/recipes', () => {
        return new HttpResponse(null, { status: 500 })
      })
    )

    renderWithContext(<Home />)
    
    // Esperamos a que termine el loading
    await waitFor(() => {
        expect(screen.queryByText(/Cargando/i)).not.toBeInTheDocument()
    })
    
    // Verificamos que se llamó al console.error (esto confirma que entró al catch)
    expect(consoleSpy).toHaveBeenCalled()
    consoleSpy.mockRestore()
  })

  // 2. TEST DE ERRORES EN DETAIL (API GraphQL)
  it('Debe manejar errores al cargar detalles (Catch Block del Detail)', async () => {
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {})

    // Forzamos error en GraphQL
    server.use(
      graphql.query('GetRecipe', () => {
        return HttpResponse.error()
      })
    )

    renderWithContext(<RecipeDetail />, '/receta/1')

    await waitFor(() => {
       expect(screen.queryByText(/Buscando ingredientes/i)).not.toBeInTheDocument()
    })

    expect(consoleSpy).toHaveBeenCalled()
    consoleSpy.mockRestore()
  })

  // 3. TEST DE FUNCIONALIDAD COMPLETA (HAPPY PATH)
  it('Debe listar recetas y filtrar', async () => {
    renderWithContext(<Home />)
    
    await waitFor(() => {
        expect(screen.getByText('Pastel de Choclo')).toBeInTheDocument()
    })
    
    const select = screen.getByRole('combobox')
    fireEvent.change(select, { target: { value: 'Postre' } })
    expect(screen.queryByText('Pastel de Choclo')).not.toBeInTheDocument()
    expect(screen.getByText('Mote con Huesillo')).toBeInTheDocument()
  })

  // 4. TEST DE FAVORITOS (AGREGAR Y QUITAR - Cubre el IF/ELSE del Context)
  it('Debe agregar Y eliminar de favoritos correctamente', async () => {
    renderWithContext(<RecipeDetail />, '/receta/1')

    await waitFor(() => {
        expect(screen.getByText('Pastel de Choclo')).toBeInTheDocument()
    })

    // Paso A: Agregar a favoritos (Entra al ELSE o IF inicial)
    const btn = screen.getByRole('button', { name: /Guardar/i })
    fireEvent.click(btn)
    
    expect(screen.getByText('Guardada')).toBeInTheDocument()

    // Paso B: Eliminar de favoritos (Entra al IF de "ya existe")
    // Al hacer click de nuevo, debería volver al estado original
    fireEvent.click(btn)
    
    expect(screen.getByText('Guardar')).toBeInTheDocument()
  })
})