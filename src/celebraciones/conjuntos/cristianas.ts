import { FaChurch, FaCross, FaCrown, FaDove, FaGift, FaHammer, FaHandsPraying, FaGifts } from 'react-icons/fa6'
import {
  GiAngelOutfit, GiCandleFlame, GiCandleHolder, GiCandles, GiDustCloud, GiEasterEgg, GiHeartWings, GiHolyGrail,
  GiJeweledChalice, GiPalmTree, GiRose, GiSunrise, GiGraveFlowers, GiTriquetra,
} from 'react-icons/gi'
import { PiFlowerTulipFill, PiStarFourFill } from 'react-icons/pi'
import { crearDia, diaDeSemana } from '../../fechas/dias'
import type { Conjunto } from '../tipos'

/** Primer domingo de Adviento: cuatro domingos antes de Navidad. */
const adviento = (anio: number) => {
  const nochebuena = crearDia(anio, 12, 24)
  return [nochebuena - diaDeSemana(nochebuena) - 21]
}

export const cristianas: Conjunto = {
  id: 'cristianas',
  grupo: 'religiosas',
  nombre: 'Celebraciones cristianas',
  descripcion: 'Miércoles de Ceniza, Cuaresma, Pentecostés, Adviento…',
  icono: FaChurch,
  color: '#7E4BA3',
  activoAlInicio: false,
  celebraciones: [
    { id: 'reyes', nombre: 'Reyes Magos', icono: FaGifts, regla: { tipo: 'fija', mes: 1, dia: 6 } },
    { id: 'candelaria', nombre: 'La Candelaria', icono: GiCandleFlame, regla: { tipo: 'fija', mes: 2, dia: 2 } },
    { id: 'ceniza', nombre: 'Miércoles de Ceniza', icono: GiDustCloud, regla: { tipo: 'pascua', desfase: -46 } },
    { id: 'cuaresma', nombre: 'Cuaresma', icono: FaHandsPraying, regla: { tipo: 'pascua', desfase: -46 }, duracion: { hasta: { tipo: 'pascua', desfase: -3 } } },
    { id: 'san-jose', nombre: 'San José', icono: FaHammer, regla: { tipo: 'fija', mes: 3, dia: 19 } },
    { id: 'anunciacion', nombre: 'La Anunciación', icono: PiFlowerTulipFill, regla: { tipo: 'fija', mes: 3, dia: 25 } },
    { id: 'semana-santa', nombre: 'Semana Santa', icono: FaCross, regla: { tipo: 'pascua', desfase: -7 }, duracion: { dias: 8 } },
    { id: 'ramos', nombre: 'Domingo de Ramos', icono: GiPalmTree, regla: { tipo: 'pascua', desfase: -7 } },
    { id: 'jueves-santo', nombre: 'Jueves Santo', icono: GiJeweledChalice, regla: { tipo: 'pascua', desfase: -3 } },
    { id: 'viernes-santo', nombre: 'Viernes Santo', icono: FaCross, regla: { tipo: 'pascua', desfase: -2 } },
    { id: 'sabado-santo', nombre: 'Sábado Santo', icono: GiCandleHolder, regla: { tipo: 'pascua', desfase: -1 } },
    { id: 'resurreccion', nombre: 'Domingo de Resurrección', icono: GiEasterEgg, regla: { tipo: 'pascua', desfase: 0 } },
    { id: 'ascension', nombre: 'La Ascensión', icono: GiSunrise, regla: { tipo: 'pascua', desfase: 39 } },
    { id: 'pentecostes', nombre: 'Pentecostés', icono: FaDove, regla: { tipo: 'pascua', desfase: 49 } },
    { id: 'trinidad', nombre: 'Santísima Trinidad', icono: GiTriquetra, regla: { tipo: 'pascua', desfase: 56 } },
    { id: 'corpus', nombre: 'Corpus Christi', icono: GiHolyGrail, regla: { tipo: 'pascua', desfase: 60 } },
    { id: 'sagrado-corazon', nombre: 'Sagrado Corazón', icono: GiHeartWings, regla: { tipo: 'pascua', desfase: 68 } },
    { id: 'asuncion', nombre: 'La Asunción', icono: FaCrown, regla: { tipo: 'fija', mes: 8, dia: 15 } },
    { id: 'todos-santos', nombre: 'Todos los Santos', icono: GiAngelOutfit, regla: { tipo: 'fija', mes: 11, dia: 1 } },
    { id: 'difuntos', nombre: 'Fieles Difuntos', icono: GiGraveFlowers, regla: { tipo: 'fija', mes: 11, dia: 2 } },
    { id: 'adviento', nombre: 'Adviento', icono: GiCandles, regla: { tipo: 'funcion', calcular: adviento }, duracion: { hasta: { tipo: 'fija', mes: 12, dia: 24 } } },
    { id: 'inmaculada', nombre: 'Inmaculada Concepción', icono: PiStarFourFill, regla: { tipo: 'fija', mes: 12, dia: 8 } },
    { id: 'guadalupe', nombre: 'Virgen de Guadalupe', icono: GiRose, regla: { tipo: 'fija', mes: 12, dia: 12 } },
    { id: 'nochebuena', nombre: 'Nochebuena', icono: FaGift, regla: { tipo: 'fija', mes: 12, dia: 24 } },
  ],
}
