import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { beforeAll, describe, expect, it, vi } from 'vitest'
import { configInicial, type Config } from '../almanaque/config'
import { CONJUNTOS } from '../celebraciones'
import { crearPDF } from './pdf'

// En las pruebas no hay servidor: las fuentes se leen del disco.
beforeAll(() => {
  vi.stubGlobal('fetch', async (url: string) => new Response(readFileSync(`.${url}`)))
})

const todos = Object.fromEntries(CONJUNTOS.map((c) => [c.id, true]))
const base: Config = { ...configInicial(), anio: 2027 }
/** Para revisar los PDF a ojo: SALIDA_PDF=carpeta npx vitest run */
const salida = process.env.SALIDA_PDF

const casos: [string, Partial<Config>, number, [number, number]][] = [
  ['1-mes', {}, 12, [612, 792]],
  ['1-mes-todo', { activos: todos, mostrarSemanas: true, guias: { activas: true, metodo: 'huecos', cantidad: 3 } }, 12, [612, 792]],
  ['1-mes-rayas', { activos: todos, estilo: 'color-reducido', horizontal: true }, 12, [792, 612]],
  ['2-meses', { mesesPorHoja: 2, activos: todos }, 6, [612, 792]],
  ['2-meses-4-franjas', { anio: 2023, mesesPorHoja: 2, activos: todos }, 6, [612, 792]],
  ['6-meses-4-franjas', { anio: 2023, mesesPorHoja: 6, activos: todos }, 2, [612, 792]],
  ['2-meses-bn', { mesesPorHoja: 2, estilo: 'bn', horizontal: true, inicioSemana: 'domingo' }, 6, [792, 612]],
  ['6-meses', { mesesPorHoja: 6, activos: todos, mostrarSemanas: true }, 2, [612, 792]],
  ['6-meses-bn-rayas', { mesesPorHoja: 6, estilo: 'bn-reducido', horizontal: true, guias: { activas: false, metodo: 'grapas', cantidad: 2 } }, 2, [792, 612]],
]

describe('exportar a PDF', () => {
  it.each(casos)('%s', async (nombre, cambios, hojas, [ancho, alto]) => {
    const doc = await crearPDF({ ...base, ...cambios })
    expect(doc.getNumberOfPages()).toBe(hojas)
    const { width, height } = doc.internal.pageSize
    expect([width, height].map((mm) => Math.round((mm * 72) / 25.4))).toEqual([ancho, alto])
    if (salida) {
      mkdirSync(salida, { recursive: true })
      writeFileSync(`${salida}/${nombre}.pdf`, Buffer.from(doc.output('arraybuffer')))
    }
  })
})
