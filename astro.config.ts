import { defineConfig } from 'astro/config'
import mdx from '@astrojs/mdx'
import sitemap from '@astrojs/sitemap'
import UnoCSS from 'unocss/astro'
import vue from '@astrojs/vue'
import partytown from '@astrojs/partytown'

export default defineConfig({
  site: 'https://www.ranak.dev',
  server: {
    port: 3000,
  },
  redirects: {
    '/github': 'https://github.com/Ranakghosh7',
    '/gh': 'https://github.com/Ranakghosh7',
    // TODO: point these at my LinkedIn profile once I send the URL.
    // Until then they fall back to the social page instead of a dead link.
    '/linkedin': '/social',
    '/in': '/social',
  },
  integrations: [
    mdx(),
    sitemap(),
    UnoCSS({
      injectReset: true,
    }),
    vue(),
    partytown({
      config: {
        forward: ['dataLayer.push'],
      },
    }),
  ],
  markdown: {
    shikiConfig: {
      themes: {
        light: 'github-light-default',
        dark: 'aurora-x',
      },
      wrap: true,
    },
  },
  vite: {
    build: {
      // Components use native CSS nesting (e.g. `.hero { a { ... } }`). Safari < 17.2
      // drops nested rules that start with a bare element selector, so links,
      // the avatar filter/gradient and headings went unstyled there. Targeting
      // older browsers makes esbuild flatten the nesting at build time.
      cssTarget: ['chrome87', 'edge88', 'firefox78', 'safari14'],
    },
  },
})
