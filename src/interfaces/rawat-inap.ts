export interface PasienAktif {
  id: number;
  nama: string;
  nik: string;
  diagnosaMasuk: string;
  tanggalMasuk: string;
  dokterPenanggungJawab: string;
  ruangan: string;
}

export interface CreatePasienMasukDTO {
  nama: string;
  nik: string;
  diagnosaMasuk: string;
  tanggalMasuk: string;
  dokterPenanggungJawab: string;
  ruangan: string;
}

export type SortBy = "nama" | "tanggalMasuk";
export type SortDir = "asc" | "desc";

export interface ListQuery {
  search: string;
  sortBy: SortBy;
  sortDir: SortDir;
  page: number;
  pageSize: number;
}

export interface Paged<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
}
