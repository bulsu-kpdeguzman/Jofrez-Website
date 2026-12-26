# Jofrez Food House

This is the standalone Next.js App Router version of the site. The original HTML and the Vite project remain separate.

## Local development

Use Node.js 24 and npm. From this folder run `npm ci` and `npm run dev`. The development server serves the homepage at the root of the URL it prints.

## Test the production site

Run `npm test` for the chatbot rules and `npm run lint` for the application. Run `npm run build` to export the site and check its pages. Run `npm run preview` to serve that export on [localhost](http://127.0.0.1:3000/). Set the PORT environment variable if the port is in use.

The production build runs two extra scripts. The first supplies the flat files expected by Next client navigation if Windows produces nested segment files. The second checks static dish lists, titles, descriptions, canonical tags, local resources, social images, the sitemap and branch structured data.

## Publishing

The default site URL is [Jofrez Food House](https://jofrezfoodhouse.netlify.app/). For a different host or subdirectory set `SITE_URL` to its absolute public URL before building. The URL determines both the path prefix and canonical URLs.

The repository's `netlify.toml` sets the base directory to `jofrez-next`, runs `npm run build` and publishes `out/` from that directory. Use `main` as the production branch in Netlify. Local builds and previews do not publish anything.

The static export includes [the sitemap](https://jofrezfoodhouse.netlify.app/sitemap.xml) and [robots.txt](https://jofrezfoodhouse.netlify.app/robots.txt).

## Content

- Update the menu in `src/data/menu.json`. Keep slugs stable to preserve existing category links. Edit dish descriptions in `src/data/dishDescriptions.js` and connect real photos in `src/data/dishPhotos.js`.
- Edit addresses and directions in `src/data/branches.js`. The Langaray coordinates represent the FoodHub entrance. Its hours and precise coordinates are omitted from structured data pending confirmation.
- Contact links live in `src/data/contact.js`. The rule-based assistant uses `src/data/chatRules.js`.
- Homepage copy is in `src/app/page.jsx`. Page metadata and restaurant data use `src/components/Seo.jsx`.
