# Antonio Davinci — Guitar lessons

Static Astro portfolio based on the [desktop design](https://www.figma.com/design/UNJ7CqMa5TK72AZchyirv7/Portfolio-Alessio?node-id=185-368).

Use Node.js 22.23.4 or later. Run `npm ci`, then `npm run dev -- --background`.
Open [the portfolio](http://127.0.0.1:4321/) or [Keystatic](http://127.0.0.1:4321/keystatic).
Run `npm run astro check` for TypeScript diagnostics and `npm run build` to generate `dist/`.
Run `npm run format` to apply Prettier or `npm run format:check` to check formatting without writing files.

The homepage in [index.astro](src/pages/index.astro) combines [components](src/components/) inside [BaseLayout](src/layouts/BaseLayout.astro). Tailwind CSS 4 runs through its Vite plugin. Edit semantic `@theme` tokens in [global.css](src/styles/global.css) and reuse the [Astro UI primitives](src/components/ui/) for sections, labels, actions and form fields. The public page needs no React runtime. Fonts and Figma assets are served locally.

## Manual GitHub Pages preview

Push the [workflow](.github/workflows/deploy.yml) to the default branch. In **Settings → Pages**, choose **GitHub Actions** as the source. Under **Actions → Deploy portfolio to GitHub Pages**, select **Run workflow** on `main`. Pushes do not publish automatically.

The preview at <https://jean00.github.io/alessio-portfolio/> is normally public. Use **Settings → Pages → Unpublish site** after the review. Private repositories require a plan that supports Pages.

To test the subpath locally on macOS, run `PAGES_BUILD=true npm run build` followed by `PAGES_BUILD=true npm run preview` and open `/alessio-portfolio/`. A normal `npm run build` restores the root-based output.

## Editing content

Keep the dev server on loopback. The local dashboard writes directly to this checkout without a login.

- **Site settings**: brand, SEO, navigation, footer, social profiles and policies. An HTTPS policy link takes priority over inline text.
- **Landing page**: edit the hero, biography, topics, section headings and enquiry copy. Separate biography paragraphs with a blank line. The form remains a preview and does not transmit data.
- **Teaching pillars** and **Showcase**: add, edit or remove cards. Lower display orders appear first within each group. Video links are optional; without a URL the preview stays static.

Click **Save**, then refresh the portfolio. Changes are stored in [src/content](src/content/) and [public/images](public/images/). Include both in version control and rebuild to publish updates.

Only development loads the local editor and API. The static build contains neither. For a hosted dashboard on Vercel, configure a GitHub App, server-side environment variables and an Astro Vercel adapter, switch storage in [keystatic.config.ts](keystatic.config.ts) and enable the integrations in production in [astro.config.mjs](astro.config.mjs). Never enable local storage on a public server.
