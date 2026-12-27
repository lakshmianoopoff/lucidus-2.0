export interface SeoProps {
  title?: string;
  description?: string;
  path?: string;
  ogImage?: string;
  noindex?: boolean;
}

export function buildCanonicalUrl(site: URL | undefined, path = '/'): string | null {
  if (!site) return null;
  try {
    return new URL(path, site).toString();
  } catch {
    return null;
  }
}
