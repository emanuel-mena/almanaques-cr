# Almanaques CR

Página para hacer almanaques de Costa Rica de cualquier año (1900–2100) y descargarlos en PDF. Funciona sin internet: las librerías, los iconos y las fuentes están en el proyecto.

```
npm install
npm run dev      # abrir en modo desarrollo
npm run build    # generar la página final en dist/
npm test         # comprobar fechas, lunas y PDF
```

## Cómo está organizado

| Carpeta | Qué hace |
| --- | --- |
| `src/fechas` | Días, Pascua, calendarios hebreo e islámico, fases de la luna |
| `src/celebraciones` | Conjuntos de celebraciones y cálculo de sus fechas |
| `src/iconos` | Iconos propios, en archivos SVG |
| `src/almanaque` | Dibujo de los meses y las hojas, en milímetros |
| `src/exportar` | Conversión del mismo dibujo a PDF vectorial |
| `src/componentes` | Interfaz |

El almanaque se describe una sola vez como una lista de figuras (`escena.ts`). La vista previa la pinta en SVG y el exportador en PDF, por lo que siempre coinciden.

## Agregar celebraciones de otra cultura

1. Cree `src/celebraciones/conjuntos/ejemplo.ts`:

```ts
import { FaMasksTheater } from 'react-icons/fa6'
import { GiCandleHolder, GiRose } from 'react-icons/gi'
import type { Conjunto } from '../tipos'

export const ejemplo: Conjunto = {
  id: 'ejemplo',
  nombre: 'Mi cultura',
  descripcion: 'Texto corto que se ve debajo del nombre',
  icono: GiCandleHolder,
  color: '#B0457B',
  activoAlInicio: false,
  celebraciones: [
    // Un día fijo
    { id: 'mi-dia', nombre: 'Mi día', icono: GiRose, regla: { tipo: 'fija', mes: 5, dia: 3 } },
    // Dos semanas a partir del primer lunes de julio
    { id: 'mis-semanas', nombre: 'Festival', icono: FaMasksTheater, regla: { tipo: 'diaDeSemana', mes: 7, semana: 1, n: 1 }, duracion: { semanas: 2 } },
    // Un mes completo
    { id: 'mi-mes', nombre: 'Mes de…', icono: GiRose, regla: { tipo: 'fija', mes: 10, dia: 1 }, duracion: { meses: 1 } },
  ],
}
```

2. Añádalo a la lista de `src/celebraciones/index.ts`.

El interruptor, el color propio y la leyenda aparecen solos. Otras reglas disponibles: `pascua` (días antes o después), `hebrea`, `islamica` y `funcion` (cálculo propio). Lo que dura más de dos días se dibuja como una franja; se puede cambiar con `vista`.

## Iconos

Casi todos vienen de [React Icons](https://react-icons.github.io/react-icons). Para cambiar uno, impórtelo de su colección y póngalo en `icono`; sirven tanto los rellenos como los de líneas, y salen igual en pantalla y en el PDF. De los iconos «duotone» solo se dibuja el contorno.

### Iconos propios

Si React Icons no tiene lo que busca, use un archivo SVG:

1. Guárdelo en `src/iconos/svg`, por ejemplo `marimba.svg`.
2. Añádalo a `src/iconos/index.ts`:

```ts
import marimba from './svg/marimba.svg?raw'

export const Marimba = iconoDesdeSVG(marimba)
```

3. Impórtelo de `src/iconos` y póngalo en `icono`, como cualquier otro.

El dibujo debe ser de un solo color, porque el almanaque lo pinta con el de la celebración. Los espacios en blanco tienen que ser huecos de verdad, no figuras blancas encima. Sirven trazados, figuras básicas, grupos y transformaciones; los textos hay que convertirlos en trazados antes de guardar, y los colores deben ir en cada figura, no en un bloque `<style>`.

### Créditos

Los de `src/iconos` son dibujos propios. Los demás son de Font Awesome (CC BY 4.0), Game Icons (CC BY 3.0), Weather Icons (OFL 1.1), Material Design (Apache 2.0), Phosphor (MIT) y Tabler (MIT). Las dos licencias CC BY piden dar crédito a sus autores si publica la página o los almanaques.

## Notas sobre las fechas

- **Feriados:** los del artículo 148 del Código de Trabajo, aplicados a todos los años. No se incluyen los traslados a lunes que rigieron de 2020 a 2024 ni las listas de feriados anteriores.
- **Musulmanas:** calendario Umm al-Qura. La fecha real depende de ver la luna; hay un ajuste de ±1 día.
- **Judías:** se marca el día completo; la celebración empieza al atardecer anterior. Pésaj y Shavuot siguen la costumbre de la diáspora.
- **Lunas:** día en que ocurre la fase en hora de Costa Rica (UTC-6).

## Fuentes tipográficas

Caprasimo y Atkinson Hyperlegible (licencia OFL), en `src/assets/fonts`. jsPDF solo acepta TTF, así que se convierten desde `@fontsource` con `scripts/convertir-fuentes.py`; solo hace falta repetirlo si se cambian.
