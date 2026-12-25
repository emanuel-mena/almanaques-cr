import { memo } from 'react'
import { piezasDe } from '../almanaque/icono'
import type { Escena, Figura, Fuente } from '../almanaque/escena'

const LETRA: Record<Fuente, { fontFamily: string; fontWeight: number }> = {
  titulo: { fontFamily: 'Caprasimo', fontWeight: 400 },
  normal: { fontFamily: 'Atkinson Hyperlegible', fontWeight: 400 },
  negrita: { fontFamily: 'Atkinson Hyperlegible', fontWeight: 700 },
}

function Dibujo({ f }: { f: Figura }) {
  switch (f.t) {
    case 'rect':
      return <rect x={f.x} y={f.y} width={f.w} height={f.h} rx={f.r} fill={f.relleno ?? 'none'} stroke={f.borde} strokeWidth={f.grosor} />
    case 'poligono':
      return <path d={`M${f.puntos.map((p) => p.join(' ')).join('L')}Z`} fill={f.relleno} />
    case 'circulo':
      return <circle cx={f.x} cy={f.y} r={f.r} fill={f.relleno ?? 'none'} stroke={f.borde} strokeWidth={f.grosor} strokeDasharray={f.guion?.join(' ')} />
    case 'lineas':
      return (
        <path
          d={f.tramos.map((t) => `M${t[0]} ${t[1]}L${t[2]} ${t[3]}`).join('')}
          stroke={f.color} strokeWidth={f.grosor} strokeDasharray={f.guion?.join(' ')} strokeLinecap={f.redonda ? 'round' : 'butt'} fill="none"
        />
      )
    case 'texto':
      return (
        <text
          x={f.x} y={f.y} fontSize={f.tam} textAnchor={f.ancla} fill={f.color} {...LETRA[f.fuente]}
          {...(f.halo && { stroke: '#fff', strokeWidth: f.halo, strokeLinejoin: 'round', paintOrder: 'stroke' })}
        >
          {f.texto}
        </text>
      )
    case 'icono': {
      const k = f.tam / 24
      const piezas = piezasDe(f.icono)
      const redondo = { strokeLinejoin: 'round', strokeLinecap: 'round' } as const
      return (
        <g transform={`translate(${f.x} ${f.y}) scale(${k})`} fill="none">
          {f.halo && piezas.map((p, i) => <path key={`h${i}`} d={p.d} stroke="#fff" strokeWidth={p.linea + f.halo! / k} {...redondo} />)}
          {piezas.map((p, i) => (p.linea
            ? <path key={i} d={p.d} stroke={f.color} strokeWidth={p.linea} {...redondo} />
            : <path key={i} d={p.d} fill={f.color} fillRule={p.parImpar ? 'evenodd' : undefined} />))}
        </g>
      )
    }
  }
}

interface Props { escena: Escena; descripcion?: string; className?: string }

export const EscenaSVG = memo(function EscenaSVG({ escena, descripcion, className }: Props) {
  return (
    <svg
      viewBox={`0 0 ${escena.ancho} ${escena.alto}`} className={`hoja ${className ?? ''}`}
      {...(descripcion ? { role: 'img', 'aria-label': descripcion } : { 'aria-hidden': true })}
    >
      {escena.figuras.map((f, i) => <Dibujo key={i} f={f} />)}
    </svg>
  )
})
