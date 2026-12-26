# Cómo contribuir a Almanaques CR

¡Gracias por querer mejorar el almanaque! Estos lineamientos son para lo que se agrega al [repositorio principal](https://github.com/emanuel-mena/almanaques-cr). Para su propia versión solo hace falta cumplir la [licencia y condiciones de uso](LICENSE.md).

- **¿Vio un error?** Siga la guía [Cómo reportar un problema](docs/reportar-un-problema.md). No necesita saber programar.
- **¿Quiere proponer una celebración sin programar?** Llene el [formulario de propuesta](https://github.com/emanuel-mena/almanaques-cr/issues/new?template=propuesta.yml).
- **¿Quiere hacer el cambio usted?** Siga leyendo.

## Qué se acepta

- Celebraciones de Costa Rica o de culturas, religiones y comunidades que viven en el país.
- Días internacionales o de cultura popular que celebre bastante gente.
- Correcciones de fechas, nombres, descripciones e iconos.
- Mejoras al sitio, al PDF, a la accesibilidad y a la documentación.

## Qué no se acepta

- Nada que incumpla la [licencia](LICENSE.md).
- Eventos de partidos, candidaturas u otras entidades políticas. Pueden agregarlos en su propia versión, según la sección 5 de la licencia.
- Publicidad de empresas, marcas o productos.
- Fechas personales, como cumpleaños o aniversarios privados.
- Celebraciones inventadas o sin una fuente que se pueda consultar.
- Textos o imágenes sin permiso de su autor.

## Requisitos de una celebración

1. **Fuente.** Incluya al menos un enlace que confirme la fecha. Se prefieren leyes, decretos, instituciones públicas y organizaciones de la propia comunidad. En los feriados debe ser la ley.
2. **Fecha correcta en cualquier año.** El almanaque va de 1900 a 2100: si la fecha cambia cada año, use la regla que la calcula y no la fecha de un solo año.
3. **Nombre corto y respetuoso.** Debe caber en el cuadro de un día. Use el nombre que usa la comunidad que la celebra.
4. **Icono adecuado.** Debe reconocerse en pequeño y en un solo color, y no caricaturizar a ninguna persona, cultura o religión.
5. **Sin repetir.** Revise que no exista ya en otro conjunto. Si dos conjuntos activos tienen una celebración con el mismo `id`, solo se muestra la primera.
6. **Conjuntos nuevos apagados.** Use `activoAlInicio: false`; cada persona decide si lo activa.

El [README](README.md#agregar-celebraciones-de-otra-cultura) explica cómo escribir la celebración, las reglas de fechas y los iconos propios.

## Pasos para enviar un cambio

1. Si el cambio es grande o es un conjunto nuevo, abra antes un issue para conversarlo. Las correcciones pequeñas se pueden enviar directamente.
2. Haga un *fork* del repositorio y cree una rama.
3. Haga el cambio. Cada envío debe tratar un solo tema.
4. Compruebe que todo funciona:

   ```
   npm install
   npm test
   npm run build
   ```

5. Con `npm run dev`, revise la celebración en la vista previa y en un PDF descargado, a color y en blanco y negro. Si la fecha varía, compruebe al menos tres años.
6. Abra un *pull request* que explique qué cambia y por qué, con las fuentes y una captura de pantalla si cambia algo visible.

## Detalles del código

- No cambie el `id` de un conjunto existente: con él se guardan las preferencias de cada persona.
- Si cambia el cálculo de fechas, agregue o actualice una prueba.
- El sitio debe seguir funcionando sin internet. No agregue rastreadores ni servicios externos.
- Si agrega iconos, tipos de letra o bibliotecas, compruebe que su licencia lo permita y acredítelos en la sección 11 de [LICENSE.md](LICENSE.md).
- Puede usar inteligencia artificial y desarrollo agentico, pero indíquelo en el *pull request*, revise todo el resultado y verifique las fechas con una fuente real.

## Revisión y permisos

El autor del proyecto decide qué se incorpora y puede pedir cambios. Si algo no se acepta, puede mantenerlo en su propia versión.

Al enviar un cambio, usted confirma que es suyo o que tiene permiso para compartirlo, y acepta que se publique bajo la [licencia del proyecto](LICENSE.md). Usted conserva la autoría de su trabajo.

Trate a las demás personas con respeto. Se pueden cerrar o eliminar los mensajes con insultos, odio u hostigamiento.
