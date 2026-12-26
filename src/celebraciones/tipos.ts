import type { IconType } from 'react-icons'
import type { MesHebreo } from '../fechas/calendarios'
import type { Dia } from '../fechas/dias'

/** Cómo se encuentra la fecha de una celebración en un año dado. */
export type Regla =
  /** Siempre el mismo día: 15 de setiembre. */
  | { tipo: 'fija'; mes: number; dia: number }
  /** "Tercer domingo de junio". semana: 0 = domingo; n negativo cuenta desde el final. */
  | { tipo: 'diaDeSemana'; mes: number; semana: number; n: number }
  /** Días antes (-) o después (+) del Domingo de Resurrección. */
  | { tipo: 'pascua'; desfase: number }
  | { tipo: 'hebrea'; mes: MesHebreo; dia: number }
  /** mes: 1 = Muharram … 9 = Ramadán … 12 = Dhu al-Hiyya. */
  | { tipo: 'islamica'; mes: number; dia: number }
  /** Para cualquier otro caso: devuelve todas las fechas de ese año. */
  | { tipo: 'funcion'; calcular: (anio: number) => Dia[] }

/** Cuánto dura. Sin duración = un solo día. Los meses se cuentan en el calendario de la regla. */
export type Duracion = { dias: number } | { semanas: number } | { meses: number } | { hasta: Regla }

export interface Celebracion {
  /** Si dos conjuntos activos tienen el mismo id, solo se muestra el primero. */
  id: string
  nombre: string
  /** Cualquiera de React Icons (https://react-icons.github.io/react-icons) o uno propio de `src/iconos`. */
  icono: IconType
  regla: Regla
  duracion?: Duracion
  /** "dia" colorea cada día; "franja" pinta una cinta continua. Por defecto: franja si dura más de 2 días. */
  vista?: 'dia' | 'franja'
}

/** Menú desplegable del panel que reúne varios conjuntos. */
export interface Grupo {
  id: 'religiosas' | 'internacionales' | 'pop'
  nombre: string
}

export interface Conjunto {
  id: string
  /** Menú desplegable donde aparece. Sin grupo, queda siempre a la vista. */
  grupo?: Grupo['id']
  nombre: string
  descripcion: string
  icono: IconType
  color: string
  activoAlInicio: boolean
  /** Aclaración que se muestra al activarlo. */
  nota?: string
  /** Muestra el ajuste de ±1 día, para fechas que dependen de ver la luna. */
  ajustable?: boolean
  celebraciones: Celebracion[]
}
