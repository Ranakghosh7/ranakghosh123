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
    // GitHub — canonical + common typo + short alias
    '/github': 'https://github.com/Ranakghosh7',
    '/gihtub': 'https://github.com/Ranakghosh7',
    '/gihub': 'https://github.com/Ranakghosh7',
    '/gh': 'https://github.com/Ranakghosh7',
    // X / Twitter
    '/twitter': 'https://twitter.com/Ranakghosh7',
    '/x': 'https://twitter.com/Ranakghosh7',
    // LinkedIn
    '/linkedin': 'https://www.linkedin.com/in/ranakghosh',
    '/in': 'https://www.linkedin.com/in/ranakghosh',
    '/li': 'https://www.linkedin.com/in/ranakghosh',
    // Internal route aliases — alternate spellings of real pages
    // Open source
    '/opensource': '/open-source',
    '/open_source': '/open-source',
    '/oss': '/open-source',
    // Projects
    '/project': '/projects',
    // Treks
    '/trek': '/treks',
    '/trekking': '/treks',
    // Social
    '/socials': '/social',
    // Blog sections
    '/notes': '/blog/notes',
    '/talks': '/blog/talks',
    '/papers': '/blog/papers',
    '/blog/note': '/blog/notes',
    '/blog/talk': '/blog/talks',
    '/blog/paper': '/blog/papers',
    '/posts': '/blog',
    '/articles': '/blog',
    // Mail
    '/email': '/mail',
    // VPS bootstrap — single entrypoint (clones vps-setup repo)
    '/install': '/install.sh',
    '/bootstrap': '/bootstrap.sh',
    '/vps-setup': '/vps-setup.sh',
    // legacy: nvim-setup.sh removed — redirect to bootstrap (use --no-vps for nvim-only)
    '/nvim': '/install.sh',
    '/nvim.sh': '/install.sh',
    '/nvim-setup.sh': '/install.sh',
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
