import foto from '../assets/emanuel-mena.png'
import { Enlace } from './Ventana'

const REPOSITORIO = 'https://github.com/emanuel-mena/almanaques-cr'

const RANITA = String.raw`
             .-------------.
   @..@     (  Pura vida!  )
  (----)   <  '-----------'
 ( >__< )
 ^^ ~~ ^^`

const VOLCAN = String.raw`
             ( )
            (   )          \ | /
             ) (          -- O --
            /~~~\          / | \
           /     \
      /\  /       \
     /  \/         \     /\
 ___/               \___/  \____`

function Dibujo({ texto }: { texto: string }) {
  return (
    <pre aria-hidden className="w-fit font-mono text-[clamp(.65rem,3vw,1rem)] leading-tight font-bold text-monte">{texto.replace(/^\n/, '')}</pre>
  )
}

export function Hola() {
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-5">
        <img src={foto} alt="Foto de perfil de Emanuel Mena Araya" width={256} height={256} className="size-32 rounded-full border-4 border-maiz bg-white object-cover" />
        <Dibujo texto={RANITA} />
      </div>
      <p>
        ¡Qué gusto tenerle por aquí! Soy <Enlace href="https://github.com/emanuel-mena">Emanuel Mena Araya</Enlace>, de Costa Rica, y yo hice esta página.
      </p>
      <p>
        <strong>Almanaques CR</strong> sirve para hacer un almanaque tico a su gusto: escoja el año, las celebraciones y los colores,
        descárguelo en PDF, imprímalo y cuélguelo donde más le guste. Trae feriados, tradiciones, fases de la luna,
        fechas de varias religiones y hasta días geek.
      </p>
      <p>
        Es gratis y el código está a la vista. Si quiere curiosear, proponer una celebración o hacer su propia versión,
        dese una vuelta por el repositorio:
      </p>
      <p><Enlace href={REPOSITORIO}>github.com/emanuel-mena/almanaques-cr</Enlace></p>
      <p>
        ¿Vio una fecha o un dibujo equivocado? Aquí le explico{' '}
        <Enlace href={`${REPOSITORIO}/blob/main/docs/reportar-un-problema.md`}>cómo avisarme, paso a paso</Enlace>.
      </p>
      <p>¡Gracias por la visita, y que le rinda el año!</p>
      <div className="flex justify-center"><Dibujo texto={VOLCAN} /></div>
    </div>
  )
}
