import {
  mdiAccountGroup, mdiBarley, mdiBookOpenVariant, mdiCow, mdiCross, mdiDramaMasks, mdiEggEaster, mdiHorse,
  mdiGiftOutline, mdiGlassWine, mdiHeart, mdiHumanFemale, mdiLeaf, mdiPalmTree, mdiTeddyBear, mdiTie, mdiTree,
} from '@mdi/js'
import type { Conjunto } from '../tipos'

export const tradiciones: Conjunto = {
  id: 'tradiciones',
  nombre: 'Tradiciones ticas',
  descripcion: 'Semana Santa, Día del Padre, Boyero, Mascarada…',
  icono: mdiCow,
  color: '#3F8A3A',
  activoAlInicio: true,
  celebraciones: [
    { id: 'amistad', nombre: 'Amor y Amistad', icono: mdiHeart, regla: { tipo: 'fija', mes: 2, dia: 14 } },
    { id: 'mujer', nombre: 'Día de la Mujer', icono: mdiHumanFemale, regla: { tipo: 'fija', mes: 3, dia: 8 } },
    { id: 'boyero', nombre: 'Día del Boyero', icono: mdiCow, regla: { tipo: 'diaDeSemana', mes: 3, semana: 0, n: 2 } },
    { id: 'semana-santa', nombre: 'Semana Santa', icono: mdiCross, regla: { tipo: 'pascua', desfase: -7 }, duracion: { dias: 8 } },
    { id: 'ramos', nombre: 'Domingo de Ramos', icono: mdiPalmTree, regla: { tipo: 'pascua', desfase: -7 } },
    { id: 'resurreccion', nombre: 'Domingo de Resurrección', icono: mdiEggEaster, regla: { tipo: 'pascua', desfase: 0 } },
    { id: 'agricultor', nombre: 'Día del Agricultor', icono: mdiBarley, regla: { tipo: 'fija', mes: 5, dia: 15 } },
    { id: 'arbol', nombre: 'Día del Árbol', icono: mdiTree, regla: { tipo: 'fija', mes: 6, dia: 15 } },
    { id: 'padre', nombre: 'Día del Padre', icono: mdiTie, regla: { tipo: 'diaDeSemana', mes: 6, semana: 0, n: 3 } },
    { id: 'parques', nombre: 'Parques Nacionales', icono: mdiLeaf, regla: { tipo: 'fija', mes: 8, dia: 24 } },
    { id: 'ninez', nombre: 'Día de la Niñez', icono: mdiTeddyBear, regla: { tipo: 'fija', mes: 9, dia: 9 } },
    { id: 'culturas', nombre: 'Día de las Culturas', icono: mdiAccountGroup, regla: { tipo: 'fija', mes: 10, dia: 12 } },
    { id: 'mascarada', nombre: 'Día de la Mascarada', icono: mdiDramaMasks, regla: { tipo: 'fija', mes: 10, dia: 31 } },
    { id: 'maestro', nombre: 'Día del Maestro', icono: mdiBookOpenVariant, regla: { tipo: 'fija', mes: 11, dia: 22 } },
    { id: 'nochebuena', nombre: 'Nochebuena', icono: mdiGiftOutline, regla: { tipo: 'fija', mes: 12, dia: 24 } },
    { id: 'tope', nombre: 'Tope Nacional', icono: mdiHorse, regla: { tipo: 'fija', mes: 12, dia: 26 } },
    { id: 'fin-anio', nombre: 'Fin de Año', icono: mdiGlassWine, regla: { tipo: 'fija', mes: 12, dia: 31 } },
  ],
}
