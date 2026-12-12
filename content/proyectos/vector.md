---
title: "Vector: mi día en una sola dirección"
description: "Una app nativa para iPhone y Apple Watch que hice para mí: entrenos, comidas, agua, gastos, agenda e inglés en un mismo sitio, con una flecha que dice cuánto llevo del día."
note: "No está en la App Store. La uso a diario y la enseño aquí como proyecto. Las pantallas de esta página son maquetas con datos de ejemplo."
date: 2026-11-13
lastmod: 2026-12-12
layout: vector
role: "Autor · diseño y desarrollo"
period: "2026"
org: "Proyecto personal"
stack: [Swift, SwiftUI, SwiftData, HealthKit, WidgetKit, WatchConnectivity, EventKit, App Intents, Vision, Core Graphics, Swift Charts]
metrics:
  - value: "9"
    label: "módulos en una sola app"
  - value: "4"
    label: "objetivos: iPhone, reloj, widgets y complicaciones"
  - value: "~44.000"
    label: "líneas de Swift"
  - value: "ES · EN"
    label: "según el idioma del dispositivo, en claro y en oscuro"
tags: ["iOS", "watchOS", "SwiftUI", "producto"]
---

{{< vx-row stage="phone" kicker="La idea" >}}
## Una flecha en lugar de seis anillos

Cada día tiene unos pocos objetivos: comer lo suficiente, beber, entrenar si toca, la lección de inglés, las tareas. El número cuenta los cumplidos. La flecha cuenta también los parciales, así que avanza aunque todavía no hayas cerrado ninguno.

- Solo cuenta lo que tiene sentido hoy: en día de descanso, el entreno no aparece.
- El mismo cálculo en el iPhone, el reloj y el widget.
{{< /vx-row >}}

{{< vx-row stage="calendar" kicker="Entrenos" flip="true" >}}
## El mes de entrenos de un vistazo

Cuatro semanas en una rejilla: las dos anteriores, la actual y la siguiente. Lo hecho va relleno y lo agendado solo con el borde, así se distingue lo que pasó de lo que está por venir.

- Running en naranja y gym en índigo; si un día hay los dos, mitad y mitad.
- Lo hecho sale de Salud y lo agendado, del calendario del sistema.
{{< /vx-row >}}

{{< vx-row stage="share" kicker="Compartir" >}}
## La carrera, con tu foto y cada dato donde quieras

Para compartir una carrera eliges una foto y montas la tarjeta en un estudio: cada dato es una pieza que se arrastra, se agranda o se gira con dos dedos. Hay guías al centro y una papelera abajo para quitar lo que sobre.

- Tres fondos: tu foto con el mapa de calles detrás de ti, como una marca de agua; mitad mapa y mitad foto; o la foto sola.
- Piezas para todo: la cifra grande, el lugar y la fecha, una ventana con el mapa, distancia, tiempo, ritmo, mejor km, pulso, desnivel, el tiempo que hizo y gráficas de ritmo, pulso, altitud, temperatura y parciales.
- La cifra grande puede ir detrás de ti: el iPhone te recorta con Vision y la coloca donde la tapes un poco, nunca sobre la cara. Cuatro plantillas para empezar, y lo que montas se guarda para la próxima vez.
{{< /vx-row >}}

{{< vx-row stage="english" kicker="Inglés" flip="true" >}}
## Phrasal verbs, en lecciones cortas

Un curso de 420 significados repartidos en 25 temas, de los imprescindibles al trabajo, los viajes o las emociones. Empieza por los 85 que ya salieron en mis clases y cada lección mezcla tres nuevos con los repasos que tocan.

- Siete tipos de ejercicio: qué significa, cuál es, completar la frase, emparejar, ordenar las palabras, escribirlo y si se separa con un pronombre.
- Repetición espaciada por significado: lo que fallas vuelve el mismo día y lo que aciertas tarda cada vez más en volver.
- Experiencia y racha, y la lección cuenta como objetivo del día. En el reloj hay un repaso rápido, y en los widgets y la esfera, un phrasal verb distinto cada hora.
{{< /vx-row >}}

{{< vx-block stage="watches" kicker="Apple Watch" >}}
## La app entera en la muñeca

No es un mando a distancia del iPhone. El reloj tiene una página por módulo: se apunta el agua, la comida o un gasto desde ahí, se lanza la rutina de gym o la carrera, se repasa inglés, y todo vuelve al iPhone solo. Si la app del reloj se cierra a mitad de un entreno, lo recupera.

Para la esfera hay complicaciones que encajan entre las marcas de las horas: los días que faltan para la próxima prueba, la mejor hora para correr según la previsión, lo que queda del presupuesto, los kilómetros de la semana, el desgaste de las zapatillas, los objetivos del día, la lección de inglés y un phrasal verb distinto cada hora.

Y dentro de la app hay un modo esfera: la hora con números dibujados a rotulador, que se redibujan cada minuto, los kilómetros de la semana y el presupuesto en arcos, los pasos y el pulso, y el phrasal verb de la hora curvado por abajo. Con la muñeca bajada se atenúa y solo cambia la hora.
{{< /vx-block >}}

{{< vx-row stage="run" kicker="Entrenador de carrera" >}}
## Un plan de carrera que sabe cuándo callarse

El reloj lee las pruebas del calendario y monta el objetivo: distancia, tiempo y ritmo uniforme. Los avisos ocupan toda la pantalla: una palabra, la cifra enorme y el fondo verde, amarillo o rojo según cómo vas, para entenderlos de un vistazo en plena carrera. Al cerrar cada kilómetro, su ritmo y la diferencia con el plan. Y el pulso manda sobre el ritmo.

