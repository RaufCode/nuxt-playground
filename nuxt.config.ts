// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxtjs/tailwindcss'],
  app: {
    head: {
      title: 'Nuxt 3 + Tailwind CSS',
      meta: [
        { name: 'name', content: 'everything about nuxt four' },
        { charset: 'utf-8' },
        { name: 'description', content: 'A Nuxt 3 project with Tailwind CSS' }
      ],
      link: [{ rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }]
    }
  }
})