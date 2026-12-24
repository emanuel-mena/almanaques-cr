/**
 * Un "Dia" es un número entero: días transcurridos desde el 1 de enero de 1970.
 * Al no usar horas evitamos cualquier problema de zona horaria.
 */
export type Dia = number

const MS_POR_DIA = 86_400_000

/** `mes` va de 1 a 12. Acepta meses fuera de rango (13 = enero siguiente). */
export const crearDia = (anio: number, mes: number, dia: number): Dia =>
  Math.round(Date.UTC(anio, mes - 1, dia) / MS_POR_DIA)

export function partesDe(dia: Dia) {
  const f = new Date(dia * MS_POR_DIA)
  return { anio: f.getUTCFullYear(), mes: f.getUTCMonth() + 1, dia: f.getUTCDate() }
}

/** 0 = domingo … 6 = sábado */
export const diaDeSemana = (dia: Dia) => (((dia + 4) % 7) + 7) % 7

export const diasDelMes = (anio: number, mes: number) => crearDia(anio, mes + 1, 1) - crearDia(anio, mes, 1)

/** `n` positivo cuenta desde el inicio del mes; negativo, desde el final (-1 = último). */
export function enesimoDiaDeSemana(anio: number, mes: number, semana: number, n: number): Dia {
  if (n > 0) {
    const primero = crearDia(anio, mes, 1)
    return primero + ((semana - diaDeSemana(primero) + 7) % 7) + (n - 1) * 7
  }
  const ultimo = crearDia(anio, mes + 1, 0)
  return ultimo - ((diaDeSemana(ultimo) - semana + 7) % 7) + (n + 1) * 7
}

export type InicioSemana = 'lunes' | 'domingo'

/** Columna (0-6) que ocupa un día según con qué día empieza la semana. */
export const columnaDe = (dia: Dia, inicio: InicioSemana) => (diaDeSemana(dia) + (inicio === 'lunes' ? 6 : 0)) % 7

/**
 * Número de semana. Si empieza en lunes usa la norma ISO 8601 (la semana 1 es la
 * del primer jueves); si empieza en domingo, la semana 1 es la del 1 de enero.
 */
export function numeroDeSemana(dia: Dia, inicio: InicioSemana): number {
  const primero = dia - columnaDe(dia, inicio)
  const { anio } = partesDe(primero + (inicio === 'lunes' ? 3 : 6))
  const enero = crearDia(anio, 1, inicio === 'lunes' ? 4 : 1)
  return (primero - (enero - columnaDe(enero, inicio))) / 7 + 1
}

export const MESES = [
  'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
  'Julio', 'Agosto', 'Setiembre', 'Octubre', 'Noviembre', 'Diciembre',
]
export const nombreDelMes = (mes: number) => MESES[(((mes - 1) % 12) + 12) % 12]

export const DIAS_SEMANA = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado']
