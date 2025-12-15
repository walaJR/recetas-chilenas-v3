describe('Flujo de Usuario Recetas Chilenas', () => {
  
  beforeEach(() => {
    cy.visit('http://localhost:5173/')
  })

  it('Prueba 1: Carga correctamente la página de inicio', () => {
    cy.contains('Cocina Chilena') // Verificamos el Navbar
    cy.contains('Recetas Tradicionales') // Verificamos título Home
    cy.contains('Pastel de Choclo') // Verificamos que MSW cargó datos
  })

  it('Prueba 2: Navegación al detalle de una receta', () => {
    cy.contains('Ver Preparación').click() 
    
    // Verificamos URL y contenido
    cy.url().should('include', '/receta/')
    cy.contains('Ingredientes')
    cy.contains('Preparación')
  })

  it('Prueba 3: Guardar una receta en Favoritos', () => {
    // Ir al detalle
    cy.contains('Ver Preparación').click()

    cy.contains('Guardar').click()
    cy.contains('Guardada') // Verificamos cambio de estado visual
    
    cy.contains('Favoritos').click()
    cy.contains('Mis Recetas Guardadas')
    cy.contains('Eliminar') // Verificamos que aparece la receta
  })

  it('Prueba 4: Filtrado de categorías en el Home', () => {
    cy.get('select').select('Postre')
    
    // Verificamos que solo aparece el postre
    cy.contains('Mote con Huesillo')
    cy.should('not.contain', 'Cazuela de Vacuno')
  })
})