import type { IconType } from 'react-icons'
import { WiMoonAltFirstQuarter, WiMoonAltFull, WiMoonAltNew, WiMoonAltThirdQuarter } from 'react-icons/wi'
import { CONJUNTOS } from '../celebraciones'
import type { Celebraciones, Evento } from '../celebraciones/calcular'
import { columnaDe, crearDia, diasDelMes, DIAS_SEMANA, nombreDelMes, numeroDeSemana, partesDe, type Dia } from '../fechas/dias'
import { NOMBRE_FASE, type FaseLunar } from '../fechas/lunas'
import { aclarar, textoSobre, tinta } from './color'
import type { Config } from './config'
import { anchoTexto, contornoRedondeado, cortar, partirTexto, rayas, rayasEnPoligono, recortar, type Figura, type Punto } from './escena'

export interface DatosAnio {
  celebraciones: Celebraciones
  lunas: Map<Dia, FaseLunar>
}

interface Caja { x: number; y: number; w: number; h: number }

const GRIS = '#6B6460'
/** Espacio en milímetros arriba y abajo del nombre en los domingos partidos. */
const AIRE_NOMBRE = { arriba: 2, abajo: 2 }
const limitar = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v))
const nivelDe = (id: string) => CONJUNTOS.findIndex((c) => c.id === id)
const esDomingo = (dia: Dia) => columnaDe(dia, 'domingo') === 0

/** Pinta una caja con el color, sólida o con rayas según el estilo. Devuelve el tono para escribir encima. */
export function pintar(
  figuras: Figura[], cfg: Config, color: string, { x, y, w, h }: Caja,
  { fuerza, paso, radio = 0, contorno = false }: { fuerza: number; paso: number; radio?: number; contorno?: boolean },
) {
  const reducido = cfg.estilo.endsWith('reducido')
  if (!reducido) {
    const fondo = aclarar(color, fuerza)
    figuras.push({ t: 'rect', x, y, w, h, r: radio, relleno: fondo })
    return tinta(color, fondo)
  }
  const m = radio * 0.3
  figuras.push({ t: 'rect', x, y, w, h, r: radio, relleno: '#ffffff' })
  figuras.push({ t: 'lineas', tramos: rayas(x + m, y + m, w - 2 * m, h - 2 * m, paso), color: aclarar(color, 0.35 + fuerza * 0.5), grosor: paso * 0.17 })
  if (contorno) figuras.push({ t: 'rect', x, y, w, h, r: radio, borde: aclarar(color, 0.8), grosor: 0.2 })
  return tinta(color, '#ffffff')
}

/** Como `pintar`, pero para un polígono convexo. */
function pintarPoligono(figuras: Figura[], cfg: Config, color: string, puntos: Punto[], fuerza: number, paso: number) {
  const reducido = cfg.estilo.endsWith('reducido')
  const fondo = reducido ? '#ffffff' : aclarar(color, fuerza)
  figuras.push({ t: 'poligono', puntos, relleno: fondo })
  if (reducido) figuras.push({ t: 'lineas', tramos: rayasEnPoligono(puntos, paso), color: aclarar(color, 0.35 + fuerza * 0.5), grosor: paso * 0.17 })
  return tinta(color, fondo)
}

const ICONO_FASE: Record<FaseLunar, IconType> = {
  nueva: WiMoonAltNew,
  creciente: WiMoonAltFirstQuarter,
  llena: WiMoonAltFull,
  menguante: WiMoonAltThirdQuarter,
}

function dibujarLuna(figuras: Figura[], fase: FaseLunar, x: number, y: number, tam: number, color: string, halo?: number) {
  // Weather Icons deja mucho margen alrededor de la luna: se agranda para compensarlo.
  const caja = { x: x - tam * 0.15, y: y - tam * 0.13, tam: tam * 1.3 }
  // Un disco blanco debajo, para que la parte iluminada no tome el color del día.
  figuras.push({ t: 'icono', ...caja, icono: WiMoonAltNew, color: '#ffffff', halo })
  figuras.push({ t: 'icono', ...caja, icono: ICONO_FASE[fase], color })
}

