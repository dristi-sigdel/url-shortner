export function computeAnalytics(items = []) {
  const totalUrls = items.length;
  const totalClicks = items.reduce((sum, it) => sum + (Number(it.clicks) || 0), 0);
  const topLinks = [...items]
    .sort((a, b) => (Number(b.clicks) || 0) - (Number(a.clicks) || 0))
    .slice(0, 5);
  return { totalUrls, totalClicks, topLinks };
}
