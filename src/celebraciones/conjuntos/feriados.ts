import { FaFlag, FaHandHoldingHeart} from 'react-icons/fa6'
import { GiFist, GiJeweledChalice, GiPartyPopper, GiPeaceDove, GiTorch, GiPineTree, GiLanternFlame, GiWesternHat, GiSteeltoeBoots} from 'react-icons/gi'
import { RiCrossFill } from "react-icons/ri";
import { PiCrownCrossFill } from "react-icons/pi";
import type { Conjunto } from '../tipos'

/** Feriados del artículo 148 del Código de Trabajo. */
export const feriados: Conjunto = {
  id: 'feriados',
  nombre: 'Feriados',
  descripcion: 'Los 12 feriados de ley, con Jueves y Viernes Santo',
  icono: FaFlag,
  color: '#C8322B',
  activoAlInicio: true,
  celebraciones: [
    { id: 'anio-nuevo', nombre: 'Año Nuevo', icono: GiPartyPopper, regla: { tipo: 'fija', mes: 1, dia: 1 } },
    { id: 'juan-santamaria', nombre: 'Juan Santamaría', icono: GiTorch, regla: { tipo: 'fija', mes: 4, dia: 11 } },
    { id: 'jueves-santo', nombre: 'Jueves Santo', icono: GiJeweledChalice, regla: { tipo: 'pascua', desfase: -3 } },
    { id: 'viernes-santo', nombre: 'Viernes Santo', icono: RiCrossFill, regla: { tipo: 'pascua', desfase: -2 } },
    { id: 'trabajo', nombre: 'Día del Trabajo', icono: GiSteeltoeBoots, regla: { tipo: 'fija', mes: 5, dia: 1 } },
    { id: 'anexion', nombre: 'Anexión de Nicoya', icono:  GiWesternHat, regla: { tipo: 'fija', mes: 7, dia: 25 } },
    { id: 'virgen-angeles', nombre: 'Virgen de los Ángeles', icono: PiCrownCrossFill, regla: { tipo: 'fija', mes: 8, dia: 2 } },
    { id: 'madre', nombre: 'Día de la Madre', icono: FaHandHoldingHeart, regla: { tipo: 'fija', mes: 8, dia: 15 } },
    { id: 'persona-negra', nombre: 'Día de la Persona Negra', icono: GiFist, regla: { tipo: 'fija', mes: 8, dia: 31 } },
    { id: 'independencia', nombre: 'Independencia', icono: GiLanternFlame, regla: { tipo: 'fija', mes: 9, dia: 15 } },
    { id: 'ejercito', nombre: 'Abolición del Ejército', icono: GiPeaceDove, regla: { tipo: 'fija', mes: 12, dia: 1 } },
    { id: 'navidad', nombre: 'Navidad', icono: GiPineTree, regla: { tipo: 'fija', mes: 12, dia: 25 } },
  ],
}