/** Dibuja un mes completo dentro de `caja` (todo en milímetros). */
export function dibujarMes(figuras: Figura[], cfg: Config, datos: DatosAnio, mes: number, caja: Caja) {
  const { x, w } = caja
  const { anio } = cfg
  const reducido = cfg.estilo.endsWith('reducido')
  const halo = (tam: number) => (reducido ? tam * 0.22 : undefined)
  const chico = w < 125
  const escala = chico ? 0.62 : 1
  const primero = crearDia(anio, mes, 1)
  const total = diasDelMes(anio, mes)
  const ultimo = primero + total - 1
  const colorDe = (e: Evento) => cfg.colores[e.conjunto]
  let y = caja.y

  // ---- Espacio para grapar, perforar o pegar
  if (cfg.guias.activas) {
    const alto = chico ? 9 : 14
    dibujarGuias(figuras, cfg, { x: caja.x, y, w, h: alto }, chico, mes !== 1)
    y += alto
  }

  // ---- Encabezado: mes anterior, nombre y año, mes siguiente
  const tinNormal = tinta(cfg.colorNormal, '#ffffff')
  const anchoMini = limitar(Math.min(w * 0.19, caja.h * 0.23), 19, 36)
  const altoMini = anchoMini * 0.8
  const tamMes = Math.min(chico ? 8.5 : 15, caja.h * 0.095, (w - (cfg.mostrarVecinos ? 2 * anchoMini + 6 : 4)) / anchoTexto('Noviembre', 'titulo', 1))
  const tamAnio = tamMes * 0.52
  const altoTitulo = tamMes * 1.05 + (cfg.mostrarAnio ? tamAnio * 1.15 : 0)
  const altoEncabezado = Math.max(altoTitulo, cfg.mostrarVecinos ? altoMini : 0)
  const cx = x + w / 2
  const yMes = y + (altoEncabezado - altoTitulo) / 2 + tamMes * 0.82
  figuras.push({ t: 'texto', x: cx, y: yMes, tam: tamMes, fuente: 'titulo', color: tinNormal, texto: nombreDelMes(mes), ancla: 'middle' })
  if (cfg.mostrarAnio) {
    figuras.push({ t: 'texto', x: cx, y: yMes + tamAnio * 1.2, tam: tamAnio, fuente: 'titulo', color: tinta(cfg.colores.feriados, '#ffffff'), texto: String(anio), ancla: 'middle' })
  }
  if (cfg.mostrarVecinos) {
    dibujarMini(figuras, cfg, datos, crearDia(anio, mes - 1, 1), { x, y, w: anchoMini, h: altoMini })
    dibujarMini(figuras, cfg, datos, crearDia(anio, mes + 1, 1), { x: x + w - anchoMini, y, w: anchoMini, h: altoMini })
  }
  y += altoEncabezado + 2.5 * escala

  // ---- Celebraciones de este mes
  const franjas = datos.celebraciones.franjas
    .filter((f) => f.inicio <= ultimo && f.fin >= primero)
    .sort((a, b) => a.inicio - b.inicio)
  const carriles: Evento[][] = []
  for (const f of franjas) {
    const libre = carriles.find((c) => c[c.length - 1].fin < f.inicio)
    if (libre) libre.push(f)
    else carriles.push([f])
  }

  // ---- Medidas de la cuadrícula
  const separacion = 0.7 * escala
  const anchoSemana = cfg.mostrarSemanas ? limitar(w * 0.045, 5, 8) : 0
  const xGrilla = x + anchoSemana
  const wCelda = (w - anchoSemana + separacion) / 7 - separacion
  const filas = Math.ceil((columnaDe(primero, cfg.inicioSemana) + total) / 7)
  const altoDias = chico ? 4.4 : 6.5
  const abajo = caja.y + caja.h
  const disponible = abajo - y - altoDias - separacion
  const altoAprox = (disponible - 6 * escala) / filas
  const compacto = wCelda < 17 || altoAprox < 12

  const pie = armarPie(cfg, datos, primero, ultimo, franjas, compacto, w, disponible * 0.24, chico)
  const hCelda = (disponible - pie.alto + separacion) / filas - separacion

  // ---- Fila con los nombres de los días
  const nombres = DIAS_SEMANA.map((_, i) => DIAS_SEMANA[(i + (cfg.inicioSemana === 'lunes' ? 1 : 0)) % 7])
  const tamDia = chico ? 2.5 : 3.5
  const cabenEnteros = nombres.every((n) => anchoTexto(n, 'negrita', tamDia) < wCelda - 1)
  // El domingo va en su propia caja, con el color de los feriados.
  const colDomingo = cfg.inicioSemana === 'lunes' ? 6 : 0
  const encabezado = (color: string, col: number, columnas: number) => {
    const barra = { x: xGrilla + col * (wCelda + separacion), y, w: columnas * (wCelda + separacion) - separacion, h: altoDias }
    const tin = pintar(figuras, cfg, color, barra, { fuerza: 1, paso: 0.9, radio: 1.2 * escala, contorno: true })
    return reducido ? tin : textoSobre(color)
  }
  const colorBarra = encabezado(cfg.colorNormal, colDomingo === 0 ? 1 : 0, 6)
  const colorBarraDomingo = encabezado(cfg.colores.feriados, colDomingo, 1)
  nombres.forEach((n, i) => {
    figuras.push({
      t: 'texto', x: xGrilla + i * (wCelda + separacion) + wCelda / 2, y: y + altoDias / 2 + tamDia * 0.34, tam: tamDia,
      fuente: 'negrita', color: i === colDomingo ? colorBarraDomingo : colorBarra, texto: cabenEnteros ? n : n.slice(0, 3), ancla: 'middle', halo: halo(tamDia),
    })
  })
  y += altoDias + separacion

  // ---- Franjas: cintas apiladas al pie de cada fila
  const inicioGrilla = primero - columnaDe(primero, cfg.inicioSemana)

  const franjasDe = (fila: number) => {
    const lunes = inicioGrilla + fila * 7
    return carriles
      .map((c) => c.filter((f) => f.inicio <= Math.min(lunes + 6, ultimo) && f.fin >= Math.max(lunes, primero)))
      .filter((c) => c.length)
  }
  const masFranjas = Math.max(...Array.from({ length: filas }, (_, i) => franjasDe(i).length))
  // Entre todas ocupan como mucho la mitad de la celda, para que el número siempre se lea.
  const entreFranjas = compacto ? 0.2 : 0.3
  const altoFranja = Math.min(
    compacto ? 1.7 : limitar(hCelda * 0.17, 2.4, 3.6),
    (hCelda * (compacto ? 0.5 : 0.58)) / masFranjas - entreFranjas,
  )
  // El número mide igual en todo el mes: lo decide la semana con más franjas.
  const hMinima = hCelda - masFranjas * (altoFranja + entreFranjas)
  const tamNumero = compacto ? Math.min(hMinima * 0.7, wCelda * 0.32, 4.4) : Math.min(hCelda * 0.36, wCelda * 0.3, hMinima * 0.9, 8.5)

  for (let fila = 0; fila < filas; fila++) {
    const yFila = y + fila * (hCelda + separacion)
    const lunes = inicioGrilla + fila * 7
    // Solo se reserva espacio para los carriles que se usan en esta semana.
    const enFila = franjasDe(fila)
    const altoFranjas = enFila.length * (altoFranja + entreFranjas)

    if (cfg.mostrarSemanas) {
      const tam = chico ? 2.3 : 3.2
      const centro = { t: 'texto' as const, x: x + (anchoSemana - separacion) / 2, color: GRIS, ancla: 'middle' as const }
      const medio = yFila + hCelda / 2 + tam * 0.34
      const delMes = String(fila + 1)
      const delAnio = String(numeroDeSemana(lunes, cfg.inicioSemana))
      if (cfg.numeroSemana === 'ambos') {
        // El del mes arriba y grande; el del año debajo, más pequeño.
        figuras.push({ ...centro, y: medio - tam * 0.55, tam, fuente: 'negrita', texto: delMes })
        figuras.push({ ...centro, y: medio + tam * 0.55, tam: tam * 0.75, fuente: 'normal', texto: `(${delAnio})` })
      } else {
        figuras.push({ ...centro, y: medio, tam, fuente: 'negrita', texto: cfg.numeroSemana === 'mes' ? delMes : delAnio })
      }
    }

    for (let col = 0; col < 7; col++) {
      const dia = lunes + col
      const celda = { x: xGrilla + col * (wCelda + separacion), y: yFila, w: wCelda, h: hCelda }
      const radio = 1.3 * escala
      if (dia < primero || dia > ultimo) {
        figuras.push({ t: 'rect', ...celda, r: radio, borde: '#E3DED8', grosor: 0.15 })
        continue
      }
      const eventos = [...(datos.celebraciones.porDia.get(dia) ?? [])].sort((a, b) => nivelDe(a.conjunto) - nivelDe(b.conjunto))
      // Los domingos se pintan como feriado, tengan o no otra celebración.
      const conjunto = esDomingo(dia) ? 'feriados' : eventos[0]?.conjunto
      const color = conjunto ? cfg.colores[conjunto] : cfg.colorNormal
      const luna = cfg.mostrarLunas ? datos.lunas.get(dia) : undefined
      const interior = { ...celda, h: hCelda - altoFranjas }
      // Domingo con una sola celebración que no es feriado: el cuadro se parte en diagonal.
      if (esDomingo(dia) && eventos.length === 1 && eventos[0].conjunto !== 'feriados') {
        dibujarDomingoPartido(celda, interior, radio, dia, eventos[0], luna)
        continue
      }
      const tin = pintar(figuras, cfg, color, celda, {
        fuerza: conjunto ? 0.46 : 0.17, paso: (conjunto ? 1.15 : 2.3) * (chico ? 0.8 : 1), radio, contorno: true,
      })
      if (compacto) dibujarDiaCompacto(interior, dia, eventos, luna, tin)
      else dibujarDia(interior, dia, eventos, luna, tin)
    }

    enFila.forEach((carril, n) => {
      const yF = yFila + hCelda - (enFila.length - n) * (altoFranja + entreFranjas)
      for (const f of carril) {
        const a = Math.max(f.inicio, lunes, primero) - lunes
        const b = Math.min(f.fin, lunes + 6, ultimo) - lunes
        const cinta = { x: xGrilla + a * (wCelda + separacion), y: yF, w: (b - a + 1) * (wCelda + separacion) - separacion, h: altoFranja }
        const tin = pintar(figuras, cfg, colorDe(f), cinta, { fuerza: 0.68, paso: 0.75, radio: altoFranja * 0.3, contorno: true })
        const tamIcono = altoFranja * 0.88
        // Más pequeño que esto no se distingue; el pie ya dice qué es la franja.
        if (tamIcono > 0.8) figuras.push({ t: 'icono', x: cinta.x + 0.6, y: yF + altoFranja * 0.06, tam: tamIcono, icono: f.icono, color: tin, halo: halo(tamIcono) })
        if (!compacto) {
          const tam = altoFranja * 0.74
          const texto = recortar(f.nombre, 'negrita', tam, cinta.w - tamIcono - 2)
          figuras.push({ t: 'texto', x: cinta.x + tamIcono + 1.2, y: yF + altoFranja * 0.76, tam, fuente: 'negrita', color: tin, texto, ancla: 'start', halo: halo(tam) })
        }
      }
    })
  }

  pie.dibujar(figuras, abajo - pie.alto, x + w / 2)

  // ------------------------------------------------------------------

  function numero(c: Caja, dia: Dia, tam: number, color: string) {
    const texto = String(partesDe(dia).dia)
    figuras.push({ t: 'texto', x: c.x + tam * 0.22, y: c.y + tam * 0.9, tam, fuente: 'negrita', color, texto, ancla: 'start', halo: halo(tam) })
    return tam * 0.22 + anchoTexto(texto, 'negrita', tam)
  }

  /** Fondo propio para una celebración de un conjunto distinto al que colorea el día. */
  function fondoSecundario(e: Evento, dia: Dia, eventos: Evento[], c: Caja, tin: string) {
    if (e.conjunto === (esDomingo(dia) ? 'feriados' : eventos[0].conjunto)) return tin
    return pintar(figuras, cfg, colorDe(e), c, { fuerza: 0.6, paso: 0.75, radio: 0.7 * escala, contorno: true })
  }

  /**
   * Rojo a la izquierda y el color de la celebración a la derecha, con su icono.
   * Si la celda da para nombres, el color de la celebración sigue por debajo.
   */
  function dibujarDomingoPartido(celda: Caja, c: Caja, radio: number, dia: Dia, e: Evento, luna: FaseLunar | undefined) {
    const tam = tamNumero
    const paso = 1.15 * (chico ? 0.8 : 1)

    // Nombre: la letra más grande con la que cabe en dos renglones.
    let f = 0
    let lineas: string[] = []
    const aire = AIRE_NOMBRE.arriba + AIRE_NOMBRE.abajo
    if (!compacto) {
      for (f of [3, 2.8, 2.5, 2.25, 2, 1.8, 1.6]) {
        const partes = partirTexto(e.nombre, 'negrita', f, c.w - 1.2)
        if (partes && partes.length <= 2 && partes.length * f * 1.08 + aire <= c.h - tam * 1.1 - 3) {
          lineas = partes
          break
        }
      }
      if (!lineas.length) lineas = [recortar(e.nombre, 'negrita', f, c.w - 1.2)]
    }
    const altoNombre = lineas.length ? lineas.length * f * 1.08 + aire : 0
    const corte = compacto ? celda.y + celda.h : c.y + c.h - altoNombre

    // La diagonal baja del 68 % al 32 % del ancho: x = arriba - inclinacion * (y - celda.y).
    const arriba = celda.x + celda.w * 0.68
    const inclinacion = (celda.w * 0.36) / (corte - celda.y)
    const enDiagonal = (y: number) => arriba - inclinacion * (y - celda.y)
    const limite = arriba + inclinacion * celda.y

    const contorno = contornoRedondeado(celda.x, celda.y, celda.w, celda.h, radio)
    const sobre = cortar(contorno, 0, 1, corte)
    const tinRojo = pintarPoligono(figuras, cfg, cfg.colores.feriados, cortar(sobre, 1, inclinacion, limite), 0.46, paso)
    const color = colorDe(e)
    const tin = pintarPoligono(figuras, cfg, color, cortar(sobre, -1, -inclinacion, -limite), 0.46, paso)
    // Se monta apenas sobre la parte de arriba para que no quede una rendija.
    if (!compacto) pintarPoligono(figuras, cfg, color, cortar(contorno, 0, -1, -(corte - 0.05)), 0.46, paso)
    if (cfg.estilo.endsWith('reducido')) figuras.push({ t: 'rect', ...celda, r: radio, borde: aclarar(cfg.colores.feriados, 0.8), grosor: 0.2 })

    numero(c, dia, tam, tinRojo)
    const tamLuna = tam * (compacto ? 0.7 : 0.78)
    if (luna) dibujarLuna(figuras, luna, c.x + c.w - tamLuna - 0.9, c.y + 0.9, tamLuna, tin, halo(tamLuna))

    // Icono: tan grande como deje la parte de la derecha, sin pisar la diagonal.
    const base = (compacto ? c.y + c.h : corte) - 0.5
    const techo = c.y + (luna ? tamLuna + 1.2 : 0.6)
    let t = Math.min(base - techo, c.w * 0.5, 10)
    while (t > 2 && enDiagonal(base - t) > c.x + c.w - 0.6 - t) t -= 0.2
    t = Math.max(t, 2)
    figuras.push({ t: 'icono', x: c.x + c.w - 0.6 - t, y: base - t, tam: t, icono: e.icono, color: tin, halo: halo(t * 0.5) })

    lineas.forEach((l, i) => figuras.push({
      t: 'texto', x: c.x + c.w / 2, y: corte + AIRE_NOMBRE.arriba + f * (0.85 + i * 1.08), tam: f, fuente: 'negrita', color: tin, texto: l, ancla: 'middle', halo: halo(f),
    }))
  }

  function dibujarDiaCompacto(c: Caja, dia: Dia, eventos: Evento[], luna: FaseLunar | undefined, tin: string) {
    const tam = tamNumero
    const anchoNumero = numero(c, dia, tam, tin)
    // Los iconos se achican lo necesario para que quepan todos.
    const cuantos = eventos.length + (luna ? 1 : 0)
    const caben = (t: number) => {
      const paso = t + 0.35
      let n = 0
      for (let yf = 0.5; yf + t <= c.h + 0.3; yf += paso) {
        const libre = c.w - 0.5 - (yf < tam ? anchoNumero + 0.3 : 0.3)
        n += Math.max(0, Math.floor((libre + 0.35) / paso + 1e-6))
      }
      return n >= cuantos
    }
    let tamIcono = tam * 0.88
    while (tamIcono > 0.8 && !caben(tamIcono)) tamIcono -= 0.1
    const hueco = tamIcono + 0.35
    let xi = c.x + c.w - 0.5
    let yi = c.y + 0.5
    const lugar = () => {
      if (xi - tamIcono < c.x + (yi < c.y + tam ? anchoNumero + 0.3 : 0.3)) {
        xi = c.x + c.w - 0.5
        yi += hueco
      }
      xi -= hueco
      return { x: xi + 0.35, y: yi }
    }
    if (luna) {
      const p = lugar()
      dibujarLuna(figuras, luna, p.x, p.y, tamIcono, tin, halo(tamIcono))
    }
    for (const e of eventos) {
      const p = lugar()
      const color = fondoSecundario(e, dia, eventos, { x: p.x - 0.1, y: p.y - 0.1, w: tamIcono + 0.2, h: tamIcono + 0.2 }, tin)
      figuras.push({ t: 'icono', ...p, tam: tamIcono, icono: e.icono, color, halo: halo(tamIcono) })
    }
  }

  function dibujarDia(c: Caja, dia: Dia, eventos: Evento[], luna: FaseLunar | undefined, tin: string) {
    const tam = tamNumero
    const anchoNumero = numero(c, dia, tam, tin)
    if (luna) {
      const t = tam * 0.78
      dibujarLuna(figuras, luna, c.x + c.w - t - 0.9, c.y + 0.9, t, tin, halo(t))
    }
    if (!eventos.length) return
    const margen = 0.7
    const debajo = { x: c.x + margen, y: c.y + tam * 1.1, w: c.w - 2 * margen, h: c.h - tam * 1.1 - 0.5 }

    // En celdas bajas hay más campo al lado del número que debajo.
    const alLado = { x: c.x + anchoNumero + 0.8, y: c.y + 0.5, w: c.w - anchoNumero - 0.8 - margen - (luna ? tam * 0.78 + 0.9 : 0), h: c.h - 0.9 }
    const zona = debajo.h < 7.5 && alLado.w > 14 ? alLado : debajo

    // Con una sola celebración y espacio de sobra, el icono va grande arriba del nombre.
    if (eventos.length === 1 && zona === debajo) {
      const e = eventos[0]
      for (const f of [3, 2.8, 2.6]) {
        const lineas = partirTexto(e.nombre, 'negrita', f, zona.w)
        if (!lineas) continue
        const altoLineas = lineas.length * f * 1.08
        const icono = Math.min(zona.h - altoLineas - 0.8, 10)
        if (icono < 4.5) continue
        const yTexto = zona.y + zona.h - altoLineas
        figuras.push({ t: 'icono', x: c.x + (c.w - icono) / 2, y: yTexto - icono - 0.4, tam: icono, icono: e.icono, color: tin, halo: halo(icono * 0.5) })
        lineas.forEach((l, i) => figuras.push({
          t: 'texto', x: c.x + c.w / 2, y: yTexto + f * (0.85 + i * 1.08), tam: f, fuente: 'negrita', color: tin, texto: l, ancla: 'middle', halo: halo(f),
        }))
        return
      }
    }

    // Lista: se busca la letra más grande con la que todo cabe.
    const armar = (lista: Evento[], f: number) => {
      const icono = f * 1.3
      const renglones = lista.map((e) => partirTexto(e.nombre, 'negrita', f, zona.w - icono - 1.3))
      if (renglones.some((r) => !r)) return null
      const altos = renglones.map((r) => Math.max(icono, r!.length * f * 1.05) + 0.5)
      return { icono, renglones: renglones as string[][], altos, total: altos.reduce((s, a) => s + a + 0.25, -0.25) }
    }
    const letras = [3, 2.8, 2.5, 2.25, 2, 1.8, 1.6]
    let visibles = eventos
    let f = 0
    let lista: ReturnType<typeof armar> = null
    for (;;) {
      const alto = zona.h - (visibles.length < eventos.length ? 1.9 : 0)
      for (f of letras) {
        lista = armar(visibles, f)
        if (lista && lista.total <= alto) break
        lista = null
      }
      if (lista || visibles.length === 1) break
      visibles = visibles.slice(0, -1)
    }
    if (!lista) {
      // Ni una cabe con nombre: al menos el icono.
      const t = Math.max(2, Math.min(zona.h, 5))
      const caja = { x: zona.x, y: c.y + c.h - t - 0.3 }
      const color = fondoSecundario(eventos[0], dia, eventos, { ...caja, w: t, h: t }, tin)
      figuras.push({ t: 'icono', ...caja, tam: t, icono: eventos[0].icono, color, halo: halo(t) })
      return
    }
    const ocultos = eventos.length - visibles.length
    let yi = zona.y + zona.h - lista.total - (ocultos ? 1.9 : 0)
    visibles.forEach((e, i) => {
      const { icono, renglones, altos } = lista
      const color = fondoSecundario(e, dia, eventos, { x: zona.x, y: yi, w: zona.w, h: altos[i] }, tin)
      figuras.push({ t: 'icono', x: zona.x + 0.3, y: yi + (altos[i] - icono) / 2, tam: icono, icono: e.icono, color, halo: halo(icono) })
      const altoTexto = renglones[i].length * f * 1.05
      renglones[i].forEach((l, k) => figuras.push({
        t: 'texto', x: zona.x + icono + 0.8, y: yi + (altos[i] - altoTexto) / 2 + f * (0.82 + k * 1.05), tam: f, fuente: 'negrita', color, texto: l, ancla: 'start', halo: halo(f),
      }))
      yi += altos[i] + 0.25
    })
    if (ocultos) figuras.push({ t: 'texto', x: zona.x + 0.3, y: yi + 1.5, tam: 1.8, fuente: 'negrita', color: tin, texto: `y ${ocultos} más`, ancla: 'start', halo: halo(1.8) })
  }
}

