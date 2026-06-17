// // @ts-check
// import { defineConfig } from 'astro/config';

// import svelte from '@astrojs/svelte';

// import mdx from '@astrojs/mdx';

// import sitemap from '@astrojs/sitemap';

// // https://astro.build/config
// export default defineConfig({
//   integrations: [svelte(), mdx(), sitemap()]
// });

// @ts-check
import { defineConfig } from 'astro/config'
import svelte from '@astrojs/svelte'
import mdx from '@astrojs/mdx'
import sitemap from '@astrojs/sitemap'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  site: 'https://tudominio.com',

  output: 'static',

  integrations: [
    svelte(),
    mdx(),
    sitemap(),
  ],

  vite: {
    plugins: [tailwindcss()],
  },

  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en'],
    routing: {
      prefixDefaultLocale: true,
    },
  },
})