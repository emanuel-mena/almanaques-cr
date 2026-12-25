import { MdAdd, MdExpandMore, MdRemove, MdRestore } from 'react-icons/md'
import { useEffect, useMemo, useState } from 'react'
import {
  ANIO_MAX, ANIO_MIN, COLOR_NORMAL, coloresIniciales, MAX_GUIAS, PAPELES,
  type Config, type Estilo, type MesesPorHoja, type NumeroSemana, type Papel,
} from '../almanaque/config'
import { pintar } from '../almanaque/dibujarMes'
import type { Escena, Figura } from '../almanaque/escena'
import { filtrar } from '../almanaque/hojas'
import { CONJUNTOS, GRUPOS } from '../celebraciones'
import type { Conjunto, Grupo } from '../celebraciones/tipos'
import type { InicioSemana } from '../fechas/dias'
import { BotonRedondo, Contador, Icono, Interruptor, Opciones, Seccion, SelectorColor } from './controles'
import { EscenaSVG } from './EscenaSVG'

interface Props { cfg: Config; cambiar: (c: Partial<Config>) => void }

const ESTILOS: { valor: Estilo; texto: string; detalle: string }[] = [
  { valor: 'color', texto: 'A color', detalle: 'Relleno completo' },
  { valor: 'color-reducido', texto: 'Color con rayas', detalle: 'Gasta menos tinta' },
  { valor: 'bn', texto: 'Blanco y negro', detalle: 'Relleno completo' },
  { valor: 'bn-reducido', texto: 'B/N con rayas', detalle: 'Gasta menos tinta' },
]

/** Muestra de tres días (normal, feriado y tradición) con el estilo y los colores actuales. */
function Muestra({ cfg, estilo }: { cfg: Config; estilo: Estilo }) {
  const escena = useMemo<Escena>(() => {
    const c = { ...cfg, estilo }
    const figuras: Figura[] = []
    pintar(figuras, c, c.colorNormal, { x: 0.2, y: 0.2, w: 32, h: 3.4 }, { fuerza: 1, paso: 0.9, radio: 0.8, contorno: true })
    ;[c.colorNormal, c.colores.feriados, c.colores.tradiciones].forEach((color, i) =>
      pintar(figuras, c, color, { x: 0.2 + i * 11, y: 4.4, w: 10, h: 8 }, { fuerza: i ? 0.46 : 0.17, paso: i ? 1.15 : 2.3, radio: 1.2, contorno: true }))
    return { ancho: 32.4, alto: 12.6, figuras: filtrar(figuras, c) }
  }, [cfg, estilo])
  return <EscenaSVG escena={escena} className="w-full max-w-32 rounded bg-white p-1" />
}

function DibujoHoja({ meses }: { meses: MesesPorHoja }) {
  const [cols, filas] = meses === 1 ? [1, 1] : meses === 2 ? [1, 2] : [2, 3]
  return (
    <svg viewBox="0 0 34 44" className="h-14" aria-hidden>
      <rect x="1" y="1" width="32" height="42" rx="2" fill="#fff" stroke="currentColor" strokeWidth="1.500" />
      {Array.from({ length: meses }, (_, i) => {
        const [w, h] = [32 / cols, 42 / filas]
        return <rect key={i} x={3 + (i % cols) * w} y={3 + Math.floor(i / cols) * h} width={w - 4} height={h - 4} rx="1" fill="#f2b632" stroke="#a93a1e" strokeWidth=".7" />
      })}
    </svg>
  )
}

function CampoAnio({ cfg, cambiar }: Props) {
  const [texto, setTexto] = useState(String(cfg.anio))
  useEffect(() => setTexto(String(cfg.anio)), [cfg.anio])
  const valido = (t: string) => /^\d{4}$/.test(t) && +t >= ANIO_MIN && +t <= ANIO_MAX
  const error = !valido(texto)
  return (
    <div>
      <div className="flex items-center gap-3">
        <BotonRedondo icono={MdRemove} texto="Año anterior" disabled={cfg.anio <= ANIO_MIN} onClick={() => cambiar({ anio: cfg.anio - 1 })} />
        <input
          inputMode="numeric" maxLength={4} aria-label="Año del almanaque" aria-invalid={error} aria-describedby="error-anio" value={texto}
          onChange={(e) => {
            setTexto(e.target.value)
            if (valido(e.target.value)) cambiar({ anio: +e.target.value })
          }}
          className="h-16 w-full min-w-0 rounded-xl border-2 border-borde bg-white text-center font-titulo text-4xl text-cafe aria-invalid:border-teja"
        />
        <BotonRedondo icono={MdAdd} texto="Año siguiente" disabled={cfg.anio >= ANIO_MAX} onClick={() => cambiar({ anio: cfg.anio + 1 })} />
      </div>
      <p id="error-anio" role="status" className="mt-2 font-bold text-teja-oscura empty:hidden">
        {error ? `Escriba un año entre ${ANIO_MIN} y ${ANIO_MAX}.` : ''}
      </p>
    </div>
  )
}

