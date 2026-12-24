import { crearDia, partesDe, type Dia } from './dias'

/** Domingo de Resurrección (algoritmo gregoriano de Meeus/Jones/Butcher). */
export function pascua(anio: number): Dia {
  const a = anio % 19
  const b = Math.floor(anio / 100)
  const c = anio % 100
  const d = Math.floor(b / 4)
  const e = b % 4
  const g = Math.floor((8 * b + 13) / 25)
  const h = (19 * a + b - d - g + 15) % 30
  const i = Math.floor(c / 4)
  const k = c % 4
  const l = (32 + 2 * e + 2 * i - h - k) % 7
  const m = Math.floor((a + 11 * h + 22 * l) / 451)
  const n = h + l - 7 * m + 114
  return crearDia(anio, Math.floor(n / 31), (n % 31) + 1)
}

// ---------------------------------------------------------------- Hebreo

/** Los meses van en el orden del año civil. "adar" es Adar II en años bisiestos. */
export const MESES_HEBREOS = [
  'tishrei', 'jeshvan', 'kislev', 'tevet', 'shevat', 'adar1',
  'adar', 'nisan', 'iyar', 'sivan', 'tamuz', 'av', 'elul',
] as const
export type MesHebreo = (typeof MESES_HEBREOS)[number]

const EPOCA_HEBREA = -1_373_427 - 719_163

function diasHastaMolad(anio: number) {
  const meses = Math.floor((235 * anio - 234) / 19)
  const dia = 29 * meses + Math.floor((12_084 + 13_753 * meses) / 25_920)
  return (3 * (dia + 1)) % 7 < 3 ? dia + 1 : dia
}

function anioNuevoHebreo(anio: number): Dia {
  const [antes, este, despues] = [anio - 1, anio, anio + 1].map(diasHastaMolad)
  const correccion = despues - este === 356 ? 2 : este - antes === 382 ? 1 : 0
  return EPOCA_HEBREA + este + correccion
}

export function hebreo(anioHebreo: number, mes: MesHebreo, dia: number): Dia {
  const inicio = anioNuevoHebreo(anioHebreo)
  const largo = anioNuevoHebreo(anioHebreo + 1) - inicio
  const bisiesto = largo > 380
  const largos = [
    30, largo % 10 === 5 ? 30 : 29, largo % 10 === 3 ? 29 : 30, 29, 30,
    bisiesto ? 30 : 0, 29, 30, 29, 30, 29, 30, 29,
  ]
  const previos = largos.slice(0, MESES_HEBREOS.indexOf(mes)).reduce((s, n) => s + n, 0)
  return inicio + previos + dia - 1
}

/** Todas las veces que cae una fecha hebrea dentro de un año gregoriano. */
export const hebreoEnAnio = (anio: number, mes: MesHebreo, dia: number): Dia[] =>
  [anio + 3760, anio + 3761].map((h) => hebreo(h, mes, dia)).filter((d) => partesDe(d).anio === anio)

// ---------------------------------------------------------------- Islámico

const formatoIslamico = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn', {
  month: 'numeric', day: 'numeric', timeZone: 'UTC',
})

interface InicioDeMes { inicio: Dia; mes: number }
const mesesPorAnio = new Map<number, InicioDeMes[]>()

/** Inicios de mes islámicos (calendario Umm al-Qura), desde un mes antes hasta un mes después del año. */
function mesesIslamicos(anio: number): InicioDeMes[] {
  const guardado = mesesPorAnio.get(anio)
  if (guardado) return guardado
  const lista: InicioDeMes[] = []
  for (let d = crearDia(anio, 1, 1) - 32; d <= crearDia(anio + 1, 2, 5); d++) {
    const partes = formatoIslamico.formatToParts(d * 86_400_000)
    const valor = (tipo: string) => Number(partes.find((p) => p.type === tipo)?.value)
    if (valor('day') === 1) lista.push({ inicio: d, mes: valor('month') })
  }
  mesesPorAnio.set(anio, lista)
  return lista
}

/** Una fecha islámica puede caer dos veces en un mismo año gregoriano. */
export const islamicoEnAnio = (anio: number, mes: number, dia: number): Dia[] =>
  mesesIslamicos(anio)
    .filter((m) => m.mes === mes)
    .map((m) => m.inicio + dia - 1)
    .filter((d) => partesDe(d).anio === anio)

// ---------------------------------------------------------------- Sumar meses

export type Calendario = 'gregoriano' | 'hebreo' | 'islamico'

/** Mismo día, un mes después, según el calendario indicado. */
export function mesSiguiente(dia: Dia, calendario: Calendario): Dia {
  const { anio, mes, dia: d } = partesDe(dia)
  if (calendario === 'gregoriano') return crearDia(anio, mes + 1, d)
  if (calendario === 'islamico') {
    const meses = mesesIslamicos(anio)
    const i = meses.findLastIndex((m) => m.inicio <= dia)
    return meses[i + 1].inicio + (dia - meses[i].inicio)
  }
  const inicios = [anio + 3760, anio + 3761]
    .flatMap((h) => MESES_HEBREOS.map((m) => hebreo(h, m, 1)))
    .filter((d2, i, todos) => todos.indexOf(d2) === i)
  const i = inicios.findLastIndex((x) => x <= dia)
  const siguiente = inicios[i + 1] ?? hebreo(anio + 3762, 'tishrei', 1)
  return siguiente + (dia - inicios[i])
}
