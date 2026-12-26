import { MdClose } from 'react-icons/md'
import { useId, useLayoutEffect, useRef, type ReactNode } from 'react'
import { Icono } from './controles'

/** Ventana emergente. Se cierra con la X, con Escape o tocando fuera de ella. */
export function Ventana({ titulo, alCerrar, children }: { titulo: string; alCerrar: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null)
  const id = useId()

  // Con useLayoutEffect se cierra antes de quitarla de la página, y así el foco vuelve al botón que la abrió.
  useLayoutEffect(() => {
    const dialogo = ref.current!
    dialogo.showModal()
    return () => dialogo.close()
  }, [])

  return (
    <dialog
      ref={ref} aria-labelledby={id} onCancel={alCerrar}
      onClick={(e) => e.target === e.currentTarget && alCerrar()}
      className="m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-2xl overflow-hidden rounded-2xl border-2 border-borde bg-crema text-cafe shadow-2xl backdrop:bg-cafe/70 open:flex"
    >
      <div className="flex min-h-0 w-full flex-col">
        <div className="flex shrink-0 items-center justify-between gap-3 border-b-6 border-maiz bg-teja py-3 pr-3 pl-5 text-white sm:pl-8">
          <h2 id={id} className="font-titulo text-2xl leading-tight">{titulo}</h2>
          <button
            type="button" aria-label="Cerrar" title="Cerrar" onClick={alCerrar}
            className="grid size-12 shrink-0 place-items-center rounded-full bg-white text-teja transition-colors hover:bg-maiz hover:text-cafe focus-visible:outline-white"
          >
            <Icono icono={MdClose} className="size-8" />
          </button>
        </div>
        {/* Con tabIndex se puede bajar por el texto usando solo el teclado. */}
        <div tabIndex={0} role="region" aria-labelledby={id} className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-6 -outline-offset-3 sm:px-8">
          {children}
        </div>
      </div>
    </dialog>
  )
}

export function Enlace({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className="font-bold wrap-break-word text-teja underline underline-offset-4 hover:text-teja-oscura">
      {children}
    </a>
  )
}
