import cloudflare from '@astrojs/cloudflare'
import { satteri } from '@astrojs/markdown-satteri'
import mdx from '@astrojs/mdx'
import sitemap from '@astrojs/sitemap'
import { defineConfig } from 'astro/config'
import { satteriKatex } from 'satteri-katex'
import UnoCSS from 'unocss/astro'
import { themeConfig } from './src/.config'

// https://astro.build/config
export default defineConfig({
  site: themeConfig.site.website,
  prefetch: true,
  base: '/',

  markdown: {
    processor: satteri({
      features: { math: true, rawHtml: true },
      mdastPlugins: [satteriKatex()],
    }),
    shikiConfig: {
      theme: 'dracula',
      wrap: true,
    },
  },

  integrations: [
    UnoCSS({ injectReset: true }),
    mdx({}),
    sitemap(),
  ],

  adapter: cloudflare({
    prerenderEnvironment: 'node',
  }),
})
