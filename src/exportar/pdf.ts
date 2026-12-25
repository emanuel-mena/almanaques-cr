import type { jsPDF } from 'jspdf'
import svgpath from 'svgpath'
import titulo from '../assets/fonts/Caprasimo-Regular.ttf?url'
import negrita from '../assets/fonts/AtkinsonHyperlegible-Bold.ttf?url'
import normal from '../assets/fonts/AtkinsonHyperlegible-Regular.ttf?url'
import type { Config } from '../almanaque/config'
import type { Escena, Figura, Fuente } from '../almanaque/escena'
import { piezasDe } from '../almanaque/icono'
import { calcularDatos, cantidadDeHojas, dibujarHoja } from '../almanaque/hojas'

const FUENTES: Record<Fuente, string> = { titulo, normal, negrita }
const PUNTOS_POR_MM = 72 / 25.4

async function enBase64(url: string) {
  const respuesta = await fetch(url)
  if (!respuesta.ok) throw new Error(`No se pudo cargar la letra (${respuesta.status})`)
  const bytes = new Uint8Array(await respuesta.arrayBuffer())
  let texto = ''
  for (let i = 0; i < bytes.length; i += 8192) texto += String.fromCharCode(...bytes.subarray(i, i + 8192))
  return btoa(texto)
}

type Trazo = { op: 'm' | 'l' | 'c' | 'h'; c: number[] }

/** Convierte un trazado SVG a líneas y curvas simples, ya en su lugar. */
function trazosDe(d: string, f: Extract<Figura, { t: 'icono' }>): Trazo[] {
  const trazos: Trazo[] = []
  svgpath(d).scale(f.tam / 24).translate(f.x, f.y).abs().unshort().unarc().iterate((s, _i, x, y) => {
    const n = s.slice(1) as number[]
    switch (s[0]) {
      case 'M': trazos.push({ op: 'm', c: n }); break
      case 'L': trazos.push({ op: 'l', c: n }); break
      case 'H': trazos.push({ op: 'l', c: [n[0], y] }); break
      case 'V': trazos.push({ op: 'l', c: [x, n[0]] }); break
      case 'C': trazos.push({ op: 'c', c: n }); break
      case 'Q': {
        const [a, b, c, d] = n
        trazos.push({ op: 'c', c: [x + (2 / 3) * (a - x), y + (2 / 3) * (b - y), c + (2 / 3) * (a - c), d + (2 / 3) * (b - d), c, d] })
        break
      }
      case 'Z': trazos.push({ op: 'h', c: [] })
    }
  })
  return trazos
}

export function dibujar(doc: jsPDF, f: Figura) {
  const trazo = (color: string, grosor: number, guion: number[] = []) => {
    doc.setDrawColor(color)
    doc.setLineWidth(grosor)
    doc.setLineDashPattern(guion, 0)
  }
  switch (f.t) {
    case 'rect':
    case 'circulo': {
      if (f.relleno) doc.setFillColor(f.relleno)
      if (f.borde) trazo(f.borde, f.grosor ?? 0.2, f.t === 'circulo' ? f.guion : [])
      const modo = f.relleno && f.borde ? 'FD' : f.relleno ? 'F' : 'S'
      if (f.t === 'circulo') doc.circle(f.x, f.y, f.r, modo)
      else if (f.r) doc.roundedRect(f.x, f.y, f.w, f.h, f.r, f.r, modo)
      else doc.rect(f.x, f.y, f.w, f.h, modo)
      break
    }
    case 'poligono':
      doc.setFillColor(f.relleno)
      doc.path([...f.puntos.map((c, i): Trazo => ({ op: i ? 'l' : 'm', c })), { op: 'h', c: [] }])
      doc.fill()
      break
    case 'lineas':
      trazo(f.color, f.grosor, f.guion)
      doc.setLineCap(f.redonda ? 'round' : 'butt')
      doc.path(f.tramos.flatMap(([a, b, c, d]) => [{ op: 'm', c: [a, b] }, { op: 'l', c: [c, d] }]))
      doc.stroke()
      break
    case 'texto':
      doc.setFont(f.fuente)
      doc.setFontSize(f.tam * PUNTOS_POR_MM)
      if (f.halo) {
        trazo('#ffffff', f.halo)
        doc.setLineJoin('round')
        doc.text(f.texto, f.x, f.y, { align: ALINEAR[f.ancla], renderingMode: 'stroke' })
      }
      doc.setTextColor(f.color)
      doc.text(f.texto, f.x, f.y, { align: ALINEAR[f.ancla], renderingMode: 'fill' })
      break
    case 'icono': {
      const piezas = piezasDe(f.icono).map((p) => ({ ...p, trazos: trazosDe(p.d, f), grosor: (p.linea * f.tam) / 24 }))
      const linea = (trazos: Trazo[], color: string, grosor: number) => {
        trazo(color, grosor)
        doc.setLineJoin('round')
        doc.setLineCap('round')
        doc.path(trazos)
        doc.stroke()
      }
      if (f.halo) for (const p of piezas) linea(p.trazos, '#ffffff', p.grosor + f.halo)
      doc.setFillColor(f.color)
      for (const p of piezas) {
        if (p.linea) linea(p.trazos, f.color, p.grosor)
        else {
          doc.path(p.trazos)
          if (p.parImpar) doc.fillEvenOdd()
          else doc.fill()
        }
      }
    }
  }
}
const ALINEAR = { start: 'left', middle: 'center', end: 'right' } as const

/** Crea el PDF completo. `avance` recibe cuántas hojas van listas. */
export async function crearPDF(cfg: Config, avance?: (hojas: number) => void): Promise<jsPDF> {
  const { jsPDF } = await import('jspdf')
  const datos = calcularDatos(cfg)
  const hojas = cantidadDeHojas(cfg)
  const formato = ({ ancho, alto }: Escena) => ({
    format: [ancho, alto] as [number, number],
    orientation: ancho > alto ? ('landscape' as const) : ('portrait' as const),
  })

  const primera = dibujarHoja(cfg, datos, 0)
  const doc = new jsPDF({ unit: 'mm', compress: true, ...formato(primera) })
  doc.setProperties({ title: `Almanaque ${cfg.anio}`, creator: 'Almanaques CR' })
  doc.setLanguage('es')
  for (const [nombre, url] of Object.entries(FUENTES)) {
    doc.addFileToVFS(`${nombre}.ttf`, await enBase64(url))
    doc.addFont(`${nombre}.ttf`, nombre, 'normal')
  }
  for (let i = 0; i < hojas; i++) {
    const escena = i ? dibujarHoja(cfg, datos, i) : primera
    if (i) doc.addPage([escena.ancho, escena.alto], formato(escena).orientation)
    for (const f of escena.figuras) dibujar(doc, f)
    avance?.(i + 1)
    await new Promise((listo) => setTimeout(listo)) // deja respirar a la pantalla
  }
  return doc
}

export async function descargarPDF(cfg: Config, avance?: (hojas: number) => void) {
  const doc = await crearPDF(cfg, avance)
  doc.save(`almanaque-${cfg.anio}.pdf`)
}
