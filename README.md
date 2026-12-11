# focus-fitness-web

Focus Fitness · Reseñas y propinas

Web app única para el equipo de Focus Fitness: sin perfiles individuales ni fotos de personas. Muestra la identidad real del gimnasio (logo y colores teal sobre negro), el acceso directo a la reseña de Google y el alias de Mercado Pago para dejar una propina.

## Verla

```bash
npm run dev
```

Luego entrar en `http://localhost:5174`. El servidor es propio y no requiere instalar dependencias (`npm install` no es necesario). Para usar otro puerto: `PORT=3000 npm run dev`. Si el puerto está ocupado, se prueba automáticamente con el siguiente.

También se puede abrir `index.html` directamente, aunque el portapapeles funciona mejor sirviendo por HTTP.

## Datos reales usados

- **Nombre:** Focus Fitness.
- **Reseñas:** [share.google/HAegUnw1rmNI2N9YA](https://share.google/HAegUnw1rmNI2N9YA) (ficha de Google del gimnasio).
- **Propina:** alias de Mercado Pago `focus.26.cp`. **No se modifica.**
- **Paleta:** teal `#1be8c3` extraído del logo real, con acentos `#5ff5da` / `#0b8f78` y fondo negro `#050807`.
- **Tipografías:** `Anton` (títulos, estilo condensed heavy como el logo), `Barlow` y `Barlow Condensed` (texto y etiquetas).

## Personalizar

Toda la información editable está en el objeto `SITE` de `app.js`:

```js
const SITE = {
  reviewUrl: "https://share.google/HAegUnw1rmNI2N9YA",
  reviewHint: "Google Reviews · Focus Fitness",
  thanks: "¡Gracias por entrenar con Focus!",
  aliases: [
    { label: "Mercado Pago · equipo", value: "focus.26.cp", kind: "alias", brand: "mp", tint: "#e7fff8", ink: "#04332a" }
  ]
};
```

- **`kind`:** `"alias"` o `"cvu"`; controla los textos de copiado ("Alias copiado: …").
- **Logos disponibles:** `mp`, `nequi`, `astropay` y `generic`.
- **Colores de cada alias:** `tint` (fondo) e `ink` (texto).
- **Textos del lugar:** título, tagline y pie de página están en `index.html`.

## Comportamiento

- Tocar la tarjeta del alias copia `focus.26.cp` y muestra una confirmación; el icono cambia a ✔. Si el navegador bloquea la copia, se selecciona el alias para copiarlo manualmente.
- "Dejá tu reseña de Focus Fitness" abre el link de reseña de Google en una pestaña nueva.
- Splash de bienvenida con logo animado; se cierra sola, por clic, botón "Entrar" o teclado.
- Diseño adaptable con áreas seguras para notch, soporte para `prefers-reduced-motion` y navegación por teclado.

## Archivos

- `index.html` — estructura, textos y datos de Focus Fitness.
- `styles.css` — diseño, paleta del logo, trama de fondo, animaciones y responsive.
- `app.js` — configuración, render de alias y copia al portapapeles.
- `server.js` — servidor de desarrollo usado por `npm run dev`.
- `package.json` — scripts del proyecto.
- `netlify.toml` — cabeceras de seguridad para el despliegue.
- `assets/logo-focus.svg` — logo de Focus Fitness (reproducción vectorial del logo real; reemplazable por el PNG oficial cuando se disponga).

> Nota: este repositorio es una base nueva. El historial y el remoto del proyecto anterior (Nina Spa) se eliminaron a propósito.
