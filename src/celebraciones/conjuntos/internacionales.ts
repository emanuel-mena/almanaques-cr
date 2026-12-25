import { FaBook, FaBrain, FaDroplet, FaEarthAmericas, FaGlobe, FaHeartPulse, FaLeaf, FaMugHot, FaPeace, FaScaleBalanced, FaWater } from 'react-icons/fa6'
import { GiMusicalNotes, GiPumpkinLantern, GiShamrock } from 'react-icons/gi'
import type { Conjunto } from '../tipos'

export const internacionales: Conjunto = {
  id: 'internacionales',
  grupo: 'internacionales',
  nombre: 'Días internacionales',
  descripcion: 'Día de la Tierra, del Libro, de la Paz, Halloween…',
  icono: FaGlobe,
  color: '#1F5FA8',
  activoAlInicio: false,
  celebraciones: [
    { id: 'san-patricio', nombre: 'San Patricio', icono: GiShamrock, regla: { tipo: 'fija', mes: 3, dia: 17 } },
    { id: 'agua', nombre: 'Día del Agua', icono: FaDroplet, regla: { tipo: 'fija', mes: 3, dia: 22 } },
    { id: 'salud', nombre: 'Día de la Salud', icono: FaHeartPulse, regla: { tipo: 'fija', mes: 4, dia: 7 } },
    { id: 'tierra', nombre: 'Día de la Tierra', icono: FaEarthAmericas, regla: { tipo: 'fija', mes: 4, dia: 22 } },
    { id: 'libro', nombre: 'Día del Libro', icono: FaBook, regla: { tipo: 'fija', mes: 4, dia: 23 } },
    { id: 'danza', nombre: 'Día de la Danza', icono: GiMusicalNotes, regla: { tipo: 'fija', mes: 4, dia: 29 } },
    { id: 'ambiente', nombre: 'Día del Medio Ambiente', icono: FaLeaf, regla: { tipo: 'fija', mes: 6, dia: 5 } },
    { id: 'oceanos', nombre: 'Día de los Océanos', icono: FaWater, regla: { tipo: 'fija', mes: 6, dia: 8 } },
    { id: 'paz', nombre: 'Día de la Paz', icono: FaPeace, regla: { tipo: 'fija', mes: 9, dia: 21 } },
    { id: 'cafe', nombre: 'Día del Café', icono: FaMugHot, regla: { tipo: 'fija', mes: 10, dia: 1 } },
    { id: 'salud-mental', nombre: 'Día de la Salud Mental', icono: FaBrain, regla: { tipo: 'fija', mes: 10, dia: 10 } },
    { id: 'halloween', nombre: 'Halloween', icono: GiPumpkinLantern, regla: { tipo: 'fija', mes: 10, dia: 31 } },
    { id: 'derechos-humanos', nombre: 'Día de los Derechos Humanos', icono: FaScaleBalanced, regla: { tipo: 'fija', mes: 12, dia: 10 } },
  ],
}
