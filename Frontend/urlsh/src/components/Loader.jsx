import React from 'react';

export default function Loader({ text = 'Loading...' }) {
  return (
    <div style={{ padding: 16, textAlign: 'center', color: '#555' }}>{text}</div>
  );
}
