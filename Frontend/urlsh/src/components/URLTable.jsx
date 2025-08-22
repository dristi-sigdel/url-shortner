import React from 'react';
import { buildShortUrl } from '../utils/url.js';

function truncate(str, max = 64) {
  if (!str) return '';
  return str.length > max ? str.slice(0, max - 3) + '...' : str;
}

export default function URLTable({ items = [] }) {
  const copy = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      alert('Copied to clipboard');
    } catch (e) {
      console.error(e);
      alert('Failed to copy');
    }
  };

  return (
    <div style={{ width: '100%', overflowX: 'auto' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th style={th}>Short Key</th>
            <th style={th}>Short URL</th>
            <th style={th}>Original URL</th>
            <th style={th}>Clicks</th>
            <th style={th}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {items.map((it) => {
            const key = String(it.id ?? it.short_key);
            const shortUrl = it.short_url || buildShortUrl(it.short_key);
            return (
              <tr key={key}>
                <td style={tdMono}>{it.short_key}</td>
                <td style={tdMono}><a href={shortUrl} target="_blank" rel="noreferrer">{shortUrl}</a></td>
                <td style={td}>{truncate(it.original_url, 80)}</td>
                <td style={tdCenter}>{it.clicks ?? 0}</td>
                <td style={td}>
                  <button onClick={() => copy(shortUrl)} style={btn}>Copy</button>
                  <a href={shortUrl} target="_blank" rel="noreferrer" style={{ ...btn, textDecoration: 'none', display: 'inline-block' }}>Open</a>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      {items.length === 0 && (
        <div style={{ padding: 16, textAlign: 'center', color: '#666' }}>No URLs found.</div>
      )}
    </div>
  );
}

const th = { textAlign: 'left', padding: '10px 8px', borderBottom: '1px solid #eee', fontWeight: 600 };
const td = { padding: '10px 8px', borderBottom: '1px solid #f2f2f2' };
const tdMono = { ...td, fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace' };
const tdCenter = { ...td, textAlign: 'center' };
const btn = { marginRight: 8, padding: '6px 10px', border: '1px solid #111', background: '#fff', borderRadius: 6, cursor: 'pointer' };