function OpcionConjunto({ conjunto: c, cfg, cambiar }: Props & { conjunto: Conjunto }) {
  return (
    <div>
      <Interruptor
        texto={c.nombre} ayuda={c.descripcion} valor={cfg.activos[c.id]}
        alCambiar={(v) => cambiar({ activos: { ...cfg.activos, [c.id]: v } })}
        icono={(
          <span className="grid size-12 shrink-0 place-items-center rounded-xl border-2 bg-white" style={{ color: cfg.colores[c.id], borderColor: cfg.colores[c.id] }}>
            <Icono icono={c.icono} className="size-7" />
          </span>
        )}
      />
      {cfg.activos[c.id] && c.nota && <p className="mt-1 ml-15 text-base text-cafe-claro">{c.nota}</p>}
      {cfg.activos[c.id] && c.ajustable && (
        <div className="mt-3 ml-15">
          <Opciones
            titulo="Mover estas fechas" columnas="grid-cols-3" valor={cfg.ajusteLuna} alCambiar={(ajusteLuna) => cambiar({ ajusteLuna })}
            opciones={[{ valor: -1, texto: '1 día antes' }, { valor: 0, texto: 'No mover' }, { valor: 1, texto: '1 día después' }]}
          />
        </div>
      )}
    </div>
  )
}

/** Menú desplegable con los conjuntos de un grupo. Cerrado, indica cuántos están activos. */
function MenuGrupo({ grupo, cfg, cambiar }: Props & { grupo: Grupo }) {
  const conjuntos = CONJUNTOS.filter((c) => c.grupo === grupo.id)
  if (!conjuntos.length) return null
  const activos = conjuntos.filter((c) => cfg.activos[c.id]).length
  return (
    <details className="group border-t-1 border-teja">
      <summary className="flex min-h-16 list-none items-center gap-3 px-5 py-3 -outline-offset-3 hover:bg-masa/50 sm:px-8 [&::-webkit-details-marker]:hidden">
        <span className="min-w-0 flex-1">
          <span className="block font-bold">{grupo.nombre}</span>
          <span className="block text-base leading-snug text-cafe-claro">
            {activos ? `${activos} de ${conjuntos.length} activadas` : 'Ninguna activada'}
          </span>
        </span>
        <Icono icono={MdExpandMore} className="size-7 transition-transform group-open:rotate-180" />
      </summary>
      <div className="space-y-4 px-5 pt-1 pb-4 sm:px-8">
        {conjuntos.map((c) => <OpcionConjunto key={c.id} conjunto={c} cfg={cfg} cambiar={cambiar} />)}
      </div>
    </details>
  )
}

