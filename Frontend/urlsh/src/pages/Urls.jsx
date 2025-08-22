import React, { useMemo } from 'react';
import Navbar from '../components/Navbar.jsx';
import URLForm from '../components/URLForm.jsx';
import URLTable from '../components/URLTable.jsx';
import Loader from '../components/Loader.jsx';
import Pagination from '../components/Pagination.jsx';
import usePagination from '../hooks/usePagination.js';
import useQueryParams from '../hooks/useQueryParams.js';
import useUrls from '../hooks/useUrls.js';

export default function Urls() {
  const { params, setParam } = useQueryParams();
  const { page, perPage, skip, setPage, setPerPage } = usePagination(20);

  const shortKey = params.q || '';
  const { items, total, loading, error, refresh } = useUrls({ skip, limit: perPage, short_key: shortKey });

  const onSearchChange = (e) => setParam('q', e.target.value);

  const perPageOptions = useMemo(() => [10, 20, 50, 100], []);

  return (
    <div>
      <Navbar />
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
          <h2 style={{ marginRight: 'auto' }}>My URLs</h2>
          <input
            type="text"
            placeholder="Filter by short key"
            value={shortKey}
            onChange={onSearchChange}
            style={{ padding: '8px 10px', border: '1px solid #ccc', borderRadius: 6 }}
          />
          <select value={perPage} onChange={(e) => setPerPage(Number(e.target.value))} style={{ padding: '8px 10px', border: '1px solid #ccc', borderRadius: 6 }}>
            {perPageOptions.map((v) => (
              <option key={v} value={v}>{v}/page</option>
            ))}
          </select>
        </div>

        <URLForm onCreated={refresh} />

        {loading && <Loader text="Loading URLs..." />}
        {error && <div style={{ color: '#b00', marginBottom: 8 }}>{error}</div>}

        <URLTable items={items} />

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 12 }}>
          <div style={{ color: '#555' }}>Total: {total}</div>
          <Pagination page={page} perPage={perPage} total={total} onPageChange={setPage} />
        </div>
      </div>
    </div>
  );
}