- Con el pulso alto sostenido no te pide acelerar, aunque vayas por detrás.
- Si el plan deja de salir sin forzar, lo ajusta a una llegada realista.
- Con calor previsto ofrece alargar el objetivo antes de salir y es más prudente durante la carrera.
{{< /vx-row >}}

{{< vx-row stage="widgets" kicker="Widgets" flip="true" >}}
## Lo importante, sin abrir la app

Widgets para la pantalla de inicio y la de bloqueo, con el mismo lenguaje que los avisos del reloj: cifras grandes, poco texto y el fondo del color de cómo vas. El descanso entre series sale como actividad en directo.

- Gastos: lo del mes en verde, amarillo o rojo según la previsión, cómo acabará el mes con su margen y la probabilidad de pasarte del presupuesto, y lo ahorrado.
- El agua llena el fondo según lo que llevas bebido, con botones para añadir sin entrar en la app.
- Los objetivos de hoy como un anillo con un trozo por objetivo, y los kilómetros de la semana frente a la anterior.
- Inglés: un phrasal verb distinto cada hora, o solo la expresión, para destapar el significado con un toque.
{{< /vx-row >}}

{{< vx-row stage="car" kicker="CarPlay · StandBy" >}}
## El mes de entrenos, en el salpicadero

El calendario de entrenos también vive en la pantalla del coche. Está pensado para ese sitio: números grandes, nada que tocar y sin gastar batería, porque solo se redibuja cuando cambia un día.

- El mismo widget sirve en StandBy, con el iPhone cargando en horizontal.
{{< /vx-row >}}

{{< vx-block kicker="Todo lo que lleva dentro" >}}
## Nueve módulos, una sola app
{{< /vx-block >}}

{{< vx-tiles >}}
{{< vx-tile k="Carreras" color="run" title="Previsión de tiempo para cada prueba" >}}Lee las pruebas del calendario, estima tu marca a partir de tus carreras recientes y te da el ritmo por kilómetro. Parciales, zonas de pulso y cadencia en directo, los kilómetros de cada par de zapatillas y, para Strava, cada carrera en un archivo que se sube a mano.{{< /vx-tile >}}
{{< vx-tile k="Gym" color="gym" title="Rutinas que se siguen desde el reloj" >}}Catálogo de ejercicios, series con la referencia de la última vez y temporizador de descanso que sigue visible aunque bloquees el iPhone. Cada sesión queda en Salud, también las del iPhone, y sale en un archivo, con sus series, para subirla a Strava a mano.{{< /vx-tile >}}
{{< vx-tile k="Comidas" color="warn" title="Un objetivo de kcal que se mueve contigo" >}}Reposo más la actividad real que mide Salud, así que sube a lo largo del día. Miles de alimentos sin conexión y lector de códigos de barras.{{< /vx-tile >}}
{{< vx-tile k="Gastos" color="accent" title="Cómo acabará el mes, no solo cómo va" >}}Presupuesto por categoría y por mes, gastos anuales repartidos mes a mes y una proyección de fin de mes que cuenta los fijos pendientes y tu ritmo de gasto variable, con un margen del 80 % y la probabilidad de pasarte. Unos 120 iconos por temas, y un gasto se apunta también diciéndoselo a Siri o desde el Centro de control.{{< /vx-tile >}}
{{< vx-tile k="Agua y creatina" color="water" title="Apuntar en un toque, desde donde estés" >}}Desde la app, el reloj, el widget o la esfera. El objetivo de litros es tuyo y la creatina se marca cuando la tomas.{{< /vx-tile >}}
{{< vx-tile k="Agenda y tiempo" color="accent" title="Cada evento, con su previsión" >}}Calendario y tareas del sistema en una vista. Junto a cada evento, el tiempo previsto en ese sitio y a esa hora, y un aviso antes si va a llover, hará calor o hay alerta oficial.{{< /vx-tile >}}
{{< vx-tile k="Inglés" color="gym" title="Un curso de phrasal verbs" >}}420 significados en 25 temas, con repetición espaciada, experiencia y racha. Un repaso rápido en el reloj y un phrasal verb cada hora en los widgets y la esfera. La lección, o la pregunta del día, cuenta como objetivo.{{< /vx-tile >}}
{{< vx-tile k="Logros" color="warn" title="Experiencia, niveles y medallas" >}}Cada cosa que haces suma. Más de cien medallas, una racha que premia la constancia y, a final de año, un resumen de lo corrido, lo entrenado y lo gastado.{{< /vx-tile >}}
{{< vx-tile k="Laboratorio" color="muted" title="Qué se mueve junto en tus días" >}}Cruza comida, gasto y entreno de los últimos 120 días: correlación de Pearson con su intervalo de confianza, contraste de significación y relaciones de un día para el siguiente. Enseña la nube de puntos, no solo el número.{{< /vx-tile >}}
{{< /vx-tiles >}}

{{< vx-block kicker="Cómo está hecha" >}}
## Nativa, sin servidor y sin cuentas

Todo vive en el iPhone y el reloj. Los datos de salud salen de Salud, la agenda del calendario del sistema y el tiempo de una previsión pública. No hay backend ni registro: el iPhone y el reloj se hablan directamente y cada uno guarda lo suyo.

La interfaz usa una paleta con dos valores por color, de modo que la app y sus widgets siguen el aspecto claro u oscuro del sistema, y todos los textos están en español e inglés. Hay ocho colores de acento para elegir, todos con contraste suficiente para leer bien en claro y en oscuro, cada uno con su icono a juego, y la pantalla Hoy se ordena a tu gusto.
{{< /vx-block >}}
