import { FaBookQuran, FaCalendarDays, FaDroplet, FaMosque, FaMountainSun, FaStarAndCrescent } from 'react-icons/fa6'
import { GiSheep } from 'react-icons/gi'
import { PiMoonStarsFill } from 'react-icons/pi'
import type { Conjunto } from '../tipos'

export const musulmanas: Conjunto = {
  id: 'musulmanas',
  grupo: 'religiosas',
  nombre: 'Celebraciones musulmanas',
  descripcion: 'Ramadán, Eid al-Fitr, Eid al-Adha, Año Nuevo islámico…',
  icono: FaMosque,
  color: '#0E9AA7',
  activoAlInicio: false,
  nota: 'Las fechas dependen de ver la luna nueva y pueden cambiar un día.',
  ajustable: true,
  celebraciones: [
    { id: 'anio-islamico', nombre: 'Año Nuevo islámico', icono: FaCalendarDays, regla: { tipo: 'islamica', mes: 1, dia: 1 } },
    { id: 'ashura', nombre: 'Ashura', icono: FaDroplet, regla: { tipo: 'islamica', mes: 1, dia: 10 } },
    { id: 'mawlid', nombre: 'Mawlid', icono: FaMosque, regla: { tipo: 'islamica', mes: 3, dia: 12 } },
    { id: 'isra', nombre: 'Isra y Miraj', icono: PiMoonStarsFill, regla: { tipo: 'islamica', mes: 7, dia: 27 } },
    { id: 'ramadan', nombre: 'Ramadán', icono: FaStarAndCrescent, regla: { tipo: 'islamica', mes: 9, dia: 1 }, duracion: { meses: 1 } },
    { id: 'laylat', nombre: 'Noche del Destino', icono: FaBookQuran, regla: { tipo: 'islamica', mes: 9, dia: 27 } },
    { id: 'eid-fitr', nombre: 'Eid al-Fitr', icono: FaMosque, regla: { tipo: 'islamica', mes: 10, dia: 1 } },
    { id: 'arafat', nombre: 'Día de Arafat', icono: FaMountainSun, regla: { tipo: 'islamica', mes: 12, dia: 9 } },
    { id: 'eid-adha', nombre: 'Eid al-Adha', icono: GiSheep, regla: { tipo: 'islamica', mes: 12, dia: 10 }, duracion: { dias: 4 } },
  ],
}
