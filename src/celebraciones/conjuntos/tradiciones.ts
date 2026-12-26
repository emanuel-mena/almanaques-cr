import {
  FaChalkboardUser, FaChampagneGlasses, FaCross, FaHorse
} from 'react-icons/fa6'
import { GiPalmTree, GiSeedling, GiPlantRoots, GiSloth} from 'react-icons/gi'
import { BsEnvelopeHeart, BsFillGlobeAmericasFill } from "react-icons/bs";
import { IoFemaleSharp } from "react-icons/io5";
import { RiParentFill } from "react-icons/ri";
import { MdOutlineChildCare } from "react-icons/md"
import { HiGift } from "react-icons/hi2";
import { PiSunHorizonDuotone } from "react-icons/pi";
import { Carreta, Mascarada, RanaOjosRojos } from '../../iconos'
import type { Conjunto } from '../tipos'

export const tradiciones: Conjunto = {
  id: 'tradiciones',
  nombre: 'Tradiciones ticas',
  descripcion: 'Semana Santa, Día del Padre, Boyero, Mascarada…',
  icono: GiSloth,
  color: '#3F8A3A',
  activoAlInicio: true,
  celebraciones: [
    { id: 'amistad', nombre: 'Amor y Amistad', icono: BsEnvelopeHeart , regla: { tipo: 'fija', mes: 2, dia: 14 } },
    { id: 'mujer', nombre: 'Día de la Mujer', icono: IoFemaleSharp , regla: { tipo: 'fija', mes: 3, dia: 8 } },
    { id: 'boyero', nombre: 'Día del Boyero', icono: Carreta, regla: { tipo: 'diaDeSemana', mes: 3, semana: 0, n: 2 } },
    { id: 'semana-santa', nombre: 'Semana Santa', icono: FaCross, regla: { tipo: 'pascua', desfase: -7 }, duracion: { dias: 8 } },
    { id: 'ramos', nombre: 'Domingo de Ramos', icono: GiPalmTree, regla: { tipo: 'pascua', desfase: -7 } },
    { id: 'resurreccion', nombre: 'Domingo de Resurrección', icono: PiSunHorizonDuotone, regla: { tipo: 'pascua', desfase: 0 } },
    { id: 'agricultor', nombre: 'Día del Agricultor', icono:  GiPlantRoots, regla: { tipo: 'fija', mes: 5, dia: 15 } },
    { id: 'arbol', nombre: 'Día del Árbol', icono: GiSeedling, regla: { tipo: 'fija', mes: 6, dia: 15 } },
    { id: 'padre', nombre: 'Día del Padre', icono: RiParentFill , regla: { tipo: 'diaDeSemana', mes: 6, semana: 0, n: 3 } },
    { id: 'parques', nombre: 'Parques Nacionales', icono: RanaOjosRojos, regla: { tipo: 'fija', mes: 8, dia: 24 } },
    { id: 'ninez', nombre: 'Día de la Niñez', icono: MdOutlineChildCare, regla: { tipo: 'fija', mes: 9, dia: 9 } },
    { id: 'culturas', nombre: 'Día de las Culturas', icono: BsFillGlobeAmericasFill, regla: { tipo: 'fija', mes: 10, dia: 12 } },
    { id: 'mascarada', nombre: 'Día de la Mascarada', icono: Mascarada, regla: { tipo: 'fija', mes: 10, dia: 31 } },
    { id: 'maestro', nombre: 'Día del Maestro', icono: FaChalkboardUser, regla: { tipo: 'fija', mes: 11, dia: 22 } },
    { id: 'nochebuena', nombre: 'Nochebuena', icono: HiGift, regla: { tipo: 'fija', mes: 12, dia: 24 } },
    { id: 'tope', nombre: 'Tope Nacional', icono: FaHorse, regla: { tipo: 'fija', mes: 12, dia: 26 } },
    { id: 'fin-anio', nombre: 'Fin de Año', icono: FaChampagneGlasses, regla: { tipo: 'fija', mes: 12, dia: 31 } },
  ],
}
