import { ListQuery, Paged, PasienAktif, SortBy } from "@interfaces/rawat-inap";
import { listPasienAktifMock } from "../../../mocks/rawat-inap";
import { useCallback, useEffect, useMemo, useState } from "react";

export interface UsePasienAktifListResult {
  data?: Paged<PasienAktif>;
  loading: boolean;
  query: ListQuery;
  totalPages: number;
  setSearch: (v: string) => void;
  setSort: (by: SortBy) => void;
  toggleSortDir: () => void;
  setPage: (p: number) => void;
  setPageSize: (n: number) => void;
  refetch: () => Promise<void>;
}

const defaultQuery: ListQuery = {
  search: "",
  sortBy: "tanggalMasuk",
  sortDir: "desc",
  page: 1,
  pageSize: 10,
};

export function usePasienAktifList(): UsePasienAktifListResult {
  const [query, setQuery] = useState<ListQuery>(defaultQuery);
  const [data, setData] = useState<Paged<PasienAktif>>();
  const [loading, setLoading] = useState(true);

  const fetchData = useCallback(async () => {
    setLoading(true);
    const res = await listPasienAktifMock(query);
    setData(res);
    setLoading(false);
  }, [query]);

  useEffect(() => { void fetchData(); }, [fetchData]);

  const setSearch = (v: string) => setQuery(p => ({ ...p, search: v, page: 1 }));
  const setSort = (by: SortBy) => setQuery(p => ({ ...p, sortBy: by, page: 1 }));
  const toggleSortDir = () => setQuery(p => ({ ...p, sortDir: p.sortDir === "asc" ? "desc" : "asc", page: 1 }));
  const setPage = (p: number) => setQuery(prev => ({ ...prev, page: p }));
  const setPageSize = (n: number) => setQuery(prev => ({ ...prev, pageSize: n, page: 1 }));

  const totalPages = useMemo(() => {
    if (!data) return 1;
    return Math.max(1, Math.ceil(data.total / data.pageSize));
  }, [data]);

  return { data, loading, query, totalPages, setSearch, setSort, toggleSortDir, setPage, setPageSize, refetch: fetchData };
}
