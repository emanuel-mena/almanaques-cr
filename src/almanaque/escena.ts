import type { IconType } from 'react-icons'
import anchos from '../assets/fonts/anchos.json'

/**
 * Una escena es una lista de figuras en milímetros. La misma lista se dibuja
 * como SVG en pantalla y como vectores en el PDF, así que siempre coinciden.
 */
export type Fuente = 'titulo' | 'normal' | 'negrita'

export type Figura =
  | { t: 'rect'; x: number; y: number; w: number; h: number; r?: number; relleno?: string; borde?: string; grosor?: number }
  | { t: 'poligono'; puntos: Punto[]; relleno: string }
  | { t: 'circulo'; x: number; y: number; r: number; relleno?: string; borde?: string; grosor?: number; guion?: number[] }
  | { t: 'lineas'; tramos: [number, number, number, number][]; color: string; grosor: number; guion?: number[]; redonda?: boolean }
  /** `y` es la línea base. `halo` dibuja un borde blanco detrás para leer sobre rayas. */
  | { t: 'texto'; x: number; y: number; tam: number; fuente: Fuente; color: string; texto: string; ancla: 'start' | 'middle' | 'end'; halo?: number }
  /** Cabe en un cuadro de lado `tam`; `x`,`y` es la esquina superior izquierda. */
  | { t: 'icono'; x: number; y: number; tam: number; icono: IconType; color: string; halo?: number }

export type Punto = [number, number]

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

/** Contorno de un rectángulo de esquinas redondeadas, como polígono. */
export function contornoRedondeado(x: number, y: number, w: number, h: number, r: number): Punto[] {
  const esquinas: [number, number, number][] = [[x + w - r, y + r, -90], [x + w - r, y + h - r, 0], [x + r, y + h - r, 90], [x + r, y + r, 180]]
  return esquinas.flatMap(([cx, cy, desde]) => [0, 22.5, 45, 67.5, 90].map((g): Punto => {
    const a = ((desde + g) * Math.PI) / 180
    return [cx + r * Math.cos(a), cy + r * Math.sin(a)]
  }))
}

/** La parte de un polígono convexo donde a·x + b·y <= c. */
export function cortar(puntos: Punto[], a: number, b: number, c: number): Punto[] {
  const lado = ([x, y]: Punto) => a * x + b * y - c
  return puntos.flatMap((p, i) => {
    const q = puntos[(i + 1) % puntos.length]
    const [u, v] = [lado(p), lado(q)]
    const salida: Punto[] = u <= 0 ? [p] : []
    if (u * v < 0) salida.push([p[0] + ((q[0] - p[0]) * u) / (u - v), p[1] + ((q[1] - p[1]) * u) / (u - v)])
    return salida
  })
}

/** Rayas diagonales recortadas a un polígono convexo (con los puntos en sentido horario en pantalla). */
export function rayasEnPoligono(puntos: Punto[], paso: number) {
  const xs = puntos.map((p) => p[0])
  const ys = puntos.map((p) => p[1])
  const [x, y] = [Math.min(...xs), Math.min(...ys)]
  return rayas(x, y, Math.max(...xs) - x, Math.max(...ys) - y, paso).flatMap((tramo) => {
    let extremos: Punto[] = [[tramo[0], tramo[1]], [tramo[2], tramo[3]]]
    puntos.forEach((p, i) => {
      const q = puntos[(i + 1) % puntos.length]
      const [a, b] = [q[1] - p[1], p[0] - q[0]]
      if (extremos.length === 2) extremos = recortarTramo(extremos, a, b, a * p[0] + b * p[1])
    })
    return extremos.length === 2 ? [[...extremos[0], ...extremos[1]] as [number, number, number, number]] : []
  })
}

function recortarTramo([p, q]: Punto[], a: number, b: number, c: number): Punto[] {
  const [u, v] = [a * p[0] + b * p[1] - c, a * q[0] + b * q[1] - c]
  if (u > 0 && v > 0) return []
  const cruce = (): Punto => [p[0] + ((q[0] - p[0]) * u) / (u - v), p[1] + ((q[1] - p[1]) * u) / (u - v)]
  return [u > 0 ? cruce() : p, v > 0 ? cruce() : q]
}
