import type { IconType } from 'react-icons'
import { hebreoEnAnio, islamicoEnAnio, mesSiguiente, pascua, type Calendario } from '../fechas/calendarios'
import { crearDia, enesimoDiaDeSemana, partesDe, type Dia } from '../fechas/dias'
import type { Celebracion, Conjunto, Duracion, Regla } from './tipos'

export interface Evento {
  id: string
  nombre: string
  icono: IconType
  conjunto: string
  inicio: Dia
  /** Último día, incluido. */
  fin: Dia
}

export interface Celebraciones {
  porDia: Map<Dia, Evento[]>
  franjas: Evento[]
}

export function fechasDe(regla: Regla, anio: number): Dia[] {
  switch (regla.tipo) {
    case 'fija': return [crearDia(anio, regla.mes, regla.dia)]
    case 'diaDeSemana': return [enesimoDiaDeSemana(anio, regla.mes, regla.semana, regla.n)]
    case 'pascua': return [pascua(anio) + regla.desfase]
    case 'hebrea': return hebreoEnAnio(anio, regla.mes, regla.dia)
    case 'islamica': return islamicoEnAnio(anio, regla.mes, regla.dia)
    case 'funcion': return regla.calcular(anio)
  }
}

const calendarioDe = (regla: Regla): Calendario =>
  regla.tipo === 'hebrea' ? 'hebreo' : regla.tipo === 'islamica' ? 'islamico' : 'gregoriano'

function finDe(inicio: Dia, duracion: Duracion | undefined, regla: Regla): Dia {
  if (!duracion) return inicio
  if ('dias' in duracion) return inicio + duracion.dias - 1
  if ('semanas' in duracion) return inicio + duracion.semanas * 7 - 1
  if ('meses' in duracion) {
    let fin = inicio
    for (let i = 0; i < duracion.meses; i++) fin = mesSiguiente(fin, calendarioDe(regla))
    return fin - 1
  }
  const { anio } = partesDe(inicio)
  return [anio, anio + 1].flatMap((a) => fechasDe(duracion.hasta, a)).find((d) => d >= inicio) ?? inicio
}

const esFranja = (c: Celebracion, e: Evento) => (c.vista ? c.vista === 'franja' : e.fin - e.inicio >= 2)

/**
 * Celebraciones de los conjuntos dados que tocan el año. Incluye el diciembre
 * anterior y el enero siguiente, para los meses pequeños de los extremos.
 */
export function calcularCelebraciones(anio: number, conjuntos: Conjunto[], ajusteLuna = 0): Celebraciones {
  const desde = crearDia(anio - 1, 12, 1)
  const hasta = crearDia(anio + 1, 1, 31)
  const porDia = new Map<Dia, Evento[]>()
  const franjas: Evento[] = []
  const vistos = new Set<string>()

  for (const conjunto of conjuntos) {
    const idsPrevios = new Set(vistos)
    for (const c of conjunto.celebraciones) {
      if (idsPrevios.has(c.id)) continue
      vistos.add(c.id)
      const ajuste = conjunto.ajustable ? ajusteLuna : 0
      for (const base of [anio - 1, anio, anio + 1].flatMap((a) => fechasDe(c.regla, a))) {
        const inicio = base + ajuste
        const fin = finDe(base, c.duracion, c.regla) + ajuste
        if (fin < desde || inicio > hasta) continue
        const evento: Evento = { id: c.id, nombre: c.nombre, icono: c.icono, conjunto: conjunto.id, inicio, fin }
        if (esFranja(c, evento)) franjas.push(evento)
        else for (let d = inicio; d <= fin; d++) porDia.set(d, [...(porDia.get(d) ?? []), evento])
      }
    }
  }
  return { porDia, franjas }
}
