# Video de servicios destacados

La composición de HyperFrames de HeyGen está en `index.html`. Dura 27,5 segundos y contiene cuatro escenas de servicios y una escena final con `assets/foto-acuerdo.png`. Los gráficos SVG y las animaciones se editan en el mismo archivo.

Para volver a exportar, instalá Node.js 22.19 o posterior, FFmpeg y FFprobe. Desde esta carpeta ejecutá el siguiente comando con Chrome disponible para HyperFrames.

```sh
npx hyperframes@0.10.46 render --fps 30 --quality looks --output ../../src/assets/videos/featured-services.mp4
```

El video se reproduce sin audio y usa gráficos y texto para comunicar los servicios. La portada del sitio se guarda en `src/assets/videos/featured-services-poster.jpg` y se puede extraer del video en el segundo 2,5.
