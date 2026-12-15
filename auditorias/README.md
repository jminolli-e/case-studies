# Pipeline de auditorías de seguridad

## Resumen ejecutivo

**Contexto:** las auditorías de seguridad reúnen información sobre las condiciones de sectores y equipos. Después de cada edición, sus resultados se comparten con auditores, jefaturas y gerencias para revisar lo encontrado y hacer seguimiento.

**Problema:** solo la auditoría de Salud Laboral contaba con un resumen de resultados en PDF. En las demás auditorías, consultar los resultados requería abrir un Excel con las respuestas de todos los sectores o equipos, buscar las filas correspondientes y ajustar columnas para leer las preguntas. No se preparaban comparaciones con ediciones anteriores.

**Solución:** desarrollé un pipeline en **Python y SQLite** que incorpora las respuestas, conserva cada edición y genera **reportes HTML interactivos y un PNG de resumen para el correo**.

**Mejoras:** los destinatarios pueden consultar el panorama general, seleccionar un sector o equipo y leer sus respuestas y observaciones sin recorrer la planilla. Se incorporaron estadísticas y, en Salud Laboral y Equipos de Izaje, seguimiento histórico para comparar resultados entre ediciones.

**Explorá los reportes y probá sus filtros y ayudas:**

- [Auditoría de Condiciones Sanitarias y Salud Laboral](https://jminolli-e.github.io/case-studies/auditorias/assets/auditoria-condiciones-sanitarias-y-salud-laboral.html).
- [Auditoría de Seguridad en Equipos de Izaje](https://jminolli-e.github.io/case-studies/auditorias/assets/auditoria-seguridad-en-equipos-de-izaje.html).
- [Auditoría de Seguridad General](https://jminolli-e.github.io/case-studies/auditorias/assets/auditoria-seguridad-general.html).

## Índice

- [El circuito anterior: enviar los datos no alcanzaba](#el-circuito-anterior-enviar-los-datos-no-alcanzaba)
- [Antes y ahora](#antes-y-ahora)
- [Cómo se consultan los resultados hoy](#cómo-se-consultan-los-resultados-hoy)
- [Qué aporta al seguimiento](#qué-aporta-al-seguimiento)
- [Cómo funciona el pipeline](#cómo-funciona-el-pipeline)
- [Decisiones técnicas](#decisiones-técnicas)
- [Herramientas](#herramientas)

## El circuito anterior: enviar los datos no alcanzaba

El trabajo no terminaba cuando llegaban las respuestas del formulario. Después había que preparar cuadros y gráficos, exportarlos y reunir los archivos para enviarlos por correo. Del otro lado, cada destinatario recibía lo que se había preparado, pero no siempre una forma cómoda de consultar lo que necesitaba.

| Auditoría | Qué se compartía antes | Cómo se consultaba el detalle |
|---|---|---|
| **Salud Laboral** | PDF de participación por gerencia y zona, una tabla agregada de resultados y el Excel. | Las respuestas individuales y observaciones se buscaban en la planilla. |
| **Equipos de Izaje** | Excel con las respuestas de los equipos. | Había que localizar el equipo y leer sus respuestas en el archivo. |
| **Seguridad General** | Resúmenes de participación por gerencia y zona, y el Excel con las respuestas de todos los sectores. | Los resultados no se mostraban directamente: las condiciones encontradas quedaban en las filas de respuestas. |

**En Seguridad General, saber quién había enviado la auditoría no era lo mismo que poder consultar sus resultados.** El resumen permitía ver la participación, pero para saber qué se había encontrado en un sector había que volver al Excel.

Las planillas reunían muchas filas y preguntas extensas que no entraban en las celdas. Había que filtrar el sector, ensanchar columnas y desplazarse para leer las respuestas. Después, repetir el recorrido con el siguiente. Una experiencia especialmente entretenida desde el celular, que requería la paciencia de un monje.

Los datos estaban, pero **encontrarlos e interpretarlos era trabajo del destinatario**. Además, cada envío se concentraba en la edición del momento: no se preparaba una comparación sistemática con los resultados anteriores.

## Antes y ahora

| Aspecto | Antes | Ahora |
|---|---|---|
| **Preparación del informe** | Se armaban cuadros, gráficos y archivos para reunirlos en el correo. | El pipeline genera el HTML y el PNG desde la edición almacenada. La revisión y el envío siguen siendo manuales. |
| **Consulta de resultados** | Solo Salud Laboral tenía un resumen de resultados en PDF; para profundizar, o consultar las otras auditorías, se recurría al Excel. | Cada auditoría tiene un HTML con resumen, estadísticas y detalle según su cuestionario. |
| **Lectura de respuestas** | Filas de todos los sectores o equipos, columnas estrechas y preguntas recortadas. | Selección de gerencia y sector o equipo, con preguntas completas y observaciones agrupadas. |
| **Interpretación** | Había que leer las respuestas y reunir la información para entender el resultado. | Indicadores y estadísticas por pregunta, categoría o gerencia, con ayudas que explican los cálculos. |
| **Comparación entre ediciones** | No se preparaba seguimiento histórico de los resultados. | Salud Laboral y Equipos de Izaje incorporan la evolución entre ediciones y acumulados calculados desde los conteos originales. |

## Cómo se consultan los resultados hoy

### Primero, el panorama general

El reporte muestra la **cobertura**: cuántos sectores o equipos enviaron su auditoría respecto de los esperados. Las tarjetas por gerencia permiten consultar los pendientes sin abrir la planilla.

La **conformidad** responde otra pregunta: qué condiciones se encontraron entre las respuestas evaluables. Haber enviado una auditoría no significa que sus resultados sean conformes. El HTML distingue ambos indicadores y permite consultar las estadísticas correspondientes a cada auditoría.

### Después, la respuesta que explica el resultado

En Salud Laboral y Seguridad General se seleccionan una gerencia y un sector. En Equipos de Izaje, además, se elige el puente grúa. Así se pasa del resumen a las preguntas completas, sus respuestas y las observaciones, sin buscar entre las filas de todos los demás.

Seguridad General separa las condiciones del establecimiento de los controles de herramientas y equipos de los sectores operativos. Su análisis global permite revisar categorías y controles por gerencia; el detalle conserva las cantidades declaradas y muestra cómo se calcula la conformidad de cada criterio.

Las ayudas o *tooltips* explican qué representa un indicador, qué se incluye en su cálculo y qué queda afuera. **El porcentaje no queda solo: se puede consultar qué hay detrás.**

### Una edición ya no se mira de forma aislada

Salud Laboral incorpora gráficos históricos de cobertura y conformidad, con filtros por gerencia y categoría. El ejemplo distingue el ambiente y las condiciones sanitarias de la preparación ante incidentes de salud. Equipos de Izaje presenta tablas de cobertura y conformidad por edición, desglosadas por categoría y con variaciones respecto del período anterior.

Estas comparaciones **no formaban parte del circuito anterior**. Permiten revisar la evolución, no solamente el resultado del último envío. Seguridad General se concentra en el análisis de la edición seleccionada y no incluye, por ahora, una comparación histórica.

## Qué aporta al seguimiento

- **Para quien prepara el informe:** no necesita volver a reunir cuadros y capturas para cada salida. Puede generar los archivos desde una edición ya cargada, revisarlos y compartirlos.
- **Para quien recibe el correo:** el PNG ofrece un pantallazo rápido y el HTML permite profundizar sin instalar Python ni acceder a la base. No hace falta recorrer el Excel para consultar un sector.
- **Para quien analiza los resultados:** las estadísticas y el histórico de Salud Laboral y Equipos de Izaje agregan contexto para reconocer cambios y decidir qué revisar. Una variación sigue necesitando interpretación, especialmente si cambia el cuestionario o el universo auditado.

La mejora no fue solamente producir un informe más lindo: **el destinatario puede empezar por el panorama general y llegar a la respuesta que necesita revisar**. No se realizó una medición formal del tiempo ahorrado.

## Cómo funciona el pipeline

```mermaid
flowchart TD
    A["Respuestas de Forms en Excel"] --> B["Carga, validación y consolidación de reenvíos"]
    B --> C[("SQLite: edición, universo, preguntas y respuestas")]
    C --> D["Consultas y cálculo de indicadores"]
    D --> E["HTML interactivo"]
    D --> F["PNG para el correo"]
```

La carga verifica el contrato de cada archivo y conserva en SQLite el universo esperado, las preguntas y las respuestas de la edición. Si hay reenvíos de una misma unidad, toma el último según la fecha de envío y el identificador de Forms.

Los generadores consultan esa edición desde la base: **se puede regenerar un reporte sin volver a cargar el Excel**. Un asistente permite generar, recargar o realizar ambas operaciones. La revisión de los resultados y el envío del correo siguen en manos de la persona responsable.

El HTML incluye los datos, estilos, fuente e interacción necesarios para funcionar como un archivo autocontenido. Los filtros facilitan la consulta, pero no restringen el acceso a los registros incluidos en el documento.

## Decisiones técnicas

- **Cobertura no es conformidad.** Una mide cuántas unidades enviaron la auditoría; la otra, las condiciones evaluadas. «No aplica» queda fuera del denominador de conformidad.
- **Cada edición conserva su contexto.** El universo y el cuestionario históricos no se reemplazan por los vigentes. Las recargas completas se realizan dentro de una transacción.
- **Los porcentajes no se promedian sin más.** Los acumulados históricos de Salud Laboral y Equipos de Izaje parten de los conteos originales. En Seguridad General se distinguen controles evaluados de herramientas únicas.
- **Cada cuestionario tiene reglas propias.** En Seguridad General, las preguntas de ramificación habilitan otras preguntas, pero no puntúan por sí mismas en la conformidad general. Los controles de herramientas requieren relacionar cantidades totales y defectuosas.
- **Un dato faltante no es un cero.** Seguridad General conserva lo declarado y mantiene sin porcentaje las cantidades inconsistentes o sin unidades.

## Herramientas

| Herramienta | Uso |
|---|---|
| Python y OpenPyXL | Cargas, validación y preparación de los datos. |
| SQLite y SQL | Conservación y consulta de las ediciones. |
| HTML, CSS y JavaScript | Reportes autocontenidos, filtros y ayudas. |
| Pillow | PNG ejecutivo. |
| pytest | Pruebas de cargas, reglas y reportes. |

Este repositorio documenta el caso de estudio y ofrece reportes de ejemplo con nombres y cuestionarios adaptados para su publicación, conservando la estructura y las reglas de cálculo. No incluye las fuentes del pipeline ni datos corporativos.
