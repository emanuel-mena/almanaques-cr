import { cristianas } from './conjuntos/cristianas'
import { feriados } from './conjuntos/feriados'
import { judias } from './conjuntos/judias'
import { musulmanas } from './conjuntos/musulmanas'
import { tradiciones } from './conjuntos/tradiciones'
import type { Conjunto } from './tipos'

/**
 * Todos los conjuntos de celebraciones. Para agregar una cultura nueva, cree su
 * archivo en ./conjuntos y añádalo aquí: el interruptor, el color y la leyenda
 * aparecen solos. El orden decide qué color manda cuando coinciden varias.
 */
export const CONJUNTOS: Conjunto[] = [feriados, tradiciones, cristianas, judias, musulmanas]
