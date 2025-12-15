import { http, graphql, HttpResponse } from 'msw'

const BASE = import.meta.env.BASE_URL || '/';

// Base de datos de recetas chilenas
const recipesDB = [
  { id: 1, title: "Pastel de Choclo", difficulty: "Media", category: "Plato Principal", image: `${BASE}img/pastelchoclo.webp` },
  { id: 2, title: "Empanada de Pino", difficulty: "Alta", category: "Entrada/Principal", image: `${BASE}img/empanadapino.webp` },
  { id: 3, title: "Cazuela de Vacuno", difficulty: "Media", category: "Plato Principal", image: `${BASE}img/cazuelavacuno.jpg` },
  { id: 4, title: "Mote con Huesillo", difficulty: "Fácil", category: "Postre", image: `${BASE}img/motehuesillos.jpg` },
  { id: 5, title: "Completo Italiano", difficulty: "Fácil", category: "Comida Rápida", image: `${BASE}img/completoitaliano.jpeg` },
  { id: 6, title: "Curanto en Olla", difficulty: "Muy Alta", category: "Plato Principal", image: `${BASE}img/curanto.webp` }
]

const recipeDetailsDB = {
  1: { ingredients: ["6 choclos", "500g carne molida", "cebolla", "pollo", "huevos duros", "aceitunas"], method: "Cocer el choclo y molerlo. Preparar pino de carne. Armar en paila de greda y hornear.", time: "90 min" },
  2: { ingredients: ["Harina", "Manteca", "Carne picada", "Cebolla", "Huevo", "Comino"], method: "Hacer masa. Preparar pino reposado. Rellenar discos, doblar y hornear a fuego fuerte.", time: "120 min" },
  3: { ingredients: ["Costilla de vacuno", "Zapallo", "Choclo", "Papas", "Porotos verdes", "Arroz"], method: "Cocer carne con verduras duras. Agregar arroz y verduras blandas al final. Servir caliente.", time: "60 min" },
  4: { ingredients: ["Trigo mote", "Huesillos (duraznos deshidratados)", "Azúcar", "Chancaca", "Canela"], method: "Remojar huesillos. Cocer en agua con chancaca. Cocer mote aparte. Servir muy frío.", time: "45 min" },
  5: { ingredients: ["Pan de completo", "Vienesa", "Palta", "Tomate", "Mayonesa"], method: "Cocer vienesas. Picar tomate en cubos. Moler palta. Armar el pan con todo.", time: "15 min" },
  6: { ingredients: ["Mariscos surtidos", "Costillar ahumado", "Pollo", "Papas", "Milcao", "Chapalele"], method: "Cocer por capas en olla grande: mariscos abajo, carnes, luego papas y masas. Tapar bien.", time: "120 min" }
}

export const handlers = [
  // 1. API REST mock para listar 
  http.get('/api/recipes', () => {
    return HttpResponse.json(recipesDB)
  }),

  // 2. API GraphQL mock para detalles 
  graphql.query('GetRecipe', ({ query, variables }) => {
    const { id } = variables
    const basicInfo = recipesDB.find(r => r.id === Number(id))
    const details = recipeDetailsDB[id]

    if (!basicInfo || !details) {
      return HttpResponse.json({ errors: [{ message: 'Receta no encontrada' }] })
    }

    return HttpResponse.json({
      data: {
        recipe: {
          ...basicInfo,
          ...details
        }
      }
    })
  })
]