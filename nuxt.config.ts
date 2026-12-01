// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  css: ['~/assets/css/main.css'],
  vite: {
    plugins: [tailwindcss()]
  },
  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      title: 'Koem SoTheaRith — Full Stack Developer',
      meta: [
        {
          name: 'description',
          content:
            'Portfolio of Koem SoTheaRith, a Full Stack Developer in Phnom Penh, Cambodia building fast, scalable, and user-friendly web applications with Nuxt.js, Vue.js, Laravel, PHP, and MySQL.'
        },
        { name: 'theme-color', content: '#faf3ef' },
        { property: 'og:title', content: 'Koem SoTheaRith — Full Stack Developer' },
        {
          property: 'og:description',
          content:
            'Portfolio of Koem SoTheaRith, a Full Stack Developer in Phnom Penh, Cambodia building fast, scalable, and user-friendly web applications.'
        },
        { property: 'og:type', content: 'website' },
        { name: 'twitter:card', content: 'summary' }
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: 'anonymous' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Instrument+Sans:ital,wght@0,400..700;1,400..700&family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400;500&display=swap'
        }
      ]
    }
  }
})
