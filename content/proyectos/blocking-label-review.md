---
title: "Revisión de etiquetas de bloqueo atmosférico"
description: "Una app local, con demo web, para comprobar mapa a mapa si una regla objetiva de bloqueo acierta antes de entrenar con ella un modelo: Z500 de ERA5, criterios de la regla, catálogos y trayectorias, con una tecla por veredicto."
date: 2026-12-12
role: "Autor · diseño y desarrollo"
period: "Diciembre 2026"
org: "Proyecto personal, open source (continuación del TFG)"
stack: [Python, xarray, ERA5, Plotly.js, JavaScript]
links:
  repo: "https://github.com/juanmanuelruizm/blocking-label-review"
  post: "/blog/tfg/"
metrics:
  - value: "58 440"
    label: "instantes revisables: 1986–2025, cada 6 h"
  - value: "300"
    label: "instantes en la muestra estratificada que estima precisión y exhaustividad"
  - value: "1 tecla"
    label: "por veredicto, con deshacer y aceptación de rachas"
tags: ["bloqueo atmosférico", "ERA5", "etiquetado", "Python"]
---

> Antes de entrenar un modelo con etiquetas objetivas, alguien tiene que mirarlas. Esta herramienta hace que mirar 40 años de mapas sea rápido y deja constancia de cada decisión.

**[Probar la demo](https://juanmanuelruizm.github.io/blocking-label-review/)**: la ola de calor de agosto de 2003, con datos reales de ERA5, sin instalar nada. Los veredictos se guardan solo en tu navegador.

## El problema

En el [TFG](/blog/tfg/) identifiqué bloqueos atmosféricos a partir de retrotrayectorias de HYSPLIT, con una parte de juicio subjetivo. La continuación quiere entrenar un modelo con etiquetas objetivas de 1986 a 2025, y esas etiquetas salen de una regla sobre la altura geopotencial de 500 hPa (Z500) de ERA5. Un punto de la malla del TFG (2,5°, 30°O–30°E × 30–65°N) está bloqueado si:

1. el gradiente meridional de Z500 se invierte (índice de Tibaldi–Molteni en dos dimensiones, según Davini et al., 2012);
2. la inversión ocupa al menos 15° de longitud;
3. la anomalía de Z500 respecto a la climatología de 1991–2020 es positiva;
4. y la situación persiste al menos 5 días.

Una regla así puede dar una climatología razonable y aun así marcar lo que no es en mapas concretos. Si el modelo aprende de etiquetas con errores sistemáticos, aprende esos errores. Hacía falta una forma de revisarlas que fuera lo bastante rápida como para revisar cientos de instantes y lo bastante rigurosa como para convertir esa revisión en una medida de la calidad de la regla.

{{< img src="images/proyectos/blocking-label-review/demo_es.png" alt="La app de revisión el 8 de agosto de 2003 a las 12 UTC" caption="8 de agosto de 2003, 12 UTC. La regla marca un trozo de la dorsal subtropical cerca de 30°N (en magenta) y se deja el bloqueo sobre las islas británicas y Francia: los puntos amarillos tienen una inversión de menos de 15° de longitud. Justo el tipo de caso que hay que encontrar antes de entrenar." >}}

## Cómo funciona

Cada pantalla es un instante. El mapa muestra la anomalía y las isolíneas de Z500, la zona que marca la regla y, si se quiere, **en qué falla cada punto** que tiene inversión del gradiente: poca extensión, anomalía negativa o duración de menos de 5 días. Debajo, una línea de tiempo de ±10 días pone la regla al lado de tres referencias externas: el archivo de bloqueos de la Universidad de Missouri, los regímenes de tiempo de Grams et al. y episodios citados en la literatura. Con los datos 3D de ERA5 se añaden las retrotrayectorias de 48 h desde 5500 m, el mismo enfoque lagrangiano del TFG.

La revisión se hace con el teclado: `1` correcto, `2` no hay bloqueo, `3` falta un bloqueo, `4` zona mal marcada, `5` dudoso. `⇧1` acepta de golpe una racha de instantes seguidos con la misma etiqueta, `Z` deshace y `N` añade una nota. Los instantes se recorren por **colas**: los que la regla marca, los dudosos (la regla dice que no, pero hay indicios), los que no coinciden con los catálogos y una **muestra al azar estratificada** de 300 instantes. Con esa muestra, el panel calcula la precisión de la regla (con intervalo de Wilson al 95 %) y su exhaustividad (ponderada por estratos, con intervalo bootstrap).

## Decisiones de diseño

- **Local y sin dependencias raras.** El servidor usa la biblioteca estándar de Python más numpy, pandas y xarray, y lee los NetCDF de ERA5 tal como se descargan. La página es HTML y JavaScript sin framework, con Plotly para los mapas.
- **Cada decisión queda escrita.** Los veredictos se añaden a un CSV (una fila por cambio; manda la última) con un fichero por versión de las etiquetas, para no mezclar revisiones de reglas distintas.
- **Reproducible.** El script que calcula las etiquetas reproduce bit a bit la versión que se revisa, y la muestra se genera con una semilla fija para poder retomarla.
- **La misma app es la demo.** La interfaz lee los datos a través de una capa que puede ser el servidor local o unos ficheros estáticos; un script exporta un episodio a la carpeta que publica GitHub Pages. La app está en español e inglés.

## Qué sigue

Revisar la muestra, decidir con esos números qué cambiar en la regla (por ejemplo, una latitud mínima para no marcar la dorsal subtropical en verano o cómo medir la extensión) y, con las etiquetas corregidas, entrenar la red que pasa de las métricas lagrangianas a la máscara de bloqueo.
