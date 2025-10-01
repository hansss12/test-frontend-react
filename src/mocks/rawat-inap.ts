import {
  CreatePasienMasukDTO,
  ListQuery,
  Paged,
  PasienAktif,
} from "@interfaces/rawat-inap";
import { delay } from "../_utils/helper";

let _idSeq = 1000;
const DB: PasienAktif[] = [
  {
    id: _idSeq++,
    nama: "Alya Putri",
    nik: "3174021101010001",
    diagnosaMasuk: "Pneumonia",
    tanggalMasuk: new Date("2025-09-25").toISOString(),
    dokterPenanggungJawab: "dr. Rina Kartika, Sp.P",
    ruangan: "Anggrek-3A",
  },
  {
    id: _idSeq++,
    nama: "Bambang Setiawan",
    nik: "3174022202020002",
    diagnosaMasuk: "Demam Berdarah",
    tanggalMasuk: new Date("2025-09-26").toISOString(),
    dokterPenanggungJawab: "dr. Budi Santoso, Sp.PD",
    ruangan: "Mawar-2B",
  },
  {
    id: _idSeq++,
    nama: "Citra Lestari",
    nik: "3174023303030003",
    diagnosaMasuk: "Gastritis",
    tanggalMasuk: new Date("2025-09-28").toISOString(),
    dokterPenanggungJawab: "dr. Andi Pratama, Sp.PD",
    ruangan: "Tulip-1C",
  },
];

export async function createPasienMasukMock(
  dto: CreatePasienMasukDTO
): Promise<PasienAktif> {
  await delay(500);
  const iso = new Date(dto.tanggalMasuk).toISOString();
  const row: PasienAktif = { id: _idSeq++, ...dto, tanggalMasuk: iso };
  DB.unshift(row);
  return row;
}

export async function listPasienAktifMock(
  q: ListQuery
): Promise<Paged<PasienAktif>> {
  await delay(500);
  const { search, sortBy, sortDir, page, pageSize } = q;
  let rows = DB.filter((r) => {
    if (!search) return true;
    const s = search.toLowerCase();
    return r.nama.toLowerCase().includes(s) || r.nik.includes(search);
  });

  rows.sort((a, b) => {
    let va: string, vb: string;
    if (sortBy === "nama") {
      va = a.nama.toLowerCase();
      vb = b.nama.toLowerCase();
    } else {
      va = a.tanggalMasuk;
      vb = b.tanggalMasuk;
    }
    if (va < vb) return sortDir === "asc" ? -1 : 1;
    if (va > vb) return sortDir === "asc" ? 1 : -1;
    return 0;
  });
  const total = rows.length;
  const start = (page - 1) * pageSize;
  const items = rows.slice(start, start + pageSize);

  return { items, total, page, pageSize };
}
