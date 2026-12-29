/**
 * Resolves local static asset paths (such as exercises/images/*.jpg) so they work
 * across dev servers, subpath deployments, and Capacitor/WebView APK bundles.
 */
export function resolveAssetUrl(path?: string): string | undefined {
  if (!path) return undefined;
  const trimmed = path.trim();
  if (!trimmed) return undefined;
  if (trimmed.startsWith('data:') || trimmed.startsWith('blob:')) return trimmed;
  if (/^https?:\/\//i.test(trimmed)) return undefined;

  const clean = trimmed.replace(/^\/+/, '');
  const base = import.meta.env.BASE_URL || './';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  return `${normalizedBase}${clean}`;
}
