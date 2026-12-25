import { Children, isValidElement, type ReactElement, type ReactNode } from 'react'
import type { IconType } from 'react-icons'
import svgpath from 'svgpath'

/** Un trazo del icono, ya llevado a una cuadrícula de 24×24. */
export interface Pieza {
  d: string
  /** Grosor de la línea; 0 = figura rellena. */
  linea: number
  parImpar: boolean
}

type Atributos = Record<string, string | number | undefined> & { children?: ReactNode }

const guardados = new WeakMap<IconType, Pieza[]>()

/**
 * Saca los trazos de un icono de React Icons, para dibujarlo igual en la vista
 * previa y en el PDF. Sirve con cualquier colección, rellena o de líneas.
 */
export function piezasDe(icono: IconType): Pieza[] {
  let piezas = guardados.get(icono)
  if (!piezas) guardados.set(icono, (piezas = extraer(icono)))
  return piezas
}

function extraer(icono: IconType): Pieza[] {
  const { attr, children } = (icono({}) as ReactElement<{ attr: Atributos; children: ReactNode }>).props
  const [x, y, w, h] = String(attr.viewBox).split(/[\s,]+/).map(Number)
  const escala = 24 / Math.max(w, h)
  const piezas: Pieza[] = []

  const recorrer = (nodos: ReactNode, heredado: Atributos, giros: string[]) =>
    Children.forEach(nodos, (nodo) => {
      if (!isValidElement<Atributos>(nodo)) return
      const { children: hijos, ...propios } = nodo.props
      const a = { ...heredado, ...propios }
      const transformar = propios.transform ? [...giros, String(propios.transform)] : giros
      if (nodo.type === 'g') return recorrer(hijos, a, transformar)
      const forma = formaDe(String(nodo.type), a)
      // Los fondos semitransparentes (iconos "duotone") no se dibujan: taparían el resto.
      if (!forma || Number(a.opacity ?? 1) < 0.5) return
      const d = transformar
        .reduceRight((p, t) => p.transform(t), svgpath(forma))
        .translate(-x + (Math.max(w, h) - w) / 2, -y + (Math.max(w, h) - h) / 2)
        .scale(escala).abs().round(3).toString()
      if (a.fill !== 'none') piezas.push({ d, linea: 0, parImpar: a.fillRule === 'evenodd' })
      const linea = a.stroke && a.stroke !== 'none' ? parseFloat(String(a.strokeWidth ?? 1)) * escala : 0
      if (linea) piezas.push({ d, linea, parImpar: false })
    })

  recorrer(children, { ...attr, children: undefined }, [])
  if (!piezas.length) throw new Error('Este icono no se puede dibujar en el almanaque; elija otro.')
  return piezas
}

/** Convierte cualquier figura SVG en un trazado. */
function formaDe(tipo: string, a: Atributos): string | null {
  const n = (clave: string) => Number(a[clave] ?? 0)
  switch (tipo) {
    case 'path': return a.d ? String(a.d) : null
    case 'circle':
    case 'ellipse': {
      const rx = tipo === 'circle' ? n('r') : n('rx')
      const ry = tipo === 'circle' ? n('r') : n('ry')
      return `M${n('cx') - rx} ${n('cy')}a${rx} ${ry} 0 1 0 ${2 * rx} 0a${rx} ${ry} 0 1 0 ${-2 * rx} 0Z`
    }
    case 'rect': {
      const [w, h] = [n('width'), n('height')]
      const r = Math.min(Number(a.rx ?? a.ry ?? 0), w / 2, h / 2)
      const esquina = (x: number, y: number) => (r ? `a${r} ${r} 0 0 1 ${x} ${y}` : '')
      return `M${n('x') + r} ${n('y')}h${w - 2 * r}${esquina(r, r)}v${h - 2 * r}${esquina(-r, r)}h${2 * r - w}${esquina(-r, -r)}v${2 * r - h}${esquina(r, -r)}Z`
    }
    case 'line': return `M${n('x1')} ${n('y1')}L${n('x2')} ${n('y2')}`
    case 'polyline':
    case 'polygon': return a.points ? `M${a.points}${tipo === 'polygon' ? 'Z' : ''}` : null
    default: return null
  }
}