// ---------------------------------------------------------------- Guías

function dibujarGuias(figuras: Figura[], cfg: Config, c: Caja, chico: boolean, conTexto: boolean) {
  const { metodo, cantidad } = cfg.guias
  // Sin guía: queda el espacio en blanco.
  if (metodo === 'sin-guia') return
  const color = '#8A827C'
  const paso = c.w / cantidad
  const cy = c.y + c.h * 0.4
  const tam = chico ? 1.9 : 2.5
  const escribir = (texto: string, x: number) => {
    // Enero es la hoja del frente: se deja sin letrero.
    if (conTexto) figuras.push({ t: 'texto', x, y: cy + tam * 0.35, tam, fuente: 'normal', color, texto, ancla: 'middle' })
  }
  if (metodo === 'goma') {
    // En la primera hoja no se unta nada: va al frente.
    if (!conTexto) return
    // Una línea ondulada de lado a lado, como un chorrito de pegamento.
    const amplitud = chico ? 0.45 : 0.7
    const ondas = Math.round(c.w / (chico ? 6 : 9))
    const pasos = ondas * 8
    const punto = (i: number): Punto => [c.x + (c.w * i) / pasos, cy + amplitud * Math.sin((i / 8) * 2 * Math.PI)]
    const tramos = Array.from({ length: pasos }, (_, i): [number, number, number, number] => [...punto(i), ...punto(i + 1)])
    figuras.push({ t: 'lineas', tramos, color, grosor: 0.45, redonda: true })
    figuras.push({ t: 'texto', x: c.x + c.w / 2, y: cy - amplitud - tam * 0.5, tam, fuente: 'normal', color, texto: 'Aplique goma aquí', ancla: 'middle' })
    return
  }
  const medio = metodo === 'grapas' ? 6 : chico ? 2.5 : 3
  for (let i = 0; i < cantidad; i++) {
    const cx = c.x + paso * (i + 0.5)
    if (metodo === 'grapas') {
      // Una grapa común mide unos 12 mm de ancho.
      figuras.push({ t: 'lineas', tramos: [[cx - medio, cy, cx + medio, cy], [cx - medio, cy, cx - medio, cy + 1.4], [cx + medio, cy, cx + medio, cy + 1.4]], color, grosor: 0.45, redonda: true })
    } else {
      figuras.push({ t: 'circulo', x: cx, y: cy, r: medio, borde: color, grosor: 0.3, guion: [1, 0.7] })
      figuras.push({ t: 'lineas', tramos: [[cx - 1, cy, cx + 1, cy], [cx, cy - 1, cx, cy + 1]], color, grosor: 0.2 })
    }
  }
  const texto = metodo === 'grapas' ? 'Engrape aquí' : 'Perfore aquí'
  // El texto va en un espacio libre entre dos guías, lo más al centro posible.
  const cx = cantidad === 1 ? c.x + c.w * 0.75 : c.x + paso * Math.floor(cantidad / 2)
  const libre = cantidad === 1 ? c.w / 2 - medio : paso - 2 * medio
  if (anchoTexto(texto, 'normal', tam) < libre - 1) escribir(texto, cx)
}

