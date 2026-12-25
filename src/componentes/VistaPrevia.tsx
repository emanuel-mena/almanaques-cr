import { MdChevronLeft, MdChevronRight } from 'react-icons/md'
import { useMemo } from 'react'
import type { Config } from '../almanaque/config'
import { calcularDatos, cantidadDeHojas, dibujarHoja } from '../almanaque/hojas'
import { nombreDelMes } from '../fechas/dias'
import { BotonRedondo } from './controles'
import { EscenaSVG } from './EscenaSVG'

interface Props { cfg: Config; hoja: number; setHoja: (n: number) => void }

export function VistaPrevia({ cfg, hoja, setHoja }: Props) {
  const { anio, activos, ajusteLuna } = cfg
  const datos = useMemo(() => calcularDatos({ anio, activos, ajusteLuna }), [anio, activos, ajusteLuna])
  const escena = useMemo(() => dibujarHoja(cfg, datos, hoja), [cfg, datos, hoja])
  const total = cantidadDeHojas(cfg)
  const primero = hoja * cfg.mesesPorHoja + 1
  const ultimo = primero + cfg.mesesPorHoja - 1
  const meses = primero === ultimo ? nombreDelMes(primero) : `${nombreDelMes(primero)} ${cfg.mesesPorHoja === 2 ? 'y' : 'a'} ${nombreDelMes(ultimo).toLowerCase()}`

  return (
    <div className="flex flex-col items-center gap-4 lg:h-full">
      <div className="flex w-full max-w-md items-center justify-between gap-3">
        <BotonRedondo icono={MdChevronLeft} texto="Hoja anterior" disabled={hoja === 0} onClick={() => setHoja(hoja - 1)} />
        <p className="text-center leading-tight" aria-live="polite">
          <span className="block font-titulo text-2xl text-teja-oscura">{meses}</span>
          <span className="text-cafe-claro">Hoja {hoja + 1} de {total}</span>
        </p>
        <BotonRedondo icono={MdChevronRight} texto="Hoja siguiente" disabled={hoja === total - 1} onClick={() => setHoja(hoja + 1)} />
      </div>
      <div className="flex w-full min-h-0 justify-center lg:flex-1">
        <EscenaSVG
          escena={escena} descripcion={`Vista previa de ${meses} de ${cfg.anio}`}
          className="h-auto max-h-full w-full max-w-3xl bg-white shadow-[0_2px_0_#d9bd8c,0_10px_30px_-8px_rgb(58_33_22/.35)] lg:h-full lg:w-auto lg:max-w-full"
        />
      </div>
    </div>
  )
}
