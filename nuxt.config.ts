// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: ['@nuxt/eslint', '@pinia/nuxt', '@nuxtjs/tailwindcss', '@nuxt/fonts'],
  devtools: { enabled: true },
  css: ['~/assets/style.css'],
  runtimeConfig: {
    public: {
      apiBase: 'https://cms.test.ksfr.tech/api/v1',
    },
  },
  compatibilityDate: '2025-07-15',
  eslint: {
    config: {
      stylistic: true,
    },
  },
  fonts: {
    families: [
      {
        name: 'Montserrat',
        provider: 'google',
        weights: [300, 400, 500, 600, 700],
        styles: ['normal'],
      },
    ],
  },
})
