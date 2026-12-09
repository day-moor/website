/**
 * The four public properties built from this repo. One Astro build produces all of them;
 * CloudFront serves each host from its own section of dist/.
 */
export type SiteKey = 'www' | 'careers' | 'newsroom' | 'trust';

export interface SiteConfig {
  origin: string;
  basePath: string;
  title: string;
}

export const SITES: Record<SiteKey, SiteConfig> = {
  www: { origin: 'https://www.daymoor.com', basePath: '/', title: 'Daymoor Freight' },
  careers: {
    origin: 'https://careers.daymoor.com',
    basePath: '/careers/',
    title: 'Careers at Daymoor Freight',
  },
  newsroom: {
    origin: 'https://newsroom.daymoor.com',
    basePath: '/newsroom/',
    title: 'Daymoor Freight Newsroom',
  },
  trust: {
    origin: 'https://trust.daymoor.com',
    basePath: '/trust/',
    title: 'Daymoor Freight Trust Center',
  },
};

/** Static assets (hashed JS, CSS, images, fonts). Set as build.assetsPrefix in astro.config.mjs. */
export const CDN_ORIGIN = 'https://cdn.daymoor.com';

/** Every merge to main lands here first. VPN only. */
export const PREVIEW_ORIGIN = 'https://preview.daymoor.dev';

/** Links to product sign-ins shown in the header and footer. */
export const PRODUCT_LINKS = {
  track: 'https://portal.daymoor.app',
  partners: 'https://partners.daymoor.com',
  developers: 'https://developer.daymoor.dev',
  quote: 'https://quote.daymoor.com',
} as const;

/** Sites built elsewhere that the footer links to (not part of this Astro build). */
export const RELATED_SITES = {
  helpCentre: 'https://support.daymoor.com/hc/en-us',
  engineeringBlog: 'https://insights.daymoor.com',
  /** Employee self-service (payroll, time off). Staff only; sign-in hands off to the HR system. */
  people: 'https://people.daymoor.com',
} as const;

export function siteFor(pathname: string): SiteKey {
  for (const key of ['careers', 'newsroom', 'trust'] as const) {
    if (pathname.startsWith(SITES[key].basePath)) return key;
  }
  return 'www';
}

/** Canonical URL on the host that actually serves the page, e.g. /careers/ -> careers.daymoor.com/ */
export function canonicalUrl(pathname: string): string {
  const site = SITES[siteFor(pathname)];
  const rest = site.basePath === '/' ? pathname : '/' + pathname.slice(site.basePath.length);
  return new URL(rest, site.origin).toString();
}
