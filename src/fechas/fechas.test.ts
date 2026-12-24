import { describe, expect, it } from 'vitest'
import { CONJUNTOS } from '../celebraciones'
import { calcularCelebraciones, fechasDe } from '../celebraciones/calcular'
import { crearDia, numeroDeSemana, partesDe } from './dias'
import { fasesDelAnio } from './lunas'

const iso = (d: number) => {
  const p = partesDe(d)
  return `${p.anio}-${String(p.mes).padStart(2, '0')}-${String(p.dia).padStart(2, '0')}`
}
/** [inicio, fin] de cada vez que ocurre una celebración en el año. */
function buscar(anio: number, id: string) {
  const c = calcularCelebraciones(anio, CONJUNTOS)
  const todos = new Set([...c.franjas, ...[...c.porDia.values()].flat()].filter((e) => e.id === id))
  return [...todos].filter((e) => partesDe(e.inicio).anio === anio).map((e) => [iso(e.inicio), iso(e.fin)])
}
const un = (d: string) => [[d, d]]

describe('fechas conocidas', () => {
  it('Pascua y fechas que dependen de ella', () => {
    expect(buscar(2024, 'resurreccion')).toEqual(un('2024-03-31'))
    expect(buscar(2025, 'resurreccion')).toEqual(un('2025-04-20'))
    expect(buscar(2026, 'ceniza')).toEqual(un('2026-02-18'))
    expect(buscar(2027, 'jueves-santo')).toEqual(un('2027-03-25'))
    expect(buscar(2027, 'semana-santa')).toEqual([['2027-03-21', '2027-03-28']])
    expect(buscar(2038, 'resurreccion')).toEqual(un('2038-04-25'))
  })
  it('fechas por día de la semana', () => {
    expect(buscar(2026, 'padre')).toEqual(un('2026-06-21'))
    expect(buscar(2026, 'boyero')).toEqual(un('2026-03-08'))
    expect(iso(fechasDe({ tipo: 'diaDeSemana', mes: 5, semana: 1, n: -1 }, 2026)[0])).toBe('2026-05-25')
    expect(buscar(2026, 'adviento')).toEqual([['2026-11-29', '2026-12-24']])
    expect(buscar(2023, 'adviento')).toEqual([['2023-12-03', '2023-12-24']])
  })
  it('celebraciones judías', () => {
    expect(buscar(2024, 'januca')).toEqual([['2024-12-26', '2025-01-02']])
    expect(buscar(2025, 'januca')).toEqual([['2025-12-15', '2025-12-22']])
    expect(buscar(2026, 'januca')).toEqual([['2026-12-05', '2026-12-12']])
    expect(buscar(2024, 'pesaj')).toEqual([['2024-04-23', '2024-04-30']])
    expect(buscar(2024, 'purim')).toEqual(un('2024-03-24')) // año hebreo bisiesto
    expect(buscar(2025, 'purim')).toEqual(un('2025-03-14'))
    expect(buscar(2026, 'rosh-hashana')).toEqual([['2026-09-12', '2026-09-13']])
    expect(buscar(2026, 'yom-kipur')).toEqual(un('2026-09-21'))
    expect(buscar(2025, 'tisha-beav')).toEqual(un('2025-08-03'))
    expect(buscar(2022, 'tisha-beav')).toEqual(un('2022-08-07')) // pasado de sábado a domingo
  })
  it('celebraciones musulmanas', () => {
    expect(buscar(2025, 'ramadan')).toEqual([['2025-03-01', '2025-03-29']])
    expect(buscar(2026, 'ramadan')).toEqual([['2026-02-18', '2026-03-19']])
    expect(buscar(2025, 'eid-fitr')).toEqual(un('2025-03-30'))
    expect(buscar(2025, 'eid-adha')).toEqual([['2025-06-06', '2025-06-09']])
    expect(buscar(2030, 'ramadan')).toHaveLength(2) // cae dos veces en 2030
  })
  it('una franja que cruza el año aparece también en enero', () => {
    const c = calcularCelebraciones(2025, CONJUNTOS)
    expect(c.franjas.some((f) => f.id === 'januca' && iso(f.fin) === '2025-01-02')).toBe(true)
  })
  it('no repite celebraciones compartidas y ajusta solo las musulmanas', () => {
    const c = calcularCelebraciones(2027, CONJUNTOS, 1)
    expect(c.porDia.get(crearDia(2027, 3, 26))!.filter((e) => e.id === 'viernes-santo')).toHaveLength(1)
    expect(c.franjas.filter((f) => f.id === 'semana-santa')).toHaveLength(1)
  })
  it('hay 12 feriados cada año', () => {
    for (let a = 1900; a <= 2100; a++) {
      const c = calcularCelebraciones(a, [CONJUNTOS[0]])
      const n = [...c.porDia].filter(([d]) => partesDe(d).anio === a).reduce((s, [, e]) => s + e.length, 0)
      expect(n).toBe(12)
    }
  })
})

describe('lunas y semanas', () => {
  it('fases en hora de Costa Rica', () => {
    const f = fasesDelAnio(2025)
    expect(f.get(crearDia(2025, 3, 14))).toBe('llena') // eclipse del 14 de marzo
    expect(f.get(crearDia(2025, 9, 21))).toBe('nueva') // eclipse del 21 de setiembre
    // Llena el 13/01/2025 22:27 UTC = 16:27 en CR; nueva el 29/01 12:36 UTC
    expect(f.get(crearDia(2025, 1, 13))).toBe('llena')
    expect(f.get(crearDia(2025, 1, 29))).toBe('nueva')
    // Nueva el 27/05/2025 03:02 UTC = 26 de mayo por la noche en CR
    expect(f.get(crearDia(2025, 5, 26))).toBe('nueva')
    expect(f.size).toBeGreaterThanOrEqual(48)
  })
  it('número de semana', () => {
    expect(numeroDeSemana(crearDia(2027, 1, 1), 'lunes')).toBe(53)
    expect(numeroDeSemana(crearDia(2027, 1, 4), 'lunes')).toBe(1)
    expect(numeroDeSemana(crearDia(2027, 1, 1), 'domingo')).toBe(1)
    expect(numeroDeSemana(crearDia(2027, 1, 3), 'domingo')).toBe(2)
    expect(numeroDeSemana(crearDia(2025, 12, 29), 'lunes')).toBe(1)
  })
})
