import { MdDownload, MdErrorOutline, MdTune, MdVisibility } from 'react-icons/md'
import { useEffect, useState } from 'react'
import { cargarConfig, guardarConfig, type Config } from './almanaque/config'
import { cantidadDeHojas } from './almanaque/hojas'
import condiciones from '../LICENSE.md?raw'
import { Icono } from './componentes/controles'
import { Hola } from './componentes/Hola'
import { Panel } from './componentes/Panel'
import { RuedaCarreta } from './componentes/RuedaCarreta'
import { TextoMarkdown } from './componentes/TextoMarkdown'
import { Ventana } from './componentes/Ventana'
import { VistaPrevia } from './componentes/VistaPrevia'
import { descargarPDF } from './exportar/pdf'

export function App() {
  const [cfg, setCfg] = useState(cargarConfig)
  const [hoja, setHoja] = useState(0)
  const [pestana, setPestana] = useState<'opciones' | 'vista'>('opciones')
  const [progreso, setProgreso] = useState<number | null>(null)
  const [error, setError] = useState(false)
  const [ventana, setVentana] = useState<'hola' | 'condiciones' | null>(null)

  useEffect(() => guardarConfig(cfg), [cfg])

  const cambiar = (c: Partial<Config>) => {
    // Al cambiar los meses por hoja se sigue viendo el mismo mes.
    if (c.mesesPorHoja) setHoja(Math.floor((hoja * cfg.mesesPorHoja) / c.mesesPorHoja))
    setCfg((antes) => ({ ...antes, ...c }))
  }

  const descargar = async () => {
    setError(false)
    setProgreso(0)
    try {
      await descargarPDF(cfg, setProgreso)
    } catch (e) {
      console.error(e)
      setError(true)
    } finally {
      setProgreso(null)
    }
  }

  const verPestana = (p: typeof pestana) => {
    setPestana(p)
    window.scrollTo({ top: 0 })
  }

  const botonDescargar = (
    <button
      type="button" onClick={descargar} disabled={progreso !== null}
      className="flex min-h-16 w-full items-center justify-center gap-3 rounded-2xl bg-teja px-4 text-xl font-bold text-white shadow-[0_4px_0_var(--color-teja-oscura)]
        transition enabled:hover:bg-teja-oscura enabled:active:translate-y-1 enabled:active:shadow-none disabled:opacity-80"
    >
      <Icono icono={MdDownload} className="size-7" />
      <span aria-live="polite">{progreso === null ? 'Descargar PDF' : `Hoja ${progreso} de ${cantidadDeHojas(cfg)}…`}</span>
    </button>
  )

  return (
    <div className="lg:flex lg:h-dvh lg:flex-col">
      <header className="relative shrink-0 overflow-hidden border-b-6 border-maiz bg-teja text-white">
        <div className="py-5 pr-28 pl-5 sm:px-8 lg:py-4">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <h1 className="font-titulo text-[1.65rem] sm:text-4xl">Almanaques CR</h1>
            <button
              type="button" aria-haspopup="dialog" onClick={() => setVentana('hola')}
              className="min-h-11 rounded-full bg-maiz px-5 font-bold text-cafe transition-colors hover:bg-white focus-visible:outline-white"
            >
              Hola!
            </button>
          </div>
          <p className="mt-1 text-lg leading-snug text-crema">Haga su almanaque, imprímalo y cuélguelo en la casa.</p>
        </div>
        <RuedaCarreta className="absolute top-1/2 -right-16 size-44 -translate-y-1/2 sm:right-4 sm:size-56" />
      </header>

      <main className="lg:grid lg:min-h-0 lg:flex-1 lg:grid-cols-[minmax(25rem,30rem)_1fr]">
        <div className={`${pestana === 'opciones' ? 'flex' : 'hidden'} flex-col bg-crema lg:flex lg:min-h-0 lg:border-r-2 lg:border-borde`}>
          <div className="px-5 pt-7 pb-8 sm:px-8 lg:min-h-0 lg:flex-1 lg:overflow-y-auto">
            <Panel cfg={cfg} cambiar={cambiar} />
          </div>
          <div className="hidden border-t-2 border-borde px-8 pt-4 pb-5 lg:block">{botonDescargar}</div>
        </div>
        <div className={`${pestana === 'vista' ? 'block' : 'hidden'} px-4 py-6 lg:block lg:min-h-0 lg:p-6`}>
          <VistaPrevia cfg={cfg} hoja={hoja} setHoja={setHoja} />
        </div>
      </main>

      {/* En el teléfono deja espacio para la barra fija de abajo. */}
      <footer className="shrink-0 border-t-4 border-maiz bg-teja pb-28 text-center text-white lg:pb-0">
        <button
          type="button" aria-haspopup="dialog" onClick={() => setVentana('condiciones')}
          className="min-h-11 px-4 text-base font-bold underline underline-offset-4 -outline-offset-3 hover:text-maiz focus-visible:outline-white"
        >
          Condiciones de uso y créditos
        </button>
      </footer>

      {ventana === 'hola' && <Ventana titulo="Hola!" alCerrar={() => setVentana(null)}><Hola /></Ventana>}
      {ventana === 'condiciones' && (
        <Ventana titulo="Condiciones de uso y créditos" alCerrar={() => setVentana(null)}><TextoMarkdown texto={condiciones} /></Ventana>
      )}

      {error && (
        <p role="alert" className="fixed inset-x-4 bottom-28 z-20 mx-auto flex max-w-lg items-center gap-3 rounded-xl border-2 border-teja bg-white p-4 font-bold shadow-lg lg:bottom-6">
          <Icono icono={MdErrorOutline} className="size-8 text-teja" />
          No se pudo crear el PDF. Recargue la página e intente de nuevo.
        </p>
      )}

      <div className="fixed inset-x-0 bottom-0 z-10 flex gap-3 border-t-2 border-borde bg-crema px-4 pt-3 pb-[max(1rem,env(safe-area-inset-bottom))] lg:hidden">
        <button
          type="button" onClick={() => verPestana(pestana === 'opciones' ? 'vista' : 'opciones')}
          className="flex min-h-16 flex-1 items-center justify-center gap-2 rounded-2xl border-2 border-teja bg-white px-2 text-lg leading-tight font-bold text-teja"
        >
          <Icono icono={pestana === 'opciones' ? MdVisibility : MdTune} className="size-7" />
          {pestana === 'opciones' ? 'Ver almanaque' : 'Cambiar opciones'}
        </button>
        <div className="flex-1">{botonDescargar}</div>
      </div>
    </div>
  )
}
