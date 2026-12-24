/** Rueda de carreta típica: pétalos y puntas pintadas alrededor de un centro. */
export function RuedaCarreta({ className }: { className?: string }) {
  const girar = (n: number, desfase = 0) => Array.from({ length: n }, (_, i) => `rotate(${(360 / n) * (i + desfase)})`)
  return (
    <svg viewBox="-100 -100 200 200" className={className} aria-hidden>
      <circle r="98" fill="#3a2116" />
      <circle r="92" fill="#d9541e" />
      {girar(32).map((g) => <circle key={g} cy="-85" r="3.2" fill="#fff9ec" transform={g} />)}
      <circle r="78" fill="#fff9ec" />
      {girar(16).map((g) => <path key={g} transform={g} d="M0-77 15-58 0-30-15-58Z" fill="#2f6f3a" />)}
      {girar(16, 0.5).map((g) => <path key={g} transform={g} d="M0-76C9-66 9-50 0-34-9-50-9-66 0-76Z" fill="#f2b632" />)}
      {girar(16, 0.5).map((g) => <circle key={g} cy="-62" r="3" fill="#a93a1e" transform={g} />)}
      <circle r="42" fill="#2c6fb3" />
      {girar(8).map((g) => <path key={g} transform={g} d="M0-40C12-30 10-16 0-6-10-16-12-30 0-40Z" fill="#fff9ec" />)}
      {girar(8).map((g) => <path key={g} transform={g} d="M0-34C6-28 5-18 0-10-5-18-6-28 0-34Z" fill="#d9541e" />)}
      <circle r="11" fill="#f2b632" />
      <circle r="5" fill="#3a2116" />
    </svg>
  )
}
