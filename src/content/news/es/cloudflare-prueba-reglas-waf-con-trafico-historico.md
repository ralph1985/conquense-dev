---
translationId: cloudflare-waf-traffic-history-rule-validation-20261222
lang: es
slug: cloudflare-prueba-reglas-waf-con-trafico-historico
title: "Cloudflare prueba reglas de firewall contra una semana de tráfico real"
description: "La beta de Autonomous WAF agrupa solicitudes en el tiempo y evalúa cada regla propuesta contra el tráfico anterior de la aplicación."
publishedAt: 2026-12-22
sourceName: "Cloudflare Blog"
sourceTitle: "Introducing Autonomous WAF: the attack is in the pattern"
sourceUrl: "https://blog.cloudflare.com/autonomous-waf/"
author: "Juan Miguel Cejuela, Denzil Correa y Daniele Molteni"
tags: ["seguridad-web", "waf", "observabilidad"]
readingTime: 3
aiDisclosure: "Contenido generado automáticamente con IA."
---

Cloudflare anunció el 22 de diciembre una beta cerrada de Autonomous WAF, una capa de detección que revisa el tráfico reciente de una aplicación y propone reglas al equipo que la opera. En esta fase, la decisión de aplicar cada regla sigue en manos del cliente. El detalle técnico más relevante es que Cloudflare prueba la propuesta contra siete días de registros de esa misma aplicación antes de mostrarla. Así, la alerta puede acompañarse de una estimación del tráfico legítimo que se vería afectado. [Anuncio técnico de Cloudflare](https://blog.cloudflare.com/autonomous-waf/)

Un firewall de aplicaciones web suele evaluar cada solicitud mientras pasa por el servicio. Esa intervención inmediata resulta útil ante patrones conocidos. Algunas anomalías requieren otra escala de observación. En uno de los casos descritos por Cloudflare, el volumen de peticiones a documentos internos superó en más de 25 veces el habitual durante un intervalo de quince minutos. Cada consulta tenía una apariencia normal. El volumen y la concentración de peticiones hicieron visible el incidente al observarlas juntas. [Datos de Cloudflare sobre la beta](https://blog.cloudflare.com/autonomous-waf/)

La beta compara el tráfico por zona con su propio historial aproximadamente cada diez minutos. Una primera etapa estadística selecciona desviaciones y un modelo ligero ayuda a distinguir las candidatas de cambios legítimos, como el aumento de actividad tras un despliegue. Si el análisis confirma una sospecha, la plataforma genera una alerta con un enlace a los registros pertinentes. La propuesta de regla pasa por una evaluación adicional: Cloudflare calcula qué parte del incidente habría cubierto y qué solicitudes de la semana previa también habrían coincidido. [Arquitectura de detección y validación](https://blog.cloudflare.com/autonomous-waf/)

Durante las primeras 65 horas, Cloudflare contabilizó 30 alertas que se agruparon en 15 detecciones repartidas entre cuatro de las 17 zonas inscritas. Solo 13 alertas incluyeron una regla recomendada para solicitar una comprobación adicional al cliente web. Son resultados preliminares del proveedor, con una muestra reducida y una campaña prolongada que concentró buena parte de las alertas. Contar alertas, agruparlas por incidente y medir cuántas admiten una intervención con impacto limitado responde a tres preguntas operativas distintas. [Resultados iniciales de la beta](https://blog.cloudflare.com/autonomous-waf/)

La semana de referencia también tiene límites. Un cierre mensual, una importación manual o una campaña puntual pueden generar tráfico legítimo que esa ventana nunca observó. Una regla que parece precisa al reproducir el pasado todavía necesita la revisión del equipo que conoce esos flujos. El enfoque documentado aporta un criterio concreto para esa revisión: junto a la evidencia que justifica intervenir, el operador recibe una estimación del alcance de la intervención y puede valorar las consecuencias para los usuarios antes de aplicar el cambio.
