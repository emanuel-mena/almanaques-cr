import { MdContentCut } from 'react-icons/md'
import { CONJUNTOS } from '../celebraciones'
import { calcularCelebraciones } from '../celebraciones/calcular'
import { fasesDelAnio } from '../fechas/lunas'
import { aGris } from './color'
import { PAPELES, type Config } from './config'
import { dibujarMes, type DatosAnio } from './dibujarMes'
import type { Escena, Figura } from './escena'

export const calcularDatos = (cfg: Pick<Config, 'anio' | 'activos' | 'ajusteLuna'>): DatosAnio => ({
  celebraciones: calcularCelebraciones(cfg.anio, CONJUNTOS.filter((c) => cfg.activos[c.id]), cfg.ajusteLuna),
  lunas: fasesDelAnio(cfg.anio),
})

export const cantidadDeHojas = (cfg: Config) => 12 / cfg.mesesPorHoja

/** Aplica el filtro de blanco y negro si el estilo lo pide. */
export function filtrar(figuras: Figura[], cfg: Config): Figura[] {
  if (!cfg.estilo.startsWith('bn')) return figuras
  return figuras.map((f) => {
    const g = { ...f }
    if ('color' in g) g.color = aGris(g.color)
    if ('relleno' in g && g.relleno) g.relleno = aGris(g.relleno)
    if ('borde' in g && g.borde) g.borde = aGris(g.borde)
    return g
  })
}

/** Dibuja una hoja (desde 0) con sus meses y las guías de corte. */
export function dibujarHoja(cfg: Config, datos: DatosAnio, hoja: number): Escena {
  const papel = PAPELES[cfg.papel]
  const [ancho, alto] = cfg.horizontal ? [papel.alto, papel.ancho] : [papel.ancho, papel.alto]
  const n = cfg.mesesPorHoja
  const [corto, largo] = n === 1 ? [1, 1] : n === 2 ? [1, 2] : [2, 3]
  const [columnas, filas] = cfg.horizontal ? [largo, corto] : [corto, largo]
  const [w, h] = [ancho / columnas, alto / filas]
  const margen = n === 1 ? 10 : 7
  const figuras: Figura[] = [{ t: 'rect', x: 0, y: 0, w: ancho, h: alto, relleno: '#ffffff' }]

  for (let i = 0; i < n; i++) {
    const x = (i % columnas) * w
    const y = Math.floor(i / columnas) * h
    dibujarMes(figuras, cfg, datos, hoja * n + i + 1, { x: x + margen, y: y + margen, w: w - 2 * margen, h: h - 2 * margen })
  }

  const color = '#8A827C'
  const corte = (tramo: [number, number, number, number]) => figuras.push({ t: 'lineas', tramos: [tramo], color, grosor: 0.25, guion: [2.5, 1.8] })
  const tijera = (x: number, y: number) => {
    figuras.push({ t: 'rect', x: x - 2.6, y: y - 2.6, w: 5.2, h: 5.2, relleno: '#ffffff' })
    figuras.push({ t: 'icono', x: x - 2.2, y: y - 2.2, tam: 4.4, icono: MdContentCut, color })
  }
  for (let c = 1; c < columnas; c++) corte([c * w, 0, c * w, alto])
  for (let f = 1; f < filas; f++) corte([0, f * h, ancho, f * h])
  for (let c = 1; c < columnas; c++) tijera(c * w, 9)
  for (let f = 1; f < filas; f++) tijera(9, f * h)

  return { ancho, alto, figuras: filtrar(figuras, cfg) }
}
