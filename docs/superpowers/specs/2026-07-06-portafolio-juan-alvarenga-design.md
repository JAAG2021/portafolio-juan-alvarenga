# Portafolio Juan Alvarenga — Diseño

## Objetivo

Sitio web personal tipo catálogo que exhibe los proyectos de Juan Alvarenga, cada uno enlazado a su repositorio de GitHub. Uso: marca personal / networking (no búsqueda activa de empleo ni de clientes freelance).

## Alcance

Sitio estático de una sola página, bilingüe (español/inglés), sin backend ni build step. Despliegue en Vercel o Netlify conectado a un repo de GitHub dedicado al portafolio.

## Estructura de secciones

1. **Header**: nombre "Juan Alvarenga", tagline corta, selector de idioma (texto "ES / EN", sin banderas), íconos/links de contacto siempre visibles (email, LinkedIn, GitHub).
2. **Catálogo de proyectos**: grid de tarjetas. Cada tarjeta contiene:
   - Nombre del proyecto
   - Descripción breve (1-2 líneas, en el idioma activo)
   - Badges del stack tecnológico
   - Botón "Ver en GitHub" enlazando al repo
   - Explícitamente fuera de alcance por decisión del usuario: screenshot/imagen del proyecto, link a demo en vivo.
3. **Habilidades**: agrupadas por categoría (no lista plana):
   - **Frontend**: React, Vite, Tailwind CSS, TanStack Router/Start, Radix UI
   - **Backend**: Python, FastAPI, Node.js, PyTorch, WebSockets, MQL5
   - **Marketing/Ads**: Meta Ads (Facebook/Instagram), automatización de campañas
   - **Herramientas**: Git/GitHub, Streamlit, Telegram Bot API, MetaTrader 5, Lovable.dev, agentes de IA (Claude Code)
4. **Contacto**: botones/íconos directos a:
   - Email: jaagsolutions@gmail.com
   - Email: inverjaag@gmail.com
   - LinkedIn: www.linkedin.com/in/juan-antonio-alvarenga-galindo-b609b4163
   - GitHub: https://github.com/JAAG2021
5. Explícitamente fuera de alcance: sección "Sobre mí".

## Contenido de proyectos (catálogo inicial)

El catálogo se diseña para crecer: agregar un proyecto nuevo es agregar una entrada más al array de datos, sin tocar el resto del sitio. Los 4 proyectos iniciales:

| Proyecto | Repo | Descripción (ES) | Stack |
|---|---|---|---|
| TRANSFORMER | https://github.com/JAAG2021/TRANSFORMER | Bot de trading algorítmico para MetaTrader, desarrollado en su lenguaje nativo MQL5. | MQL5 |
| KronosJaag | https://github.com/JAAG2021/KronosJaag | Ecosistema de trading algorítmico con IA para MetaTrader 5: modelo de predicción de precios, servidor FastAPI, Expert Advisor MQL5 y dashboard de monitoreo en tiempo real. | Python, FastAPI, PyTorch, MQL5, Streamlit, WebSockets, Telegram Bot API |
| jaagsolutions-paperclip | https://github.com/JAAG2021/jaagsolutions-paperclip | Personalización y despliegue del orquestador de agentes de IA open-source "Paperclip" para uso interno en JAAG Solutions. | Node.js, React, TypeScript |
| lawyers-seguros-web | https://github.com/JAAG2021/lawyers-seguros-web | Sitio web de marketing para un despacho de abogados/corredores de seguros, diseñado en Lovable y personalizado a nivel de código. | React, TanStack Start/Router, Vite, Tailwind CSS, Radix UI |

Las traducciones al inglés de estas descripciones se producen 1:1 durante la implementación (mismo contenido, sin cambios de alcance).

**Nota de seguridad**: para que el botón "Ver en GitHub" funcione para cualquier visitante, cada repo debe ser público. Ya se escaneó el working tree e historial completo de git de KronosJaag, jaagsolutions-paperclip y lawyers-seguros-web en busca de secretos (API keys, tokens, credenciales) — no se encontraron secretos reales expuestos. TRANSFORMER no tiene copia local en esta máquina y no ha sido escaneado; el usuario debe revisarlo (o dar acceso para revisarlo) antes de hacerlo público. Adicionalmente, se detectó un token de GitHub expuesto en la configuración local de git del repo KronosJaag (no en el contenido del repo) — el usuario fue notificado para revocarlo, independiente de este proyecto.

## Idioma / i18n

- Español por defecto.
- Botón de texto "ES / EN" en el header cambia el idioma activo.
- Todos los strings (UI fija + contenido de proyectos/habilidades) viven en un objeto de traducciones en `data.js`.
- La preferencia de idioma se guarda en `localStorage` y se restaura en visitas futuras.

## Estilo visual

Portafolio de desarrollador minimalista en modo oscuro:
- Fondo casi negro, un solo color de acento (azul/violeta eléctrico).
- Tipografía sans-serif limpia para texto general; tipografía monoespaciada para los badges de stack tecnológico.
- Grid de tarjetas con borde sutil y hover suave, espaciado generoso.

## Enfoque técnico

HTML/CSS/JS plano sin build step ni dependencias, elegido sobre Astro y React+Vite por simplicidad de mantenimiento dado el tamaño del contenido (catálogo pequeño, sin lógica compleja más allá del selector de idioma).

Archivos:
- `index.html` — marcado semántico de las 4 secciones.
- `styles.css` — estilo visual (variables CSS para color de acento/tema).
- `data.js` — objeto de datos: perfil, proyectos (bilingüe), habilidades agrupadas, contacto.
- `script.js` — renderiza catálogo y habilidades desde `data.js`, maneja el toggle de idioma y persistencia en `localStorage`.

## Despliegue

- Requiere un repositorio de GitHub dedicado al portafolio: `portafolio-juan-alvarenga` (ajustable si el usuario prefiere otro nombre al momento de crearlo).
- `gh` CLI no está autenticado en esta máquina; la creación del repo remoto y el primer push se coordinan durante la implementación (login de `gh` o creación manual del repo por el usuario).
- Una vez conectado el repo a Vercel o Netlify, el despliegue es automático en cada push — no requiere configuración de build.

## Extensibilidad

Agregar un proyecto nuevo al catálogo en el futuro = agregar una entrada al array de proyectos en `data.js` (nombre, repo, descripción ES/EN, stack). No requiere cambios en `index.html`, `styles.css` ni la lógica de `script.js`.
