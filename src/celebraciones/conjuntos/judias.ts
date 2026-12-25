import {
  FaBookOpen, FaCampground, FaHanukiah, FaMasksTheater, FaScaleBalanced, FaScrollTorah, FaSynagogue, FaWineGlass,
} from 'react-icons/fa6'
import { GiBrickWall, GiCampfire, GiFruitTree, GiHuntingHorn, GiStoneTablet } from 'react-icons/gi'
import { hebreoEnAnio } from '../../fechas/calendarios'
import { diaDeSemana } from '../../fechas/dias'
import type { Conjunto } from '../tipos'

export const judias: Conjunto = {
  id: 'judias',
  grupo: 'religiosas',
  nombre: 'Celebraciones judías',
  descripcion: 'Janucá (Hanukkah), Pésaj, Rosh Hashaná, Yom Kipur…',
  icono: FaSynagogue,
  color: '#D08A12',
  activoAlInicio: false,
  nota: 'Cada celebración empieza al atardecer del día anterior al que se marca.',
  celebraciones: [
    { id: 'tu-bishvat', nombre: 'Tu Bishvat', icono: GiFruitTree, regla: { tipo: 'hebrea', mes: 'shevat', dia: 15 } },
    { id: 'purim', nombre: 'Purim', icono: FaMasksTheater, regla: { tipo: 'hebrea', mes: 'adar', dia: 14 } },
    { id: 'pesaj', nombre: 'Pésaj', icono: FaWineGlass, regla: { tipo: 'hebrea', mes: 'nisan', dia: 15 }, duracion: { dias: 8 } },
    { id: 'lag-baomer', nombre: 'Lag BaOmer', icono: GiCampfire, regla: { tipo: 'hebrea', mes: 'iyar', dia: 18 } },
    { id: 'shavuot', nombre: 'Shavuot', icono: GiStoneTablet, regla: { tipo: 'hebrea', mes: 'sivan', dia: 6 }, duracion: { dias: 2 } },
    {
      id: 'tisha-beav', nombre: 'Tishá BeAv', icono: GiBrickWall,
      // Si cae en sábado, el ayuno se pasa al domingo.
      regla: { tipo: 'funcion', calcular: (anio) => hebreoEnAnio(anio, 'av', 9).map((d) => (diaDeSemana(d) === 6 ? d + 1 : d)) },
    },
    { id: 'rosh-hashana', nombre: 'Rosh Hashaná', icono: GiHuntingHorn, regla: { tipo: 'hebrea', mes: 'tishrei', dia: 1 }, duracion: { dias: 2 } },
    { id: 'yom-kipur', nombre: 'Yom Kipur', icono: FaScaleBalanced, regla: { tipo: 'hebrea', mes: 'tishrei', dia: 10 } },
    { id: 'sucot', nombre: 'Sucot', icono: FaCampground, regla: { tipo: 'hebrea', mes: 'tishrei', dia: 15 }, duracion: { semanas: 1 } },
    { id: 'shemini', nombre: 'Sheminí Atzéret', icono: FaBookOpen, regla: { tipo: 'hebrea', mes: 'tishrei', dia: 22 } },
    { id: 'simjat-tora', nombre: 'Simjat Torá', icono: FaScrollTorah, regla: { tipo: 'hebrea', mes: 'tishrei', dia: 23 } },
    { id: 'januca', nombre: 'Janucá', icono: FaHanukiah, regla: { tipo: 'hebrea', mes: 'kislev', dia: 25 }, duracion: { dias: 8 } },
  ],
}
