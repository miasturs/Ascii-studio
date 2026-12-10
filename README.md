# ASCII Studio

Aplicación web para convertir imágenes y la cámara en vivo en arte ASCII y otros efectos visuales, con un editor profesional integrado. Funciona en computadora y teléfono, sin instalación ni servidor: solo archivos estáticos.

## Estructura

```
├── index.html        # Interfaz (HTML)
├── css/
│   └── styles.css    # Estilos
├── js/
│   ├── ascii.js      # Motor de efectos, cámara en vivo, estilos, exportación y deshacer/rehacer
│   └── editor.js     # Editor profesional (pinceles, selecciones, mezcla de estilos)
└── README.md
```

> `ascii.js` debe cargarse **antes** que `editor.js`, porque el editor usa funciones y variables del motor.

## Cómo usarla

Abre `index.html` en el navegador o publícala con **GitHub Pages** (Settings → Pages → rama `main`, carpeta `/root`).
La cámara en vivo requiere HTTPS (GitHub Pages ya lo da) o `localhost`.

## Modos

- **Editor** – editor profesional en pantalla completa (se abre con una imagen cargada).
- **Imagen** – convierte una imagen con el efecto elegido.
- **En vivo** – aplica el efecto en tiempo real con la cámara y permite tomar fotos.

## Características

- 30+ estilos de la biblioteca y estilos propios guardables (se guardan en el navegador).
- Efectos: ASCII, lluvia Matrix, medios tonos, puntos, bloques, hexágonos, dithering, pixel sort, VHS, contornos y más.
- Personalización de densidad, letras, color, paletas, brillo, contraste, grano, viñeta, resplandor y glitch.
- Zoom y antes/después (mantén presionado en teléfono; botón o `Espacio` en computadora).
- Exportar a PNG, SVG, GIF animado, video y texto.
- **Deshacer / Rehacer** en el modo ASCII: ajustes, estilos, paletas y giros/volteos.
- Editor profesional: suavizado, pinceles personalizables, selección por zonas, pinceles de mezcla, clonar, restaurar y más.

## Atajos de teclado

| Atajo | Acción |
|---|---|
| `Ctrl/Cmd + Z` | Deshacer |
| `Ctrl/Cmd + Mayús + Z` o `Ctrl/Cmd + Y` | Rehacer |
| `Espacio` (mantener) | Ver el original |
| `+` / `-` / `0` | Acercar / alejar / restablecer zoom |

En el editor profesional: `M` rectángulo, `L` lazo, `W` varita, `B` pincel, `E` borrador, `H` mano, `S` suavizar, `C` clonar, `I` cuentagotas, `R` restaurar, `[` / `]` tamaño del pincel, `Ctrl + A/D/I` seleccionar todo / quitar / invertir.

## Notas

- El historial de deshacer se reinicia al abrir otra imagen o tomar una foto.
- Las fuentes (Inter e IBM Plex Mono) se cargan desde Google Fonts; sin conexión se usa una fuente del sistema.

## Cambios de la versión 11

- **Texto**: ya se ve al escribirlo. Se corrigió un error de dibujo que impedía mostrar texto, imágenes colocadas, transformaciones y capas con opacidad o modo de mezcla. El color por defecto es blanco y, si no eliges uno, se ajusta solo (claro u oscuro) según el fondo. Si la herramienta Texto está activa, escribir en el cuadro coloca el texto en el centro.
- **Pestañas de proyectos**: se pueden arrastrar para reordenarlas (ratón y táctil) y el orden se conserva.
- **Editor ↔ estudio ASCII**: «Editor» vuelve al mismo proyecto en vez de crear uno duplicado; el resultado ASCII vuelve a la capa/lienzo de origen y se ajusta a su tamaño; el encabezado ya no se desborda en el teléfono.
- Atajos de teclado funcionan aunque el último control tocado sea un deslizador; `[` y `]` cambian el tamaño del pincel también con valores pequeños; cancelar un texto ya no deja una capa vacía; tipografías genéricas (serif, monospace…) y Abril Fatface, Alfa Slab One y Audiowide se aplican correctamente.
