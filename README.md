# Juan Alvarenga — Portafolio

Sitio de una sola página, bilingüe (ES/EN), que exhibe mis proyectos publicados en GitHub.
Construido con HTML/CSS/JavaScript plano (módulos ES), sin paso de build ni dependencias de ejecución.

## Estructura

- `index.html` — estructura de la página (proyectos, habilidades, contacto).
- `styles.css` — estilo visual (tema oscuro, un color de acento).
- `data.js` — datos del portafolio: perfil, proyectos, habilidades y contacto (bilingüe ES/EN).
- `render.js` — funciones puras que generan el HTML del catálogo y las habilidades.
- `i18n.js` — selección y persistencia del idioma.
- `main.js` — conecta los datos con la página y maneja el selector de idioma.
- `tests/` — pruebas unitarias de `data.js`, `i18n.js` y `render.js`.

## Desarrollo local

No hay paso de build. Los módulos ES requieren servirse por HTTP (no abrir `index.html` con `file://`):

```bash
py -m http.server 5500
# o: python -m http.server 5500
# luego abrir http://localhost:5500
```

## Pruebas

```bash
npm test
# equivale a: node --test
```

Requiere Node.js 18 o superior. No hay que instalar nada (`node --test` es el runner integrado de Node).

## Agregar un proyecto nuevo

Añade una entrada al array `projects` en `data.js` con `name`, `repo`, `stack` y `description` (`es`/`en`).
No hace falta tocar el resto del sitio.
