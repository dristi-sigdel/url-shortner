import React from 'react';
import Navbar from '../components/Navbar.jsx';
import Loader from '../components/Loader.jsx';
import useUrls from '../hooks/useUrls.js';
import { computeAnalytics } from '../api/analytics.js';
import { buildShortUrl } from '../utils/url.js';

export default function Analytics() {
  // Fetch up to 1000 URLs to compute user-level analytics
  const { items, loading, error } = useUrls({ skip: 0, limit: 1000 });
  const { totalUrls, totalClicks, topLinks } = computeAnalytics(items);

  return (
    <div>
      <Navbar />
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: 16 }}>
        <h2>Analytics</h2>
        {loading && <Loader text="Loading analytics..." />}
        {error && <div style={{ color: '#b00', marginBottom: 12 }}>{error}</div>}

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, marginBottom: 16 }}>
          <KPI title="Total URLs" value={totalUrls} />
          <KPI title="Total Clicks" value={totalClicks} />
          <KPI title="Avg Clicks / URL" value={totalUrls ? (totalClicks / totalUrls).toFixed(2) : 0} />
        </div>

        <section>
          <h3 style={{ marginBottom: 8 }}>Top Links</h3>
          <div style={{ width: '100%', overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr>
                  <th style={th}>Short URL</th>
                  <th style={th}>Short Key</th>
                  <th style={th}>Original URL</th>
                  <th style={th}>Clicks</th>
                </tr>
              </thead>
              <tbody>
                {topLinks.map((it, idx) => (
                  <tr key={String(it.id ?? idx)}>
                    <td style={td}><a href={buildShortUrl(it.short_key)} target="_blank" rel="noreferrer">{buildShortUrl(it.short_key)}</a></td>
                    <td style={tdMono}>{it.short_key}</td>
                    <td style={td}>{it.original_url}</td>
                    <td style={tdCenter}>{it.clicks ?? 0}</td>
                  </tr>
                ))}
                {topLinks.length === 0 && (
                  <tr>
                    <td colSpan={4} style={{ padding: 16, textAlign: 'center', color: '#666' }}>No data yet.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}

function KPI({ title, value }) {
  return (
    <div style={{ border: '1px solid #eee', borderRadius: 8, padding: 16 }}>
      <div style={{ fontSize: 14, color: '#666' }}>{title}</div>
      <div style={{ fontSize: 24, fontWeight: 700 }}>{value}</div>
    </div>
  );
}

const th = { textAlign: 'left', padding: '10px 8px', borderBottom: '1px solid #eee', fontWeight: 600 };
const td = { padding: '10px 8px', borderBottom: '1px solid #f2f2f2' };
const tdMono = { ...td, fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace' };
const tdCenter = { ...td, textAlign: 'center' };
