import {
  mdiCandle, mdiCross, mdiCrown, mdiEarth, mdiFlagVariant, mdiHammerWrench, mdiHandHeart,
  mdiHandPeace, mdiMapMarker, mdiPartyPopper, mdiPineTree, mdiTorch,
} from '@mdi/js'
import type { Conjunto } from '../tipos'

/** Feriados del artículo 148 del Código de Trabajo. */
export const feriados: Conjunto = {
  id: 'feriados',
  nombre: 'Feriados de Costa Rica',
  descripcion: 'Los 12 feriados de ley, con Jueves y Viernes Santo',
  icono: mdiFlagVariant,
  color: '#C8322B',
  activoAlInicio: true,
  celebraciones: [
    { id: 'anio-nuevo', nombre: 'Año Nuevo', icono: mdiPartyPopper, regla: { tipo: 'fija', mes: 1, dia: 1 } },
    { id: 'juan-santamaria', nombre: 'Juan Santamaría', icono: mdiTorch, regla: { tipo: 'fija', mes: 4, dia: 11 } },
    { id: 'jueves-santo', nombre: 'Jueves Santo', icono: mdiCandle, regla: { tipo: 'pascua', desfase: -3 } },
    { id: 'viernes-santo', nombre: 'Viernes Santo', icono: mdiCross, regla: { tipo: 'pascua', desfase: -2 } },
    { id: 'trabajo', nombre: 'Día del Trabajo', icono: mdiHammerWrench, regla: { tipo: 'fija', mes: 5, dia: 1 } },
    { id: 'anexion', nombre: 'Anexión de Nicoya', icono: mdiMapMarker, regla: { tipo: 'fija', mes: 7, dia: 25 } },
    { id: 'virgen-angeles', nombre: 'Virgen de los Ángeles', icono: mdiCrown, regla: { tipo: 'fija', mes: 8, dia: 2 } },
    { id: 'madre', nombre: 'Día de la Madre', icono: mdiHandHeart, regla: { tipo: 'fija', mes: 8, dia: 15 } },
    { id: 'persona-negra', nombre: 'Día de la Persona Negra', icono: mdiEarth, regla: { tipo: 'fija', mes: 8, dia: 31 } },
    { id: 'independencia', nombre: 'Independencia', icono: mdiFlagVariant, regla: { tipo: 'fija', mes: 9, dia: 15 } },
    { id: 'ejercito', nombre: 'Abolición del Ejército', icono: mdiHandPeace, regla: { tipo: 'fija', mes: 12, dia: 1 } },
    { id: 'navidad', nombre: 'Navidad', icono: mdiPineTree, regla: { tipo: 'fija', mes: 12, dia: 25 } },
  ],
}
