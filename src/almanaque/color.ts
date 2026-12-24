type RGB = [number, number, number]

const aRGB = (hex: string): RGB => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)) as RGB
const aHex = (rgb: number[]) => '#' + rgb.map((v) => Math.round(v).toString(16).padStart(2, '0')).join('')

/** Mezcla dos colores; t = 0 da `a`, t = 1 da `b`. */
export const mezclar = (a: string, b: string, t: number) => {
  const [x, y] = [aRGB(a), aRGB(b)]
  return aHex(x.map((v, i) => v + (y[i] - v) * t))
}

/** El color aclarado con blanco: fuerza 1 = color puro. */
export const aclarar = (color: string, fuerza: number) => mezclar('#ffffff', color, fuerza)

function luminancia(hex: string) {
  const [r, g, b] = aRGB(hex).map((v) => {
    const c = v / 255
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

export function contraste(a: string, b: string) {
  const [x, y] = [luminancia(a), luminancia(b)]
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05)
}

/** Tono más oscuro del mismo color, tan oscuro como haga falta para leerse sobre `fondo`. */
export function tinta(color: string, fondo: string, minimo = 5) {
  for (let t = 0.25; t < 1; t += 0.05) {
    const oscuro = mezclar(color, '#000000', t)
    if (contraste(oscuro, fondo) >= minimo) return oscuro
  }
  return textoSobre(fondo)
}

/** Blanco si se lee bien sobre el fondo; si no, negro. */
export const textoSobre = (fondo: string) => (contraste('#ffffff', fondo) >= 4 ? '#ffffff' : '#000000')

/** Filtro de blanco y negro: gris con el mismo brillo. */
export function aGris(hex: string) {
  const [r, g, b] = aRGB(hex)
  const v = 0.299 * r + 0.587 * g + 0.114 * b
  return aHex([v, v, v])
}
