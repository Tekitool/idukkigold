/** @type {import('next-sitemap').IConfig} */

/* ════════════════════════════════════════════════════════════════════════════
   sitemap + robots.txt config
   ────────────────────────────────────────────────────────────────────────────
   AI search bots (GPTBot, OAI-SearchBot, PerplexityBot, ClaudeBot, Google-
   Extended, Applebot-Extended, ChatGPT-User) are EXPLICITLY ALLOWED so the
   site is retrievable as a citation source in AI search experiences.

   Low-value SEO scraper bots are disallowed to save bandwidth.

   NOTE: hreflang alternates are intentionally NOT emitted — they return
   once real /ar locale routes exist. Never advertise 404 alternates.
   ════════════════════════════════════════════════════════════════════════════ */

module.exports = {
  siteUrl: 'https://www.idukkigold.ae',
  generateRobotsTxt: true,
  generateIndexSitemap: false,
  changefreq: 'weekly',
  priority: 0.7,
  sitemapSize: 5000,
  exclude: ['/api/*', '/_next/*', '/icon.png'],

  robotsTxtOptions: {
    policies: [
      /* Default — everyone else allowed */
      { userAgent: '*', allow: '/', disallow: ['/api/'] },

      /* ── AI search retrieval — explicitly allowed for GEO ─────────── */
      { userAgent: 'GPTBot',             allow: '/' },
      { userAgent: 'OAI-SearchBot',      allow: '/' },
      { userAgent: 'ChatGPT-User',       allow: '/' },
      { userAgent: 'PerplexityBot',      allow: '/' },
      { userAgent: 'Perplexity-User',    allow: '/' },
      { userAgent: 'ClaudeBot',          allow: '/' },
      { userAgent: 'Claude-Web',         allow: '/' },
      { userAgent: 'anthropic-ai',       allow: '/' },
      { userAgent: 'Google-Extended',    allow: '/' },
      { userAgent: 'Applebot-Extended',  allow: '/' },
      { userAgent: 'Bytespider',         allow: '/' },
      { userAgent: 'CCBot',              allow: '/' },

      /* ── Major search engines (explicit allow for clarity) ────────── */
      { userAgent: 'Googlebot',          allow: '/' },
      { userAgent: 'Googlebot-Image',    allow: '/' },
      { userAgent: 'Bingbot',            allow: '/' },
      { userAgent: 'DuckDuckBot',        allow: '/' },
      { userAgent: 'YandexBot',          allow: '/' },

      /* ── Block low-value SEO-tool scrapers ─────────────────────────── */
      { userAgent: 'AhrefsBot',          disallow: '/' },
      { userAgent: 'SemrushBot',         disallow: '/' },
      { userAgent: 'MJ12bot',            disallow: '/' },
      { userAgent: 'DotBot',             disallow: '/' },
      { userAgent: 'BLEXBot',            disallow: '/' },
    ],
  },

  /* Per-page overrides — boost homepage + product pages */
  transform: async (config, path) => {
    const isHome = path === '/' || path === ''
    const isProduct = path.startsWith('/products')
    return {
      loc: path,
      changefreq: isHome ? 'daily' : config.changefreq,
      priority: isHome ? 1.0 : isProduct ? 0.9 : config.priority,
      lastmod: new Date().toISOString(),
    }
  },
}
