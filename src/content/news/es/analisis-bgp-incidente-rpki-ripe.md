---
translationId: cloudflare-rpki-bgp-outage-analysis-20261218
lang: es
slug: analisis-bgp-incidente-rpki-ripe
title: "El análisis del incidente RPKI de RIPE muestra efectos medibles en BGP"
description: "Cloudflare y RIPE NCC examinan cómo un certificado de confianza no válido temporalmente afectó a las rutas, la visibilidad y el volumen de actualizaciones BGP."
publishedAt: 2026-12-18
sourceName: "Cloudflare Blog"
sourceTitle: "Observing BGP during an RPKI outage"
sourceUrl: "https://blog.cloudflare.com/bgp-during-rpki-outage/"
author: "Bryton Herdes y Ties de Kock"
tags: ["security", "networking", "systems", "reliability"]
readingTime: 6
aiDisclosure: "Contenido generado automáticamente con IA."
---

Un análisis publicado por Cloudflare y RIPE NCC muestra cómo un fallo breve en la publicación de un certificado RPKI se propagó hasta afectar al enrutamiento de Internet. El informe examina datos de BGP del incidente del 18 de noviembre y deja una enseñanza operativa concreta: una capa diseñada para validar rutas también puede convertirse en un punto de fragilidad si los validadores y las políticas de los operadores reaccionan de forma distinta ante un fallo.

El problema comenzó cuando el certificado de la autoridad de confianza de RIPE NCC estuvo disponible hasta unos quince minutos antes de que empezara su periodo de validez. Los validadores que descargaron ese certificado no válido temporalmente podían perder los datos de validación asociados a esa raíz. Como el certificado ocupa la parte superior de la jerarquía RPKI, un error en ese punto puede invalidar la información que depende de él.

El artículo compara registros de acceso al certificado con datos de los colectores RIPE RIS. Los autores reconstruyeron sesiones BGP activas y usaron una instantánea previa de los VRP —los datos derivados de autorizaciones de origen de ruta— para clasificar los anuncios. Esta metodología importa: permite observar tanto qué rutas aparecieron o desaparecieron como el momento en que los sistemas volvieron a recuperar información válida.

Durante el incidente, miles de anuncios que antes eran inválidos se hicieron visibles para los colectores. Al faltar los datos de validación, esos prefijos pasaron a estado «NotFound», que muchas redes aceptan. El informe también detectó hasta 85 prefijos previamente válidos que dejaron de verse cuando pasaron a ese estado, lo que apunta a redes que filtran rutas «NotFound». Esa política puede retirar rutas legítimas cuando falla temporalmente el sistema que aporta los datos de validación.

Los autores observaron además un aumento extraordinario de mensajes BGP UPDATE. Parte del tráfico adicional se asoció a redes que propagan el estado RPKI en comunidades BGP: cuando un prefijo cambiaba de «Valid» a «NotFound» y después volvía a «Valid», se generaban actualizaciones y cambios de ruta innecesarios. El artículo recomienda no exportar esos estados como atributos transitivos y seguir la guía RFC 10102.

Hay dos medidas prácticas destacadas. La primera es implementar RFC 10097, que define reglas para manejar certificados antiguos o todavía no válidos y reduce el riesgo de que rompan la validación. La segunda es que la validación de origen acepte rutas tanto «Valid» como «NotFound»; rechazar las segundas puede convertir una interrupción de RPKI en una interrupción de tráfico para clientes.

El estudio no afirma que todas las redes sufriesen la misma consecuencia: el impacto dependió de la implementación del validador y de las reglas de filtrado. Su valor técnico reside precisamente en cruzar estándares, registros y datos de enrutamiento para mostrar cómo decisiones locales de resiliencia pueden amplificar o contener una incidencia compartida.
