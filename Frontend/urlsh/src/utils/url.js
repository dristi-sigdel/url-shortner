export function buildShortUrl(short_key) {
  const base = (import.meta.env.VITE_REDIRECT_BASE_URL || import.meta.env.VITE_API_BASE_URL || window.location.origin).replace(/\/$/, '');
  return `${base}/${short_key}`;
}
