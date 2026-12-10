import {
  defineConfig,
  presetAttributify,
  presetIcons,
  presetTypography,
  presetUno,
  transformerDirectives,
  transformerVariantGroup,
} from 'unocss'

export default defineConfig({
  shortcuts: [
    {
      'bg-main': 'bg-[var(--c-bg)]',
      'text-main': 'text-[var(--c-text)]',
      'text-link': 'text-[var(--c-strong)]',
      'border-main': 'border-[var(--c-border)]',
    },
    {
      'text-title': 'text-link text-4xl font-800',
      'nav-link': 'text-link hover:text-[var(--c-accent)] transition-colors duration-200 cursor-pointer',
      'prose-link': 'text-link text-nowrap cursor-pointer border-b-1 border-[var(--c-border-btn)] hover:border-[var(--c-accent)] transition-border-color duration-200 decoration-none',
      'container-link': 'p-2 rounded-lg cursor-pointer hover:bg-[var(--c-hover)] transition-colors duration-200',
    },
    {
      'hr-line': 'w-14 mx-auto my-8 border-solid border-1px border-[var(--c-border)]',
    },
  ],
  presets: [
    presetUno(),
    presetAttributify(),
    presetIcons({
      scale: 1.2,
      prefix: 'i-',
      extraProperties: {
        display: 'inline-block',
      },
    }),
    presetTypography(),
  ],
  theme: {
    fontFamily: {
      // Self-hosted via @fontsource-variable/inter (imported in BaseHead.astro);
      // one variable woff2 covers every weight instead of 5 static files from Google Fonts.
      sans: '"Inter Variable", ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji"',
    },
  },
  transformers: [transformerDirectives(), transformerVariantGroup()],
  // `where` is a CSS pseudo-class keyword that UnoCSS's preset-mini paints with a
  // rainbow debug outline in dev. The homepage hero uses it as a plain class name.
  blocklist: ['where'],
  safelist: [
    'i-simple-icons-github',
    'i-simple-icons-linkedin',
    'i-ri-github-line',
    // Icons referenced from src/pages/projects/data.ts (UnoCSS cannot scan data files)
    'i-ri-cloud-line',
    'i-ri-scales-3-line',
    'i-ri-line-chart-line',
    'i-ri-rainy-line',
    'i-ri-bubble-chart-line',
    'i-ri-home-line',
    'i-ri-virus-line',
    'i-ri-focus-3-line',
    'i-ri-image-ai-line',
    'i-lucide-server-cog',
    'i-ri-leaf-line',
  ],
})
