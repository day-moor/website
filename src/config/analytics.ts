/**
 * Tag and analytics ids for every Daymoor marketing site (www, careers, newsroom, trust).
 *
 * The same GTM container, GA4 property, HubSpot portal and Segment source are also used by sites built
 * outside this repo: the help centre (support.daymoor.com), the engineering blog (insights.daymoor.com)
 * and the instant quote tool (quote.daymoor.com), so one visitor is one visitor across all of them.
 *
 * Owner: Marketing. These ids ship in every page, so they are not secrets. What fires, and
 * when, is managed in the GTM workspace; this file only decides which containers load.
 * Nothing except the OneTrust stub loads before the visitor has made a consent choice.
 */
export const analytics = {
  googleTagManager: {
    containerId: 'GTM-KH1T7ZE',
  },
  googleAnalytics: {
    measurementId: 'G-NGYC302A0G',
  },
  hubspot: {
    portalId: '943000832',
    region: 'na1',
    forms: {
      contactSales: 'aa422be2-b6e2-4294-bd7a-df8c42e5832e',
      /** Embedded by quote.daymoor.com, listed here so marketing owns every form id in one place. */
      instantQuote: '0f3ff8ab-ee45-470b-b59f-238ed7145514',
    },
  },
  segment: {
    writeKey: 'CybqRolvNzl9IgtfCJt2seh31jSQcSj3',
  },
  mouseflow: {
    websiteId: 'a501a1ac-04fb-421d-9c21-4574bf6742ae',
  },
  oneTrust: {
    domainScript: '46ab4dd3-0004-42fe-9ef3-aa7a1f485fe4',
  },
} as const;

/** GTM container, overridable per environment so a GTM workspace can be tested on preview. */
export const GTM_ID: string = import.meta.env.PUBLIC_GTM_ID ?? analytics.googleTagManager.containerId;
