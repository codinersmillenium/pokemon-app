// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  css: [
    '~/assets/css/style.css',
    '~/assets/css/tailwind.css'
  ],
  vite: {    
    plugins: [      
      tailwindcss(),    
    ],  
  },
  app: {
    head: {
      title: 'Pokemon - Web Demo',
      meta: [
        { name: 'description', content: 'Demo website showcasing a list of Pokemon using the PokeAPI.' },
        { name: 'robots', content: 'index, follow' },

        { property: 'og:title', content: 'Pokemon - Web' },
        { property: 'og:description', content: 'Pokemon' },
        { property: 'og:image', content: '/logo/logo.png' },
        { property: 'og:type', content: 'website' },

        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:title', content: 'Pokemon Region 1 | Demo Pokedex' },
        { name: 'twitter:image', content: '/favicon.png' },
      ],
      link: [
        {
          rel: 'icon',
          type: 'image/png',
          href: '/logo/pokeball.png',
        },
      ],
    },
  },
})