export function Panel({ cfg, cambiar }: Props) {
  const colores = coloresIniciales()
  const personalizados = cfg.colorNormal !== COLOR_NORMAL || Object.entries(colores).some(([id, c]) => cfg.colores[id] !== c)
  const guias = (g: Partial<Config['guias']>) => cambiar({ guias: { ...cfg.guias, ...g } })
  const esGrapas = cfg.guias.metodo === 'grapas'
  const llevaCantidad = esGrapas || cfg.guias.metodo === 'huecos'

  return (
    <div>
      <Seccion titulo="¿De qué año?">
        <CampoAnio cfg={cfg} cambiar={cambiar} />
      </Seccion>

      <Seccion titulo="Celebraciones" ayuda="Elija cuáles quiere ver en su almanaque.">
         <Interruptor texto="Fases de la luna" ayuda="Nueva, creciente, llena y menguante" valor={cfg.mostrarLunas} alCambiar={(mostrarLunas) => cambiar({ mostrarLunas })} />
        {CONJUNTOS.filter((c) => !c.grupo).map((c) => <OpcionConjunto key={c.id} conjunto={c} cfg={cfg} cambiar={cambiar} />)}
        {/* De borde a borde del panel: compensa su margen lateral. */}
        <div className="-mx-5 sm:-mx-8">
          {GRUPOS.map((g) => <MenuGrupo key={g.id} grupo={g} cfg={cfg} cambiar={cambiar} />)}
        </div>
      </Seccion>

      <Seccion titulo="Colores">
        <Opciones
          titulo="Tipo de impresión" valor={cfg.estilo} alCambiar={(estilo) => cambiar({ estilo })}
          opciones={ESTILOS.map((e) => ({ ...e, dibujo: <Muestra cfg={cfg} estilo={e.valor} /> }))}
        />
        <fieldset>
          <legend className="mb-2 font-bold">Toque un color para cambiarlo</legend>
          <div className="grid gap-2.5 sm:grid-cols-2">
            <SelectorColor texto="Días normales" valor={cfg.colorNormal} alCambiar={(colorNormal) => cambiar({ colorNormal })} />
            {CONJUNTOS.filter((c) => cfg.activos[c.id]).map((c) => (
              <SelectorColor key={c.id} texto={c.nombre} valor={cfg.colores[c.id]} alCambiar={(v) => cambiar({ colores: { ...cfg.colores, [c.id]: v } })} />
            ))}
          </div>
        </fieldset>
        {personalizados && (
          <button
            type="button" onClick={() => cambiar({ colorNormal: COLOR_NORMAL, colores })}
            className="flex min-h-12 items-center gap-2 font-bold text-teja underline underline-offset-4 hover:text-teja-oscura"
          >
            <Icono icono={MdRestore} /> Volver a los colores originales
          </button>
        )}
      </Seccion>

      <Seccion titulo="Para colgarlo">
        <Interruptor
          texto="Dejar espacio arriba" ayuda="Para engrapar, perforar o pegar las hojas"
          valor={cfg.guias.activas} alCambiar={(activas) => guias({ activas })}
        />
        {cfg.guias.activas && (
          <>
            <Opciones
              titulo="¿Cómo lo va a unir?" valor={cfg.guias.metodo} alCambiar={(metodo) => guias({ metodo })}
              opciones={[{ valor: 'grapas', texto: 'Con grapas' }, { valor: 'huecos', texto: 'Con huecos' }, { valor: 'goma', texto: 'Con goma' }, { valor: 'sin-guia', texto: 'Sin guía' }]}
            />
            {llevaCantidad && (
              <Contador texto={esGrapas ? 'Cantidad de grapas' : 'Cantidad de huecos'} valor={cfg.guias.cantidad} min={1} max={MAX_GUIAS} alCambiar={(cantidad) => guias({ cantidad })} />
            )}
          </>
        )}
      </Seccion>

      <Seccion titulo="Detalles de cada mes">
        <Interruptor texto="Año debajo del mes" valor={cfg.mostrarAnio} alCambiar={(mostrarAnio) => cambiar({ mostrarAnio })} />
        <Interruptor texto="Mes anterior y siguiente" ayuda="En pequeño, a los lados del nombre" valor={cfg.mostrarVecinos} alCambiar={(mostrarVecinos) => cambiar({ mostrarVecinos })} />
        <Interruptor texto="Número de semana" ayuda="A la izquierda de cada semana" valor={cfg.mostrarSemanas} alCambiar={(mostrarSemanas) => cambiar({ mostrarSemanas })} />
        {cfg.mostrarSemanas && (
          <Opciones<NumeroSemana>
            titulo="¿Cuál número de semana?" columnas="grid-cols-3" valor={cfg.numeroSemana} alCambiar={(numeroSemana) => cambiar({ numeroSemana })}
            opciones={[{ valor: 'mes', texto: 'Del mes' }, { valor: 'anio', texto: 'Del año' }, { valor: 'ambos', texto: 'Ambos' }]}
          />
        )}
        <Opciones<InicioSemana>
          titulo="La semana empieza el" valor={cfg.inicioSemana} alCambiar={(inicioSemana) => cambiar({ inicioSemana })}
          opciones={[{ valor: 'lunes', texto: 'Lunes' }, { valor: 'domingo', texto: 'Domingo' }]}
        />
      </Seccion>

      <Seccion titulo="Tamaño e impresión">
        <Opciones<MesesPorHoja>
          titulo="Meses en cada hoja" columnas="grid-cols-3" valor={cfg.mesesPorHoja} alCambiar={(mesesPorHoja) => cambiar({ mesesPorHoja })}
          opciones={([1, 2, 6] as const).map((n) => ({
            valor: n, texto: n === 1 ? '1 mes' : `${n} meses`, detalle: `${12 / n} hojas`, dibujo: <DibujoHoja meses={n} />,
          }))}
        />
        {cfg.mesesPorHoja > 1 && <p className="text-base text-cafe-claro">Corte por las líneas punteadas para armar un almanaque más pequeño.</p>}
        <label className="block">
          <span className="mb-2 block font-bold">Tamaño del papel</span>
          <select
            value={cfg.papel} onChange={(e) => cambiar({ papel: e.target.value as Papel })}
            className="h-14 w-full rounded-xl border-2 border-borde bg-white px-3 hover:border-teja"
          >
            {Object.entries(PAPELES).map(([id, p]) => <option key={id} value={id}>{p.nombre}</option>)}
          </select>
        </label>
        <Opciones
          titulo="Posición de la hoja" valor={cfg.horizontal ? 'horizontal' : 'vertical'} alCambiar={(v) => cambiar({ horizontal: v === 'horizontal' })}
          opciones={[{ valor: 'vertical', texto: 'Vertical' }, { valor: 'horizontal', texto: 'Horizontal' }]}
        />
      </Seccion>
    </div>
  )
}
