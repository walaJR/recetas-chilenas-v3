import '@testing-library/jest-dom'
import { beforeAll, afterEach, afterAll } from 'vitest'
import { server } from './mocks/server'

// Iniciar servidor MSW antes de todas las pruebas
beforeAll(() => server.listen())

// Resetear handlers después de cada prueba (para no afectar otras)
afterEach(() => server.resetHandlers())

// Apagar servidor al terminar
afterAll(() => server.close())