// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: [
    '@nuxt/content',
    '@nuxtjs/tailwindcss',
    '@nuxtjs/color-mode',
  ],
  colorMode: {
    classSuffix: '',
    preference: 'system',
    fallback: 'light',
    storageKey: 'theme',
  },
  tailwindcss: {
    cssPath: '~/assets/css/tailwind.css',
    configPath: 'tailwind.config.js',
    exposeConfig: false,
  },
  app: {
    head: {
      title: 'Toufique Zaman Topu',
      meta: [
        { name: 'description', content: 'The web journal of Toufique Zaman Topu — cybersecurity, OSINT, bug bounty and field notes.' },
        { property: 'og:title', content: 'Toufique Zaman Topu' },
        { property: 'og:description', content: 'Cybersecurity researcher, ethical hacker and founder of Bug Mohol.' },
        { property: 'og:type', content: 'website' },
        { property: 'og:url', content: 'https://zaman-topu.is-a.dev/' },
        { property: 'og:image', content: 'https://zaman-topu.is-a.dev/og.png' },
        { name: 'twitter:card', content: 'summary_large_image' },
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Anek+Bangla&family=Open+Sans&family=Righteous&display=swap' },
        { rel: 'stylesheet', href: 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css', crossorigin: 'anonymous', referrerpolicy: 'no-referrer' },
      ],
    },
  },
  devtools: { enabled: true },
  compatibilityDate: '2024-04-03',
})