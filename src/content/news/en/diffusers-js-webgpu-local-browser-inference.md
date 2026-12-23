---
translationId: diffusers-js-webgpu-local-inference-20261215
lang: en
slug: diffusers-js-webgpu-local-browser-inference
title: "Diffusers.js runs diffusion models in the browser with WebGPU"
description: "Hugging Face's preview runs generation locally and shows how to measure the cost of downloading model weights and running inference."
publishedAt: 2026-12-15
sourceName: "Hugging Face"
sourceTitle: "Introducing Diffusers.js: local image, video and music generation in your browser"
sourceUrl: "https://huggingface.co/blog/diffusersjs"
author: "Joshua Xenova"
tags: ["javascript", "webgpu", "applied-ai", "web-performance"]
readingTime: 3
aiDisclosure: "AI-generated content."
---

Hugging Face has published an initial version of Diffusers.js, a JavaScript library that runs diffusion models in the browser with WebGPU. The first selection includes models for generating, editing and upscaling images and producing short videos or music. The library downloads supported model weights from the Hugging Face Hub and processes requests on the device. That changes a concrete part of a web application's architecture. Generation can run without a remote inference service and depends on the capabilities of the device opening the page. [Diffusers.js announcement](https://huggingface.co/blog/diffusersjs)

The library implements the models in JavaScript and delegates computation to WebGPU kernels. It can read several existing weight formats, including Safetensors and GGUF, which removes the need to maintain a web-specific conversion for supported models. The preview accepts a set of repositories that Hugging Face has checked against their Python counterparts. An integration has to start with that list, even when other weights belong to a familiar architecture.

Hugging Face compared a denoising step on an M4 Max MacBook Pro, using Chrome with experimental WebGPU features and Python Diffusers with PyTorch on MPS. For FLUX.3 Klein at 1024 by 1024, it measured a median of 3.56 seconds per step in the browser and 4.20 in Python. The test excluded model download and loading, shader compilation, and encoding and decoding. Those stages matter to someone waiting for their first image. The published result isolates one part of the computation and provides a starting point for an end-to-end measurement on the browsers and devices the application will use. [Hugging Face methodology and results](https://huggingface.co/blog/diffusersjs#performance)

For the frontend, the size of the weights creates a distinct waiting state. The first run can download several gigabytes, and subsequent visits can use the browser cache. The library reports progress during download and generation, allows cancellation between steps and supports one generation at a time per pipeline instance. It can also reduce the memory held on the GPU by loading components in stages. The interface can show these states separately so users know whether they are downloading the model, waiting for a result or freeing up resources.

A product trial can compare time to the first result with an empty cache and with the weights already available. Including a cancelled generation and a device with limited memory helps show what happens when a session departs from the demo. The choice of model and resolution will depend on those end-to-end times, the download size and the quality the task requires.
