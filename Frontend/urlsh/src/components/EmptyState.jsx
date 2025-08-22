import React from 'react';

export default function EmptyState({ title = 'No data', subtitle }) {
  return (
    <div style={{ padding: 24, textAlign: 'center', color: '#666' }}>
      <div style={{ fontSize: 18, fontWeight: 600 }}>{title}</div>
      {subtitle ? <div style={{ marginTop: 8, fontSize: 14 }}>{subtitle}</div> : null}
    </div>
  );
}
