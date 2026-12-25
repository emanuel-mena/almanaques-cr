import { FaClockRotateLeft, FaCode, FaGamepad, FaHatWizard, FaJedi, FaShuttleSpace, FaUserAstronaut } from 'react-icons/fa6'
import { GiRing, GiSaberSlash, GiSuperMushroom, GiTowel } from 'react-icons/gi'
import { TbMathPi } from 'react-icons/tb'
import { crearDia } from '../../fechas/dias'
import type { Conjunto } from '../tipos'

export const geek: Conjunto = {
  id: 'geek',
  grupo: 'pop',
  nombre: 'Días geek',
  descripcion: 'Star Wars, Día de la Toalla, del Programador, del Gamer…',
  icono: FaJedi,
  color: '#C2367E',
  activoAlInicio: false,
  celebraciones: [
    { id: 'mario', nombre: 'Día de Mario', icono: GiSuperMushroom, regla: { tipo: 'fija', mes: 3, dia: 10 } },
    { id: 'pi', nombre: 'Día de Pi', icono: TbMathPi, regla: { tipo: 'fija', mes: 3, dia: 14 } },
    { id: 'star-wars', nombre: 'Día de Star Wars', icono: GiSaberSlash, regla: { tipo: 'fija', mes: 5, dia: 4 } },
    { id: 'toalla', nombre: 'Día de la Toalla y Orgullo Friki', icono: GiTowel, regla: { tipo: 'fija', mes: 5, dia: 25 } },
    { id: 'luna', nombre: 'Llegada a la Luna', icono: FaUserAstronaut, regla: { tipo: 'fija', mes: 7, dia: 20 } },
    { id: 'gamer', nombre: 'Día del Gamer', icono: FaGamepad, regla: { tipo: 'fija', mes: 8, dia: 29 } },
    { id: 'hogwarts', nombre: 'Regreso a Hogwarts', icono: FaHatWizard, regla: { tipo: 'fija', mes: 9, dia: 1 } },
    { id: 'star-trek', nombre: 'Día de Star Trek', icono: FaShuttleSpace, regla: { tipo: 'fija', mes: 9, dia: 8 } },
    // El día 256 del año: 13 de setiembre, o 12 si es bisiesto.
    { id: 'programador', nombre: 'Día del Programador', icono: FaCode, regla: { tipo: 'funcion', calcular: (anio) => [crearDia(anio, 1, 1) + 255] } },
    { id: 'hobbit', nombre: 'Día del Hobbit', icono: GiRing, regla: { tipo: 'fija', mes: 9, dia: 22 } },
    { id: 'volver-al-futuro', nombre: 'Día de Volver al Futuro', icono: FaClockRotateLeft, regla: { tipo: 'fija', mes: 10, dia: 21 } },
  ],
}
