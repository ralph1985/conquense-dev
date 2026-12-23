---
translationId: diffusers-js-webgpu-local-inference-20261215
lang: es
slug: diffusers-js-webgpu-inferencia-local-navegador
title: "Diffusers.js ejecuta modelos de difusión en el navegador con WebGPU"
description: "La versión preliminar de Hugging Face permite generar contenido en local y muestra cómo medir el coste de descargar pesos y ejecutar la inferencia."
publishedAt: 2026-12-15
sourceName: "Hugging Face"
sourceTitle: "Introducing Diffusers.js: local image, video and music generation in your browser"
sourceUrl: "https://huggingface.co/blog/diffusersjs"
author: "Joshua Xenova"
tags: ["javascript", "webgpu", "ia-aplicada", "rendimiento-web"]
readingTime: 3
aiDisclosure: "Contenido generado automáticamente con IA."
---

Hugging Face ha publicado una primera versión de Diffusers.js, una biblioteca JavaScript que ejecuta modelos de difusión en el navegador con WebGPU. La selección inicial incluye modelos para generar y editar imágenes, aumentar su resolución y producir vídeos cortos o música. La biblioteca descarga los pesos de modelos compatibles desde Hugging Face Hub y procesa las solicitudes en el dispositivo. Para una aplicación web, el cambio de arquitectura es concreto. La generación puede prescindir de un servicio remoto de inferencia y pasa a depender de la capacidad del dispositivo que abre la página. [Presentación de Diffusers.js](https://huggingface.co/blog/diffusersjs)

La biblioteca implementa los modelos en JavaScript y delega operaciones de cálculo en kernels de WebGPU. Puede leer varios formatos de pesos existentes, entre ellos Safetensors y GGUF, lo que evita mantener una conversión específica para la web en los modelos admitidos. La versión preliminar acepta un conjunto de repositorios que Hugging Face ha contrastado con sus modelos en Python. La integración tiene que partir de esa lista, incluso cuando otros pesos correspondan a una arquitectura conocida.

Hugging Face comparó un paso de eliminación de ruido en un MacBook Pro con M4 Max usando Chrome con funciones experimentales de WebGPU y Python Diffusers con PyTorch sobre MPS. Para FLUX.3 Klein a 1024 por 1024, obtuvo una mediana de 3,56 segundos por paso en el navegador y 4,20 en Python. El ensayo dejó fuera la descarga y carga del modelo, la compilación de shaders y la codificación y decodificación. Esas fases importan a quien espera la primera imagen. El resultado publicado permite estudiar una parte del cálculo y plantear una medición de extremo a extremo con los navegadores y equipos que utilizará la aplicación. [Metodología y resultados de Hugging Face](https://huggingface.co/blog/diffusersjs#performance)

Para el frontend, el tamaño de los pesos introduce un estado de espera propio. La primera ejecución puede descargar varios gigabytes, y las visitas posteriores pueden recurrir a la caché del navegador. La biblioteca ofrece progreso durante la descarga y la generación, permite cancelar entre pasos y admite una generación simultánea por instancia del pipeline. También permite reducir la memoria mantenida en la GPU cargando los componentes por etapas. Esos estados se pueden expresar en la interfaz por separado para que el usuario sepa si está descargando el modelo, esperando un resultado o liberando recursos.

Un ensayo de producto puede comparar el tiempo hasta el primer resultado con la caché vacía y con los pesos ya disponibles. Incluir una generación cancelada y un equipo con memoria limitada ayuda a observar qué ocurre cuando la sesión se aparta de la demostración. La elección del modelo y de la resolución dependerá de esos tiempos completos, del volumen de descarga y de la calidad que exija la tarea.
