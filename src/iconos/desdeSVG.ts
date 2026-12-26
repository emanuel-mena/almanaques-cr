import { GenIcon, type IconTree, type IconType } from 'react-icons'

const FIGURAS = new Set(['g', 'path', 'circle', 'ellipse', 'rect', 'line', 'polyline', 'polygon'])
const ATRIBUTOS = /^(viewBox|d|points|transform|c?[xy][12]?|r[xy]?|width|height|display|opacity|fill(-rule)?|stroke(-(width|linecap|linejoin))?)$/
const ETIQUETA = /<!--[\s\S]*?-->|<(\/?)([\w:-]+)((?:\s+[\w:-]+\s*=\s*(?:"[^"]*"|'[^']*'))*)\s*(\/?)>/g

/**
 * Convierte el texto de un archivo .svg en un icono igual a los de React Icons,
 * para usarlo en cualquier lugar donde se acepte uno de ellos.
 *
 * El color lo pone el almanaque: del archivo solo se respeta qué va relleno y
 * qué no. Lo que no sea una figura (textos, imágenes, `defs`…) se ignora.
 */
export function iconoDesdeSVG(texto: string): IconType {
  let svg: IconTree | undefined
  const abiertas: IconTree[] = []
  for (const [, cierre, tag, atributos, vacia] of texto.matchAll(ETIQUETA)) {
    if (!tag) continue // un comentario
    if (cierre) {
      abiertas.pop()
      continue
    }
    const nodo: IconTree = { tag, attr: leerAtributos(atributos), child: [] }
    if (tag === 'svg') svg ??= nodo
    // Lo que se ignora no se cuelga de nadie, y así se lleva también lo que tenga adentro.
    else if (FIGURAS.has(tag) && nodo.attr.display !== 'none') abiertas.at(-1)?.child.push(nodo)
    if (!vacia) abiertas.push(nodo)
  }

  if (!svg) throw new Error('El archivo no es un SVG.')
  const { width, height, viewBox = `0 0 ${parseFloat(width)} ${parseFloat(height)}`, ...resto } = svg.attr
  if (viewBox.includes('NaN')) throw new Error('Al SVG le falta el viewBox.')
  // React Icons pone un contorno por defecto; un SVG normal no lo lleva.
  return GenIcon({ ...svg, attr: { stroke: 'none', strokeWidth: '1', ...resto, viewBox } })
}

function leerAtributos(texto: string) {
  const pares = [...texto.matchAll(/([\w:-]+)\s*=\s*(["'])(.*?)\2/gs)].map(([, clave, , valor]) => [clave, valor])
  // Inkscape guarda los colores en style="fill:none;stroke:#000", que manda sobre lo demás.
  const estilo = pares.find(([clave]) => clave === 'style')?.[1] ?? ''
  for (const regla of estilo.split(';')) pares.push(regla.split(':').map((s) => s.trim()))

  const attr: Record<string, string> = {}
  for (const [clave, valor] of pares) {
    if (!ATRIBUTOS.test(clave)) continue
    const esColor = clave === 'fill' || clave === 'stroke'
    const enReact = clave.replace(/-(\w)/g, (_, letra: string) => letra.toUpperCase())
    attr[enReact] = !esColor ? valor : valor === 'none' || valor === 'transparent' ? 'none' : 'currentColor'
  }
  return attr
}
