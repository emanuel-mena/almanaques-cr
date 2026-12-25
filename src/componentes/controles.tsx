import { MdAdd, MdRemove } from 'react-icons/md'
import type { IconType } from 'react-icons'
import { useId, type ReactNode } from 'react'

export function Icono({ icono: Dibujo, className = 'size-6' }: { icono: IconType; className?: string }) {
  return <Dibujo className={`shrink-0 ${className}`} aria-hidden />
}

export function Seccion({ titulo, ayuda, children }: { titulo: string; ayuda?: string; children: ReactNode }) {
  return (
    <section className="border-t-2 border-dashed border-borde py-7 first:border-0 first:pt-0 last:pb-0">
      <h2 className="font-titulo text-2xl text-teja-oscura">{titulo}</h2>
      {ayuda && <p className="mt-1 text-cafe-claro">{ayuda}</p>}
      <div className="mt-4 space-y-4">{children}</div>
    </section>
  )
}

interface InterruptorProps {
  texto: string
  ayuda?: string
  valor: boolean
  alCambiar: (v: boolean) => void
  icono?: ReactNode
}

export function Interruptor({ texto, ayuda, valor, alCambiar, icono }: InterruptorProps) {
  const id = useId()
  return (
    <label className="relative flex min-h-14 items-center gap-3 py-1.5">
      {icono}
      <span className="min-w-0 flex-1">
        <span className="block font-bold">{texto}</span>
        {ayuda && <span id={id} className="block text-base leading-snug text-cafe-claro">{ayuda}</span>}
      </span>
      <input
        type="checkbox" role="switch" className="peer sr-only" checked={valor}
        aria-describedby={ayuda ? id : undefined} onChange={(e) => alCambiar(e.target.checked)}
      />
      <span
        aria-hidden
        className="relative h-9 w-16 shrink-0 rounded-full border-2 border-cafe-claro bg-white transition-colors
          after:absolute after:top-1 after:left-1 after:size-6 after:rounded-full after:bg-cafe-claro after:transition-transform
          peer-checked:border-monte peer-checked:bg-monte peer-checked:after:translate-x-7 peer-checked:after:bg-white
          peer-focus-visible:outline-3 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-cafe"
      />
    </label>
  )
}

export interface Opcion<T> { valor: T; texto: string; detalle?: string; dibujo?: ReactNode }

interface OpcionesProps<T> {
  titulo: string
  ocultarTitulo?: boolean
  opciones: Opcion<T>[]
  valor: T
  alCambiar: (v: T) => void
  columnas?: string
}

export function Opciones<T extends string | number>({ titulo, ocultarTitulo, opciones, valor, alCambiar, columnas = 'grid-cols-2' }: OpcionesProps<T>) {
  const nombre = useId()
  return (
    <fieldset>
      <legend className={ocultarTitulo ? 'sr-only' : 'mb-2 font-bold'}>{titulo}</legend>
      <div className={`grid gap-2.5 ${columnas}`}>
        {opciones.map((o) => (
          <label
            key={o.valor}
            className="relative flex min-h-14 flex-col items-center justify-center gap-1.5 rounded-xl border-2 border-borde bg-white px-2 py-2.5 text-center leading-tight
              transition-colors hover:border-teja has-checked:border-teja has-checked:bg-teja has-checked:text-white
              has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-cafe"
          >
            <input type="radio" name={nombre} className="sr-only" checked={o.valor === valor} onChange={() => alCambiar(o.valor)} />
            {o.dibujo}
            <span className="font-bold">{o.texto}</span>
            {o.detalle && <span className="text-base">{o.detalle}</span>}
          </label>
        ))}
      </div>
    </fieldset>
  )
}

export function BotonRedondo({ icono, texto, disabled, onClick }: { icono: IconType; texto: string; disabled?: boolean; onClick: () => void }) {
  return (
    <button
      type="button" aria-label={texto} title={texto} disabled={disabled} onClick={onClick}
      className="grid size-14 shrink-0 place-items-center rounded-full border-2 border-teja bg-white text-teja transition-colors
        enabled:hover:bg-teja enabled:hover:text-white disabled:border-borde disabled:text-borde"
    >
      <Icono icono={icono} className="size-7" />
    </button>
  )
}

export function Contador({ texto, valor, min, max, alCambiar }: { texto: string; valor: number; min: number; max: number; alCambiar: (n: number) => void }) {
  return (
    <div className="flex items-center justify-between gap-3" role="group" aria-label={texto}>
      <span className="font-bold">{texto}</span>
      <div className="flex items-center gap-3">
        <BotonRedondo icono={MdRemove} texto="Quitar uno" disabled={valor <= min} onClick={() => alCambiar(valor - 1)} />
        <output className="w-8 text-center text-2xl font-bold tabular-nums">{valor}</output>
        <BotonRedondo icono={MdAdd} texto="Agregar uno" disabled={valor >= max} onClick={() => alCambiar(valor + 1)} />
      </div>
    </div>
  )
}

export function SelectorColor({ texto, valor, alCambiar }: { texto: string; valor: string; alCambiar: (c: string) => void }) {
  return (
    <label className="flex min-h-14 items-center gap-2 rounded-xl border-2 border-borde bg-white p-1.5 hover:border-teja">
      <input
        type="color" value={valor} onChange={(e) => alCambiar(e.target.value)}
        className="size-10 shrink-0 appearance-none rounded-lg border-0 bg-transparent p-0 [&::-moz-color-swatch]:rounded-lg [&::-moz-color-swatch]:border-0
          [&::-webkit-color-swatch]:rounded-lg [&::-webkit-color-swatch]:border-0 [&::-webkit-color-swatch-wrapper]:p-0"
      />
      <span className="min-w-0 text-base leading-tight font-bold wrap-break-word hyphens-auto">{texto}</span>
    </label>
  )
}
