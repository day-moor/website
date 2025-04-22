/**
 * Tag and analytics ids for every Daymoor marketing site (www, careers, newsroom, trust).
 *
 * Owner: Marketing. These ids ship in every page, so they are not secrets. What fires, and
 * when, is managed in the GTM workspace; this file only decides which containers load.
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
    },
  },
} as const;

/** GTM container, overridable per environment so a GTM workspace can be tested on preview. */
export const GTM_ID: string = import.meta.env.PUBLIC_GTM_ID ?? analytics.googleTagManager.containerId;
