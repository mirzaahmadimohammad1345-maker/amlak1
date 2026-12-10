# Horizon Properties — setup notes

A React + Vite + Tailwind CSS v4 marketing site for a luxury real estate agency.
All content is static data, no backend or database is required.

## Running it

```bash
docker compose -f docker-compose.base44.yml up -d   # web on host port 3000 -> Vite 5173
```

The `web` service uses the plain `node:22-alpine` image with the repository bind-mounted at
`/workspace`, installs dependencies into a named `node_modules` volume on start and runs the
Vite dev server, so source edits hot-reload. Health is checked by `wget --spider` against `/`.

Useful commands:

```bash
docker compose -f docker-compose.base44.yml logs -f web
docker compose -f docker-compose.base44.yml exec -T web npm run build   # production build check
```

## Where things live

- `src/data/properties.js` — the property portfolio (specs, copy, gallery ids, agent). Filtering
  options (`propertyTypes`, `locations`, `priceBands`) are derived here; swap these functions for a
  CMS/API call when a real backend is added.
- `src/data/site.js` — brand details, navigation, stats, reasons to choose Horizon.
- `src/data/services.js`, `src/data/team.js` — services and advisors.
- `src/lib/images.js` — Unsplash CDN helpers (`image`, `srcSet`) used for responsive `srcset`.
- `src/components/ui` — Button, Reveal (scroll fade-up), Modal, icons.
- `src/components/properties` — PropertyCard (shared by grid, carousel and detail pages),
  FeaturedCarousel (drag + arrows + keyboard), PropertyGallery (thumbnails + lightbox).
- `src/components/sections` — homepage sections in the order rendered by `src/pages/Home.jsx`.
- `src/pages` — routes: `/`, `/properties`, `/properties/:slug`, `/about`, `/services`, `/team`,
  `/contact`.

## Notes

- Favourites persist in `localStorage` under `horizon:favorites`.
- Enquiry and viewing forms validate client-side and show a confirmation; wire `InquiryForm`'s
  submit handler to an API/email service when one exists.
- `vite.config.js` widens `server.allowedHosts` and sets the HMR client port only when
  `BASE44_PREVIEW_MODE === "1"`, so the sandbox preview origin can reach the dev server. With the
  flag unset, the stock Vite host checks apply.
- Photography is loaded from the Unsplash CDN; no local image assets are stored in the repo.