// ---------------------------------------------------------------- Mes pequeño

function dibujarMini(figuras: Figura[], cfg: Config, datos: DatosAnio, primero: Dia, c: Caja) {
  const { anio, mes } = partesDe(primero)
  const total = diasDelMes(anio, mes)
  const inicio = columnaDe(primero, cfg.inicioSemana)
  const altoFila = c.h / 8
  const ancho = c.w / 7
  const tam = Math.min(altoFila * 0.85, ancho * 0.72)
  const tin = tinta(cfg.colorNormal, '#ffffff')
  figuras.push({ t: 'texto', x: c.x + c.w / 2, y: c.y + altoFila * 0.85, tam: altoFila * 1.05, fuente: 'titulo', color: tin, texto: nombreDelMes(mes), ancla: 'middle' })
  const tinFeriado = tinta(cfg.colores.feriados, '#ffffff')
  const letras = 'DLMMJVS'
  for (let i = 0; i < 7; i++) {
    const n = (i + (cfg.inicioSemana === 'lunes' ? 1 : 0)) % 7
    const letra = letras[n]
    figuras.push({ t: 'texto', x: c.x + ancho * (i + 0.5), y: c.y + altoFila * 1.85, tam: tam * 0.9, fuente: 'negrita', color: n === 0 ? tinFeriado : GRIS, texto: letra, ancla: 'middle' })
  }
  for (let d = 0; d < total; d++) {
    const n = inicio + d
    const feriado = esDomingo(primero + d) || datos.celebraciones.porDia.get(primero + d)?.some((e) => e.conjunto === 'feriados')
    figuras.push({
      t: 'texto', x: c.x + ancho * ((n % 7) + 0.5), y: c.y + altoFila * (2.85 + Math.floor(n / 7)), tam,
      fuente: feriado ? 'negrita' : 'normal', color: feriado ? tinFeriado : '#4A443F', texto: String(d + 1), ancla: 'middle',
    })
  }
}

