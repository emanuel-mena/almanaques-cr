import { FiSun } from 'react-icons/fi'
import { MdChurch } from 'react-icons/md'
import { PiCowDuotone } from 'react-icons/pi'
import { expect, it } from 'vitest'
import { CONJUNTOS } from '../celebraciones'
import { piezasDe } from './icono'

it('todos los iconos de las celebraciones se pueden dibujar', () => {
  for (const c of CONJUNTOS) {
    for (const icono of [c.icono, ...c.celebraciones.map((x) => x.icono)]) {
      for (const p of piezasDe(icono)) expect(p.d).toMatch(/^M[^a-z]*[\d.]/i)
    }
  }
})

it('entiende iconos de líneas, con fondo invisible y de dos tonos', () => {
  const sol = piezasDe(FiSun) // un círculo y ocho rayos, sin relleno
  expect(sol).toHaveLength(9)
  expect(sol.every((p) => p.linea === 2)).toBe(true)
  expect(piezasDe(MdChurch).every((p) => p.d !== 'M0 0H24V24H0Z')).toBe(true)
  expect(piezasDe(PiCowDuotone)).toHaveLength(1)
})
