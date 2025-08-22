import { useMemo } from 'react';
import useQueryParams from './useQueryParams.js';

export default function usePagination(defaultPerPage = 20) {
  const { params, setParam } = useQueryParams();
  const page = Math.max(1, parseInt(params.page || '1', 10));
  const perPage = Math.max(1, parseInt(params.perPage || String(defaultPerPage), 10));

  const skip = useMemo(() => (page - 1) * perPage, [page, perPage]);

  const setPage = (p) => setParam('page', p);
  const setPerPage = (pp) => setParam('perPage', pp);

  return { page, perPage, skip, setPage, setPerPage };
}
