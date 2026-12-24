import {
  mdiBookOpenVariant, mdiCalendarStar, mdiMosque, mdiSheep, mdiStarCrescent, mdiTerrain, mdiWaterOutline, mdiWeatherNight,
} from '@mdi/js'
import type { Conjunto } from '../tipos'

export const musulmanas: Conjunto = {
  id: 'musulmanas',
  nombre: 'Celebraciones musulmanas',
  descripcion: 'Ramadán, Eid al-Fitr, Eid al-Adha, Año Nuevo islámico…',
  icono: mdiStarCrescent,
  color: '#0E9AA7',
  activoAlInicio: false,
  nota: 'Las fechas dependen de ver la luna nueva y pueden cambiar un día.',
  ajustable: true,
  celebraciones: [
    { id: 'anio-islamico', nombre: 'Año Nuevo islámico', icono: mdiCalendarStar, regla: { tipo: 'islamica', mes: 1, dia: 1 } },
    { id: 'ashura', nombre: 'Ashura', icono: mdiWaterOutline, regla: { tipo: 'islamica', mes: 1, dia: 10 } },
    { id: 'mawlid', nombre: 'Mawlid', icono: mdiMosque, regla: { tipo: 'islamica', mes: 3, dia: 12 } },
    { id: 'isra', nombre: 'Isra y Miraj', icono: mdiWeatherNight, regla: { tipo: 'islamica', mes: 7, dia: 27 } },
    { id: 'ramadan', nombre: 'Ramadán', icono: mdiStarCrescent, regla: { tipo: 'islamica', mes: 9, dia: 1 }, duracion: { meses: 1 } },
    { id: 'laylat', nombre: 'Noche del Destino', icono: mdiBookOpenVariant, regla: { tipo: 'islamica', mes: 9, dia: 27 } },
    { id: 'eid-fitr', nombre: 'Eid al-Fitr', icono: mdiMosque, regla: { tipo: 'islamica', mes: 10, dia: 1 } },
    { id: 'arafat', nombre: 'Día de Arafat', icono: mdiTerrain, regla: { tipo: 'islamica', mes: 12, dia: 9 } },
    { id: 'eid-adha', nombre: 'Eid al-Adha', icono: mdiSheep, regla: { tipo: 'islamica', mes: 12, dia: 10 }, duracion: { dias: 4 } },
  ],
}
