import { expect, it } from 'vitest'
import type { IconType } from 'react-icons'
import { CONJUNTOS } from '../celebraciones'
import { partesDe } from '../fechas/dias'
import { configInicial, type Config } from './config'
import { calcularDatos, dibujarHoja } from './hojas'

const activos = Object.fromEntries(CONJUNTOS.map((c) => [c.id, true]))

it.each([false, true])('en 6 meses por hoja ningún icono se pierde ni se sale (horizontal: %s)', (horizontal) => {
  for (let anio = 2020; anio <= 2040; anio++) {
    const cfg: Config = { ...configInicial(), anio, activos, horizontal, mostrarSemanas: true, mesesPorHoja: 6 }
    const datos = calcularDatos(cfg)
    for (const hoja of [0, 1]) {
      const { figuras, ancho, alto } = dibujarHoja(cfg, datos, hoja)
      const iconos = figuras.filter((f) => f.t === 'icono')
      const esperados = new Map<IconType, number>()
      for (const [dia, eventos] of datos.celebraciones.porDia) {
        const p = partesDe(dia)
        if (p.anio !== anio || Math.floor((p.mes - 1) / 6) !== hoja) continue
        // Uno en la celda y otro en la lista del pie (que no se repite si dura varios días).
        for (const e of eventos) esperados.set(e.icono, (esperados.get(e.icono) ?? 0) + (dia === e.inicio ? 2 : 1))
      }
      for (const [d, n] of esperados) expect(iconos.filter((i) => i.icono === d).length, `${anio}`).toBeGreaterThanOrEqual(n)
      for (const i of iconos) {
        expect(i.tam, `${anio}-${hoja} x${i.x} y${i.y}`).toBeGreaterThan(0.8)
        expect(i.x >= 0 && i.y >= 0 && i.x + i.tam <= ancho && i.y + i.tam <= alto).toBe(true)
      }
    }
  }
})

it.each(['grapas', 'huecos', 'goma', 'sin-guia'] as const)('el letrero para colgar (%s) no sale en enero', (metodo) => {
  const cfg: Config = { ...configInicial(), guias: { activas: true, metodo, cantidad: 2 } }
  const datos = calcularDatos(cfg)
  const letreros = (hoja: number) =>
    dibujarHoja(cfg, datos, hoja).figuras.filter((f) => f.t === 'texto' && f.texto.endsWith(' aquí')).length
  expect(letreros(0)).toBe(0)
  expect(letreros(1)).toBe(metodo === 'sin-guia' ? 0 : 1)
})

it('la línea de goma no se dibuja en enero', () => {
  const cfg: Config = { ...configInicial(), guias: { activas: true, metodo: 'goma', cantidad: 2 } }
  const datos = calcularDatos(cfg)
  const ondas = (hoja: number) => dibujarHoja(cfg, datos, hoja).figuras.filter((f) => f.t === 'lineas' && f.redonda).length
  expect(ondas(0)).toBe(0)
  expect(ondas(1)).toBe(1)
})

it.each([
  ['mes', ['1', '2', '3', '4']],
  ['anio', ['5', '6', '7', '8']],
  ['ambos', ['1', '(5)', '2', '(6)', '3', '(7)', '4', '(8)']],
] as const)('número de semana: %s', (numeroSemana, esperado) => {
  // Febrero de 2027 son cuatro semanas justas: de la 5 a la 8 del año.
  const cfg: Config = { ...configInicial(), anio: 2027, mostrarSemanas: true, mostrarVecinos: false, guias: { activas: false, metodo: 'grapas', cantidad: 2 }, numeroSemana }
  const { figuras } = dibujarHoja(cfg, calcularDatos(cfg), 1)
  // La columna de semanas es lo único centrado junto al margen izquierdo.
  const semanas = figuras.flatMap((f) => (f.t === 'texto' && f.ancla === 'middle' && f.x < 18 ? [f.texto] : []))
  expect(semanas).toEqual(esperado)
})
