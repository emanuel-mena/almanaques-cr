import { CONJUNTOS } from '../celebraciones'
import type { InicioSemana } from '../fechas/dias'

export type Estilo = 'color' | 'color-reducido' | 'bn' | 'bn-reducido'
export type MesesPorHoja = 1 | 2 | 6
/** Semana contada dentro del mes, dentro del año, o las dos. */
export type NumeroSemana = 'mes' | 'anio' | 'ambos'
export type Papel = 'carta' | 'oficio' | 'legal' | 'a4'

export interface Config {
  anio: number
  estilo: Estilo
  colorNormal: string
  /** Color de cada conjunto de celebraciones, por id. */
  colores: Record<string, string>
  activos: Record<string, boolean>
  /** Corrección en días para celebraciones que dependen de ver la luna. */
  ajusteLuna: number
  guias: { activas: boolean; metodo: 'grapas' | 'huecos' | 'goma' | 'sin-guia'; cantidad: number }
  mostrarAnio: boolean
  mostrarVecinos: boolean
  mostrarSemanas: boolean
  numeroSemana: NumeroSemana
  mostrarLunas: boolean
  inicioSemana: InicioSemana
  mesesPorHoja: MesesPorHoja
  papel: Papel
  horizontal: boolean
}

export const ANIO_MIN = 1900
export const ANIO_MAX = 2100
export const MAX_GUIAS = 6
export const COLOR_NORMAL = '#2C6FB3'

export const PAPELES: Record<Papel, { nombre: string; ancho: number; alto: number }> = {
  carta: { nombre: 'Carta (21,6 × 27,9 cm)', ancho: 215.9, alto: 279.4 },
  oficio: { nombre: 'Oficio (21,6 × 33 cm)', ancho: 215.9, alto: 330.2 },
  legal: { nombre: 'Legal (21,6 × 35,6 cm)', ancho: 215.9, alto: 355.6 },
  a4: { nombre: 'A4 (21 × 29,7 cm)', ancho: 210, alto: 297 },
}

export const coloresIniciales = () => Object.fromEntries(CONJUNTOS.map((c) => [c.id, c.color]))

export function configInicial(hoy = new Date()): Config {
  return {
    // Al final del año lo usual es preparar el almanaque del siguiente.
    anio: hoy.getFullYear() + (hoy.getMonth() >= 8 ? 1 : 0),
    estilo: 'color',
    colorNormal: COLOR_NORMAL,
    colores: coloresIniciales(),
    activos: Object.fromEntries(CONJUNTOS.map((c) => [c.id, c.activoAlInicio])),
    ajusteLuna: 0,
    guias: { activas: true, metodo: 'grapas', cantidad: 2 },
    mostrarAnio: true,
    mostrarVecinos: true,
    mostrarSemanas: false,
    numeroSemana: 'mes',
    mostrarLunas: true,
    inicioSemana: 'lunes',
    mesesPorHoja: 1,
    papel: 'carta',
    horizontal: false,
  }
}

const CLAVE = 'almanaques-cr'

export function cargarConfig(): Config {
  const inicial = configInicial()
  try {
    const g = JSON.parse(localStorage.getItem(CLAVE) ?? '{}') as Partial<Config>
    // El año no se recuerda: así cada temporada se propone el que corresponde.
    return {
      ...inicial, ...g,
      anio: inicial.anio,
      colores: { ...inicial.colores, ...g.colores },
      activos: { ...inicial.activos, ...g.activos },
      guias: { ...inicial.guias, ...g.guias },
    }
  } catch {
    return inicial
  }
}

export function guardarConfig(config: Config) {
  try {
    localStorage.setItem(CLAVE, JSON.stringify(config))
  } catch {
    // Sin almacenamiento (modo privado) la página funciona igual, solo no recuerda.
  }
}
