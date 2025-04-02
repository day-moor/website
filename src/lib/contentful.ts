import * as contentful from 'contentful';

/**
 * Contentful holds newsroom posts and press releases. Pages fetch at build time, so the
 * delivery token is only needed where `astro build` runs (local .env or the deploy host).
 */
export const CONTENTFUL_SPACE_ID: string = import.meta.env.CONTENTFUL_SPACE_ID || 'xanyi5matj31';

const environment: string = import.meta.env.CONTENTFUL_ENVIRONMENT || 'master';
const usePreview = import.meta.env.CONTENTFUL_USE_PREVIEW === 'true';
const accessToken: string | undefined = usePreview
  ? import.meta.env.CONTENTFUL_PREVIEW_TOKEN
  : import.meta.env.CONTENTFUL_DELIVERY_TOKEN;

if (!accessToken) {
  throw new Error(
    'CONTENTFUL_DELIVERY_TOKEN is not set. Copy .env.example to .env and ask in #web-platform for a token.',
  );
}

export const client = contentful.createClient({
  space: CONTENTFUL_SPACE_ID,
  environment,
  accessToken,
  host: usePreview ? 'preview.contentful.com' : 'cdn.contentful.com',
});

export interface PressRelease {
  title: string;
  slug: string;
  publishedAt: string;
  summary: string;
  body: string;
  contact?: string;
}

type PressReleaseSkeleton = {
  contentTypeId: 'pressRelease';
  fields: {
    title: contentful.EntryFieldTypes.Text;
    slug: contentful.EntryFieldTypes.Symbol;
    publishedAt: contentful.EntryFieldTypes.Date;
    summary: contentful.EntryFieldTypes.Text;
    body: contentful.EntryFieldTypes.Text;
    contact: contentful.EntryFieldTypes.Symbol;
  };
};

function toPressRelease(entry: contentful.Entry<PressReleaseSkeleton, undefined, string>): PressRelease {
  const f = entry.fields;
  return {
    title: f.title,
    slug: f.slug,
    publishedAt: f.publishedAt,
    summary: f.summary,
    body: f.body,
    contact: f.contact,
  };
}

export async function getPressReleases(limit = 50): Promise<PressRelease[]> {
  const entries = await client.getEntries<PressReleaseSkeleton>({
    content_type: 'pressRelease',
    order: ['-fields.publishedAt'],
    limit,
  });
  return entries.items.map(toPressRelease);
}

export async function getPressRelease(slug: string): Promise<PressRelease | undefined> {
  const entries = await client.getEntries<PressReleaseSkeleton>({
    content_type: 'pressRelease',
    'fields.slug': slug,
    limit: 1,
  });
  return entries.items[0] ? toPressRelease(entries.items[0]) : undefined;
}
