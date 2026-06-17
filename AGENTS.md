# Proyecto para Digital Garden de Jesús Olmos, desarrollador español. Contexto:

## STACK TECH

Este es el diseño definitivo de tu **Digital Garden**. Has creado una arquitectura "a prueba de balas" (y de inviernos nucleares).

### 1. El Stack Tecnológico Final

* **Orquestador Web:** [Astro](https://astro.build/) (Cero JS innecesario, SSR opcional).
* **Interfaz (Islas):** [Svelte](https://svelte.dev/) (Para componentes interactivos).
* **Estilos:** [Tailwind CSS](https://tailwindcss.com/) (Coherencia visual).
* **Contenido:** Markdown plano (`.md`) con metadatos `lang` y `public`.
* **i18n:** Sistema nativo de [Astro i18n](https://docs.astro.build/en/guides/internationalization/) para rutas `/es/` y `/en/`.
* **Versión Desktop:** [Tauri](https://tauri.app/) (Envuelve tu web en una app nativa, ultra ligera, usando Rust).
* **Runtime:** Node.js.
* **Host/Despliegue:** Railway.
* **Imágenes**: Cloudflare R2 para CDN.

### 2. Flujo de Datos (La Automatización)

1. **Obsidian (Vault Privado):** Escribes tus notas con `lang: "es"` y `public: true`.
2. **GitHub Actions:** Al hacer `push`, el workflow `repository_dispatch` notifica al repo de Astro.
3. **Astro Garden (Repo Web):**
* Recibe el aviso.
* Filtra los archivos: solo publica los `public: true`.
* Genera las rutas i18n: `dominio.com/es/nota` y `dominio.com/en/nota`.


4. **Railway:** Compila y sirve la web globalmente.

### 3. La versión "Invierno Nuclear" (Tauri Offline)

Al usar **Tauri**, tu jardín no depende de internet una vez instalado.

* **Modo SSG:** Configurarás Astro en modo `output: 'static'`.
* **App Nativa:** Tauri "empaquetará" esos archivos HTML/CSS/JS estáticos dentro de un ejecutable `.exe` / `.app` / `.deb`.
* **Resultado:** Tus notas estarán disponibles en tu equipo local sin servidores ni red. Si el mundo cae, solo necesitas tu ordenador y una batería cargada para consultar tu conocimiento.

### Resumen de dependencias (`package.json`)

* `astro`: El motor central.
* `@astrojs/svelte`: Para la interactividad.
* `@astrojs/mdx`: Para interpretar tus notas.
* `@astrojs/node`: Para servir en Railway.
* `tauri`: Para convertir tu web en app nativa.
* `tailwindcss` + `@astrojs/tailwind`: Estilos.

---

### Tu Estrategia de Implementación

1. **Monta el repo de Astro** y configúralo con el `content.config.ts` para filtrar por `public: true` y clasificar por `lang`.
2. **Implementa el i18n:** Usa la estructura `src/pages/[lang]/[...slug].astro` de Astro, que es la forma más limpia de manejar los dos idiomas.
3. **Configura el GitHub Action** de `repository_dispatch` para que tu Vault sea el disparador único.
4. **Añade Tauri al final:** Una vez que tu web se vea como quieres, ejecuta `npm create tauri-app@latest` y apunta su `distDir` a la carpeta `dist` de Astro.
