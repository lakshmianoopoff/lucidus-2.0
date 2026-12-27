import type { ContentBundle } from './types';

/**
 * Future Google Sheets content adapter.
 *
 * When organisers are ready to manage content in Google Sheets:
 * 1. Create one tab per entity:
 *    Site, About, Events, Schedule, Editions, Guidelines, Gallery, Sponsors, Downloads, Contacts
 * 2. Publish the sheet (CSV export URL per tab) or expose a read-only Apps Script JSON endpoint.
 * 3. Set CONTENT_SOURCE=sheets and SHEETS_BASE_URL=<endpoint> in your host environment variables.
 * 4. Implement row mapping here (matching the interfaces in src/lib/types.ts).
 *
 * Because all Astro pages read exclusively through src/lib/content.ts, switching sources
 * requires zero changes to any page or component.
 */
export async function loadContentFromSheets(
  baseUrl: string
): Promise<Partial<ContentBundle>> {
  if (!baseUrl) {
    throw new Error(
      'CONTENT_SOURCE=sheets requires SHEETS_BASE_URL to be configured.'
    );
  }

  throw new Error(
    `Google Sheets adapter is configured for "${baseUrl}" but tab mapping is not yet activated. Keep CONTENT_SOURCE=local until the organiser sheet structure is connected.`
  );
}
