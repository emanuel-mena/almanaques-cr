import { renderToStaticMarkup } from 'react-dom/server'
import { expect, it } from 'vitest'
import { piezasDe } from '../almanaque/icono'
import { iconoDesdeSVG } from './desdeSVG'

it('lee figuras, grupos y transformaciones', () => {
  const piezas = piezasDe(iconoDesdeSVG(`<?xml version="1.0"?>
    <!-- <path d="M9 9"/> -->
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48">
      <g transform="translate(2 4)"><path fill-rule='evenodd' d="M0 0H10V10Z"/></g>
      <rect width="48" height="24"/>
    </svg>`))
  expect(piezas).toEqual([
    { d: 'M1 2H6V7Z', linea: 0, parImpar: true },
    { d: 'M0 0H24V12H0V0Z', linea: 0, parImpar: false },
  ])
})

it('entiende los archivos de Inkscape', () => {
  const icono = iconoDesdeSVG(`<svg width="24mm" height="24mm" inkscape:version="1.3">
      <defs id="defs1"><path d="M1 1H2"/></defs>
      <sodipodi:namedview id="base"><inkscape:grid id="g"/></sodipodi:namedview>
      <g style="display:none"><path d="M3 3H4"/></g>
      <g id="capa1"><path style="fill:none;stroke:#ff0000;stroke-width:2" d="M5 5H9" id="p1" /></g>
    </svg>`)
  expect(piezasDe(icono)).toEqual([{ d: 'M5 5H9', linea: 2, parImpar: false }])
  // En el panel toma el color de alrededor, no el del archivo.
  const html = renderToStaticMarkup(icono({}))
  expect(html).toContain('viewBox="0 0 24 24"')
  expect(html).toContain('<path d="M5 5H9" fill="none" stroke="currentColor" stroke-width="2"></path>')
  expect(html).not.toContain('#ff0000')
})

it('un SVG sin contorno se ve sin contorno', () => {
  const html = renderToStaticMarkup(iconoDesdeSVG('<svg viewBox="0 0 24 24"><path d="M0 0H9V9Z"/></svg>')({}))
  expect(html).toContain('stroke="none"')
})

it('avisa si el archivo no sirve', () => {
  expect(() => iconoDesdeSVG('hola')).toThrow('no es un SVG')
  expect(() => iconoDesdeSVG('<svg><path d="M0 0H9"/></svg>')).toThrow('viewBox')
})
