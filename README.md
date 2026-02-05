# website

Sources for Daymoor Freight's public web properties. One Astro project builds all four sites:

| Site | URL | Pages |
| --- | --- | --- |
| Corporate site | https://www.daymoor.com | `src/pages/` |
| Careers | https://careers.daymoor.com | `src/pages/careers/` (open roles load from the careers job feed) |
| Newsroom | https://newsroom.daymoor.com | `src/pages/newsroom/` (press releases come from Contentful) |
| Trust center | https://trust.daymoor.com | `src/pages/trust/` |

Hashed JS, CSS, images and fonts are served from the CDN at `https://cdn.daymoor.com`
(`build.assetsPrefix` in `astro.config.mjs`).

## Local development

Node 22 (see `.nvmrc`).

```sh
npm ci
cp .env.example .env   # ask in #web-platform for a Contentful delivery token
npm run dev
```

The dev server serves every site from one origin: `/` is www, `/careers/`, `/newsroom/` and `/trust/` are the
other three. Canonical URLs point at the real hosts (see `src/config/sites.ts`).

## Preview

Every merge to `main` is deployed to https://preview.daymoor.dev before it goes live. The preview host is
VPN only: connect to the corporate VPN first. Preview uses the Contentful preview API, so draft press releases
show up there.

## Deploying

```sh
npm run deploy               # production
./scripts/deploy.sh preview  # preview.daymoor.dev
```

`scripts/deploy.sh` builds, syncs `dist/` to the S3 bucket behind the sites and invalidates the CloudFront
distributions. Bucket and distribution ids are read from the environment (`SITE_BUCKET`,
`CLOUDFRONT_DISTRIBUTION_IDS`) or from `.env.production` / `.env.preview`, which are not committed.

## Analytics and consent

Tag ids live in `src/config/analytics.ts`: Google Tag Manager, GA4, HubSpot (tracking and the contact form),
Segment and Mouseflow. Consent is handled by OneTrust; only the OneTrust stub loads before the visitor
chooses. Marketing owns the GTM container and the HubSpot forms: change tags in GTM, not here.

## Who to ask

- Web platform and builds: Kenji Watanabe
- Design system and page layouts: Julia Fischer
- Content, analytics and tags: Chloe Tremblay