// ---------------------------------------------------------------- Pie

interface ItemPie { texto: string; ancho: number; icono?: IconType; luna?: FaseLunar; color: string }

/** Leyenda de colores y lunas; en los tamaños pequeños también la lista de celebraciones. */
function armarPie(
  cfg: Config, datos: DatosAnio, primero: Dia, ultimo: Dia, franjas: Evento[],
  compacto: boolean, w: number, altoMax: number, chico: boolean,
) {
  const base: Omit<ItemPie, 'ancho'>[] = []
  const dia = (d: Dia) => partesDe(d).dia
  if (compacto) {
    const enMes: [Dia, Evento][] = franjas.map((f) => [Math.max(f.inicio, primero), f])
    const vistos = new Set<Evento>()
    for (let d = primero; d <= ultimo; d++) {
      for (const e of datos.celebraciones.porDia.get(d) ?? []) {
        if (!vistos.has(e)) enMes.push([d, e])
        vistos.add(e)
      }
    }
    enMes.sort((a, b) => a[0] - b[0])
    for (const [, e] of enMes) {
      const [a, b] = [Math.max(e.inicio, primero), Math.min(e.fin, ultimo)]
      base.push({ texto: `${dia(a)}${b > a ? `-${dia(b)}` : ''} ${e.nombre}`, icono: e.icono, color: tinta(cfg.colores[e.conjunto], '#ffffff') })
    }
  } else {
    const presentes = new Set(franjas.map((f) => f.conjunto))
    for (let d = primero; d <= ultimo; d++) datos.celebraciones.porDia.get(d)?.forEach((e) => presentes.add(e.conjunto))
    for (const c of CONJUNTOS) {
      if (presentes.has(c.id)) base.push({ texto: c.nombre, icono: c.icono, color: tinta(cfg.colores[c.id], '#ffffff') })
    }
  }
  if (cfg.mostrarLunas) {
    for (let d = primero; d <= ultimo; d++) {
      const luna = datos.lunas.get(d)
      if (luna) base.push({ texto: `${dia(d)} ${NOMBRE_FASE[luna]}`, luna, color: '#4A443F' })
    }
  }

  const acomodar = (tam: number) => {
    const filas: ItemPie[][] = [[]]
    let usado = 0
    for (const b of base) {
      const ancho = tam * 1.5 + anchoTexto(b.texto, 'normal', tam) + tam * 1.1
      if (usado + ancho > w && usado > 0) {
        filas.push([])
        usado = 0
      }
      filas[filas.length - 1].push({ ...b, ancho })
      usado += ancho
    }
    return filas
  }
  let tam = chico ? 2.1 : 2.8
  let filas = acomodar(tam)
  while (tam > 1.5 && filas.length * tam * 1.4 > altoMax) filas = acomodar((tam -= 0.1))
  const renglon = tam * 1.4
  const alto = base.length ? filas.length * renglon + 1 : 0

  return {
    alto,
    dibujar(figuras: Figura[], y: number, centro: number) {
      if (!base.length) return
      filas.forEach((fila, i) => {
        let x = centro - fila.reduce((s, f) => s + f.ancho, -tam * 1.1) / 2
        const yb = y + 1 + i * renglon
        for (const item of fila) {
          if (item.luna) dibujarLuna(figuras, item.luna, x, yb + tam * 0.08, tam * 1.2, item.color)
          else if (item.icono) figuras.push({ t: 'icono', x, y: yb + tam * 0.08, tam: tam * 1.2, icono: item.icono, color: item.color })
          figuras.push({ t: 'texto', x: x + tam * 1.5, y: yb + tam, tam, fuente: 'normal', color: item.color, texto: item.texto, ancla: 'start' })
          x += item.ancho
        }
      })
    },
  }
}
