import { NextMoonQuarter, SearchMoonQuarter } from 'astronomy-engine'
import { crearDia, type Dia } from './dias'

export type FaseLunar = 'nueva' | 'creciente' | 'llena' | 'menguante'
const FASES: FaseLunar[] = ['nueva', 'creciente', 'llena', 'menguante']

export const NOMBRE_FASE: Record<FaseLunar, string> = {
  nueva: 'Luna nueva',
  creciente: 'Cuarto creciente',
  llena: 'Luna llena',
  menguante: 'Cuarto menguante',
}

/** Costa Rica está todo el año en UTC-6. */
const DESFASE_CR = -6 * 3_600_000

/** Las cuatro fases principales del año, en el día que ocurren en hora de Costa Rica. */
export function fasesDelAnio(anio: number): Map<Dia, FaseLunar> {
  const fases = new Map<Dia, FaseLunar>()
  const fin = crearDia(anio + 1, 1, 1)
  let cuarto = SearchMoonQuarter(new Date(Date.UTC(anio, 0, 1) - DESFASE_CR))
  for (;;) {
    const dia = Math.floor((cuarto.time.date.getTime() + DESFASE_CR) / 86_400_000)
    if (dia >= fin) return fases
    fases.set(dia, FASES[cuarto.quarter])
    cuarto = NextMoonQuarter(cuarto)
  }
}
