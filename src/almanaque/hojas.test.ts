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
