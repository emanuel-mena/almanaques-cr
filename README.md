<div align="center">

<img src="public/icono.svg" alt="Icono de Almanaques CR" width="112" height="112">

# Almanaques CR

**Generador de almanaques de Costa Rica en PDF**

<p>
  <a href="https://react.dev"><img src="https://img.shields.io/badge/React-19-2C6FB3?logo=react&logoColor=white" alt="React 19"></a>
  <a href="https://www.typescriptlang.org"><img src="https://img.shields.io/badge/TypeScript-7-2C6FB3?logo=typescript&logoColor=white" alt="TypeScript 7"></a>
  <a href="https://vite.dev"><img src="https://img.shields.io/badge/Vite-8-2C6FB3?logo=vite&logoColor=white" alt="Vite 8"></a>
  <a href="https://tailwindcss.com"><img src="https://img.shields.io/badge/Tailwind_CSS-4-2C6FB3?logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4"></a>
  <a href="LICENSE.md"><img src="https://img.shields.io/badge/licencia-propia-A93A1E" alt="Licencia propia"></a>
  <a href="CONTRIBUTING.md"><img src="https://img.shields.io/badge/contribuciones-abiertas-2F6F3A" alt="Contribuciones abiertas"></a>
  <a href="https://github.com/emanuel-mena/almanaques-cr/issues"><img src="https://img.shields.io/github/issues/emanuel-mena/almanaques-cr?label=issues&color=F2B632" alt="Issues abiertos"></a>
</p>

<img src="docs/vista-del-sitio.png" alt="El sitio, con las opciones a la izquierda y la vista previa de mayo de 2027 a la derecha" width="800">

</div>

Almanaques CR es una aplicación web para crear almanaques de pared de Costa Rica, de cualquier año entre 1900 y 2100, y descargarlos en PDF listos para imprimir. Reúne los feriados de ley, las tradiciones del país, las fases de la luna y celebraciones de varias religiones y culturas; cada persona elige cuáles mostrar y con qué colores.

Todo el proceso ocurre en el navegador: no hay servidor, cuentas ni bases de datos. Las fechas se calculan para cada año en lugar de guardarse en tablas, y las preferencias quedan solo en el dispositivo (`localStorage`).

## Características

- **Celebraciones:** siete conjuntos independientes (feriados, tradiciones, cristianas, judías, musulmanas, internacionales y cultura popular), cada uno con su color.
- **Impresión:** papel carta, oficio, legal o A4, vertical u horizontal, con 1, 2 o 6 meses por hoja.
- **Ahorro de tinta:** a color o en blanco y negro, con relleno completo o con rayas.
- **Montaje:** guías opcionales para grapas, perforaciones o goma.
- **Contenido del mes:** meses vecinos, número de semana e inicio en lunes o domingo.

## Instalación

Requiere [Node.js](https://nodejs.org) y npm.

```bash
git clone https://github.com/emanuel-mena/almanaques-cr.git
cd almanaques-cr
npm install
npm run dev
```

## Arquitectura

| Carpeta | Responsabilidad |
| --- | --- |
| `src/fechas` | Aritmética de días, calendarios y fases de la luna |
| `src/celebraciones` | Conjuntos de celebraciones y cálculo de sus fechas |
| `src/iconos` | Iconos propios, en archivos SVG |
| `src/almanaque` | Configuración y dibujo de los meses y las hojas |
| `src/exportar` | Generación del PDF |
| `src/componentes` | Interfaz |

Cada hoja se describe una sola vez como una *escena*: una lista de figuras en milímetros ([`escena.ts`](src/almanaque/escena.ts)). La vista previa la dibuja en SVG y el exportador la convierte a PDF con jsPDF, por lo que ambos resultados coinciden. El PDF es vectorial: textos e iconos conservan su nitidez a cualquier tamaño.

jsPDF se carga al descargar y solo acepta fuentes TTF. Las de `src/assets/fonts` se convierten desde `@fontsource` con `scripts/convertir-fuentes.py`, que solo hace falta ejecutar si se cambian.

## Cálculo de fechas

Los días se representan como enteros contados desde el 1 de enero de 1970, sin horas, para evitar errores de zona horaria.

| Fechas | Método | Consideraciones |
| --- | --- | --- |
| Feriados | Artículo 148 del Código de Trabajo | Se aplica la lista actual a todos los años, sin los traslados a lunes de 2020 a 2024 |
| Semana Santa y derivadas | Algoritmo gregoriano de Meeus/Jones/Butcher | |
| Judías | Calendario hebreo aritmético | Se marca el día completo, aunque la celebración empieza al atardecer anterior. Pésaj y Shavuot siguen la costumbre de la diáspora |
| Musulmanas | Calendario Umm al-Qura, mediante `Intl` | La fecha real depende de ver la luna; hay un ajuste de ±1 día |
| Fases de la luna | [Astronomy Engine](https://github.com/cosinekitty/astronomy) | Día en que ocurre la fase en hora de Costa Rica (UTC-6) |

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

La mayoría proviene de [React Icons](https://react-icons.github.io/react-icons). Para cambiar uno, impórtelo de su colección y asígnelo a `icono`; sirven tanto los rellenos como los de líneas. De los iconos «duotone» solo se dibuja el contorno.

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

## Contribuciones

- [Cómo reportar un problema](docs/reportar-un-problema.md): guía paso a paso para avisar de una fecha, imagen o texto incorrecto. No requiere saber programar.
- [Lineamientos para contribuir](CONTRIBUTING.md): qué se acepta en el repositorio principal, requisitos y proceso de revisión.

## Licencia

Copyright © 2026 [Emanuel Mena Araya](https://github.com/emanuel-mena). Se permite usar, publicar y modificar el proyecto bajo las condiciones de [LICENSE.md](LICENSE.md), Ese documento incluye los créditos de iconos, tipos de letra y bibliotecas de terceros.

El sitio muestra el mismo archivo en «Condiciones de uso y créditos». Al editarlo, use solo títulos, párrafos, listas de un nivel, negritas, código y enlaces: son los únicos formatos que el sitio interpreta.
