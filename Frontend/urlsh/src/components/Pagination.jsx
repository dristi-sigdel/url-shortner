import React from 'react';

export default function Pagination({ page, perPage, total, onPageChange }) {
  const totalPages = Math.max(1, Math.ceil(total / perPage));

  const go = (p) => {
    if (p < 1 || p > totalPages) return;
    onPageChange?.(p);
  };

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 0' }}>
      <button onClick={() => go(1)} disabled={page <= 1}>⏮</button>
      <button onClick={() => go(page - 1)} disabled={page <= 1}>Prev</button>
      <span style={{ margin: '0 8px' }}>Page {page} / {totalPages}</span>
      <button onClick={() => go(page + 1)} disabled={page >= totalPages}>Next</button>
      <button onClick={() => go(totalPages)} disabled={page >= totalPages}>⏭</button>
    </div>
  );
}
