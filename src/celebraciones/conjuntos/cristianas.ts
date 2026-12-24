import {
  mdiBird, mdiCandle, mdiChurch, mdiCross, mdiCrown, mdiEggEaster, mdiFire, mdiFlower, mdiFlowerTulip, mdiGiftOutline,
  mdiGrain, mdiGraveStone, mdiHammer, mdiHandsPray, mdiHeart, mdiPalmTree, mdiStarFourPoints, mdiTriangleOutline,
  mdiWeatherSunny,
} from '@mdi/js'
import { crearDia, diaDeSemana } from '../../fechas/dias'
import type { Conjunto } from '../tipos'

/** Primer domingo de Adviento: cuatro domingos antes de Navidad. */
const adviento = (anio: number) => {
  const nochebuena = crearDia(anio, 12, 24)
  return [nochebuena - diaDeSemana(nochebuena) - 21]
}

export const cristianas: Conjunto = {
  id: 'cristianas',
  nombre: 'Celebraciones cristianas',
  descripcion: 'Miércoles de Ceniza, Cuaresma, Pentecostés, Adviento…',
  icono: mdiChurch,
  color: '#7E4BA3',
  activoAlInicio: false,
  celebraciones: [
    { id: 'reyes', nombre: 'Reyes Magos', icono: mdiCrown, regla: { tipo: 'fija', mes: 1, dia: 6 } },
    { id: 'candelaria', nombre: 'La Candelaria', icono: mdiCandle, regla: { tipo: 'fija', mes: 2, dia: 2 } },
    { id: 'ceniza', nombre: 'Miércoles de Ceniza', icono: mdiGrain, regla: { tipo: 'pascua', desfase: -46 } },
    { id: 'cuaresma', nombre: 'Cuaresma', icono: mdiHandsPray, regla: { tipo: 'pascua', desfase: -46 }, duracion: { hasta: { tipo: 'pascua', desfase: -3 } } },
    { id: 'san-jose', nombre: 'San José', icono: mdiHammer, regla: { tipo: 'fija', mes: 3, dia: 19 } },
    { id: 'anunciacion', nombre: 'La Anunciación', icono: mdiFlowerTulip, regla: { tipo: 'fija', mes: 3, dia: 25 } },
    { id: 'semana-santa', nombre: 'Semana Santa', icono: mdiCross, regla: { tipo: 'pascua', desfase: -7 }, duracion: { dias: 8 } },
    { id: 'ramos', nombre: 'Domingo de Ramos', icono: mdiPalmTree, regla: { tipo: 'pascua', desfase: -7 } },
    { id: 'jueves-santo', nombre: 'Jueves Santo', icono: mdiCandle, regla: { tipo: 'pascua', desfase: -3 } },
    { id: 'viernes-santo', nombre: 'Viernes Santo', icono: mdiCross, regla: { tipo: 'pascua', desfase: -2 } },
    { id: 'sabado-santo', nombre: 'Sábado Santo', icono: mdiCandle, regla: { tipo: 'pascua', desfase: -1 } },
    { id: 'resurreccion', nombre: 'Domingo de Resurrección', icono: mdiEggEaster, regla: { tipo: 'pascua', desfase: 0 } },
    { id: 'ascension', nombre: 'La Ascensión', icono: mdiWeatherSunny, regla: { tipo: 'pascua', desfase: 39 } },
    { id: 'pentecostes', nombre: 'Pentecostés', icono: mdiFire, regla: { tipo: 'pascua', desfase: 49 } },
    { id: 'trinidad', nombre: 'Santísima Trinidad', icono: mdiTriangleOutline, regla: { tipo: 'pascua', desfase: 56 } },
    { id: 'corpus', nombre: 'Corpus Christi', icono: mdiBird, regla: { tipo: 'pascua', desfase: 60 } },
    { id: 'sagrado-corazon', nombre: 'Sagrado Corazón', icono: mdiHeart, regla: { tipo: 'pascua', desfase: 68 } },
    { id: 'asuncion', nombre: 'La Asunción', icono: mdiCrown, regla: { tipo: 'fija', mes: 8, dia: 15 } },
    { id: 'todos-santos', nombre: 'Todos los Santos', icono: mdiHandsPray, regla: { tipo: 'fija', mes: 11, dia: 1 } },
    { id: 'difuntos', nombre: 'Fieles Difuntos', icono: mdiGraveStone, regla: { tipo: 'fija', mes: 11, dia: 2 } },
    { id: 'adviento', nombre: 'Adviento', icono: mdiCandle, regla: { tipo: 'funcion', calcular: adviento }, duracion: { hasta: { tipo: 'fija', mes: 12, dia: 24 } } },
    { id: 'inmaculada', nombre: 'Inmaculada Concepción', icono: mdiStarFourPoints, regla: { tipo: 'fija', mes: 12, dia: 8 } },
    { id: 'guadalupe', nombre: 'Virgen de Guadalupe', icono: mdiFlower, regla: { tipo: 'fija', mes: 12, dia: 12 } },
    { id: 'nochebuena', nombre: 'Nochebuena', icono: mdiGiftOutline, regla: { tipo: 'fija', mes: 12, dia: 24 } },
  ],
}
