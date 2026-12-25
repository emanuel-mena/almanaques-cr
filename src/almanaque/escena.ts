import type { IconType } from 'react-icons'
import anchos from '../assets/fonts/anchos.json'

/**
 * Una escena es una lista de figuras en milímetros. La misma lista se dibuja
 * como SVG en pantalla y como vectores en el PDF, así que siempre coinciden.
 */
export type Fuente = 'titulo' | 'normal' | 'negrita'

export type Figura =
  | { t: 'rect'; x: number; y: number; w: number; h: number; r?: number; relleno?: string; borde?: string; grosor?: number }
  | { t: 'circulo'; x: number; y: number; r: number; relleno?: string; borde?: string; grosor?: number; guion?: number[] }
  | { t: 'lineas'; tramos: [number, number, number, number][]; color: string; grosor: number; guion?: number[]; redonda?: boolean }
  /** `y` es la línea base. `halo` dibuja un borde blanco detrás para leer sobre rayas. */
  | { t: 'texto'; x: number; y: number; tam: number; fuente: Fuente; color: string; texto: string; ancla: 'start' | 'middle' | 'end'; halo?: number }
  /** Cabe en un cuadro de lado `tam`; `x`,`y` es la esquina superior izquierda. */
  | { t: 'icono'; x: number; y: number; tam: number; icono: IconType; color: string; halo?: number }

export interface Escena { ancho: number; alto: number; figuras: Figura[] }

const tablas = anchos as Record<Fuente, Record<string, number>>

export const anchoTexto = (texto: string, fuente: Fuente, tam: number) =>
  [...texto].reduce((s, c) => s + (tablas[fuente][c] ?? 0.55), 0) * tam

/** Parte un texto en renglones que quepan en `max`; null si alguna palabra no cabe. */
export function partirTexto(texto: string, fuente: Fuente, tam: number, max: number): string[] | null {
  const renglones: string[] = []
  let actual = ''
  for (const palabra of texto.split(' ')) {
    if (anchoTexto(palabra, fuente, tam) > max) return null
    const junto = actual ? `${actual} ${palabra}` : palabra
    if (anchoTexto(junto, fuente, tam) <= max) actual = junto
    else {
      renglones.push(actual)
      actual = palabra
    }
  }
  return [...renglones, actual]
}

export function recortar(texto: string, fuente: Fuente, tam: number, max: number) {
  if (anchoTexto(texto, fuente, tam) <= max) return texto
  let t = texto
  while (t && anchoTexto(t + '.', fuente, tam) > max) t = t.slice(0, -1).trimEnd()
  return t ? t + '.' : ''
}

/** Rayas diagonales recortadas a un rectángulo. Se alinean entre rectángulos vecinos. */
export function rayas(x: number, y: number, w: number, h: number, paso: number) {
  const tramos: [number, number, number, number][] = []
  const salto = paso * Math.SQRT2
  for (let c = Math.ceil((x + y) / salto) * salto; c < x + y + w + h; c += salto) {
    const x1 = Math.max(x, c - (y + h))
    const x2 = Math.min(x + w, c - y)
    if (x2 - x1 > 0.05) tramos.push([x1, c - x1, x2, c - x2])
  }
  return tramos
}
