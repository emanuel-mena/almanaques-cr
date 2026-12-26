import { Fragment, type ReactNode } from 'react'
import { Enlace } from './Ventana'

/** Negritas, código y enlaces dentro de una línea. */
function enLinea(texto: string): ReactNode[] {
  return texto.split(/(\*\*.+?\*\*|`.+?`|\[.+?\]\(.+?\))/).map((parte, i) => {
    const enlace = /^\[(.+)\]\((.+)\)$/.exec(parte)
    if (enlace) return <Enlace key={i} href={enlace[2]}>{enlace[1]}</Enlace>
    if (parte.startsWith('**')) return <strong key={i}>{parte.slice(2, -2)}</strong>
    if (parte.startsWith('`')) return <code key={i}>{parte.slice(1, -1)}</code>
    return <Fragment key={i}>{parte}</Fragment>
  })
}

function Bloque({ texto }: { texto: string }) {
  const titulo = /^#+ (.+)$/.exec(texto)
  if (titulo) return <h3 className="pt-3 font-titulo text-xl leading-snug text-teja-oscura first:pt-0">{enLinea(titulo[1])}</h3>

  const marca = /^(?:- |\d+\. )/
  if (!marca.test(texto)) return <p>{enLinea(texto)}</p>

  const Lista = texto.startsWith('- ') ? 'ul' : 'ol'
  return (
    <Lista className={`space-y-2 pl-7 marker:font-bold marker:text-teja ${Lista === 'ul' ? 'list-disc' : 'list-decimal'}`}>
      {texto.split('\n').map((linea) => <li key={linea}>{enLinea(linea.replace(marca, ''))}</li>)}
    </Lista>
  )
}

/** Dibuja la parte de Markdown que usa LICENSE.md: títulos, párrafos y listas de un nivel. */
export function TextoMarkdown({ texto }: { texto: string }) {
  const bloques = texto.trim().split(/(?:\r?\n){2,}/).map((b) => b.replaceAll('\r', ''))
  return <div className="space-y-4">{bloques.map((b, i) => <Bloque key={i} texto={b} />)}</div>
}
