// Keep local builds and deploy previews canonical to the production site.
const published = new URL(process.env.SITE_URL || 'https://jofrezfoodhouse.netlify.app/')
export const site = published.origin + published.pathname.replace(/\/+$/, '')
export const sitePath = published.pathname.replace(/\/+$/, '')
