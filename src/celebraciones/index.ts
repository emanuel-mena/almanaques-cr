import { cristianas } from './conjuntos/cristianas'
import { geek } from './conjuntos/geek'
import { internacionales } from './conjuntos/internacionales'
import { feriados } from './conjuntos/feriados'
import { judias } from './conjuntos/judias'
import { musulmanas } from './conjuntos/musulmanas'
import { tradiciones } from './conjuntos/tradiciones'
import type { Conjunto, Grupo } from './tipos'

/**
 * Todos los conjuntos de celebraciones. Para agregar una cultura nueva, cree su
 * archivo en ./conjuntos y añádalo aquí: el interruptor, el color y la leyenda
 * aparecen solos. El orden decide qué color manda cuando coinciden varias.
 */
export const CONJUNTOS: Conjunto[] = [feriados, tradiciones, cristianas, judias, musulmanas, internacionales, geek]

/**
 * Menús desplegables, en el orden en que se muestran. Un conjunto entra en uno
 * con su campo `grupo`; los menús sin conjuntos no se muestran.
 */
export const GRUPOS: Grupo[] = [
  { id: 'religiosas', nombre: 'Celebraciones religiosas' },
  { id: 'internacionales', nombre: 'Celebraciones internacionales' },
  { id: 'pop', nombre: 'Cultura Popular' },
]
