import { EmptyState } from "@assets/index";
import Button from "@components/Button";
import Pagination from "@components/Pagination";
import SvgRecolor from "@components/SVGRecolor";
import { Table } from "@components/Table";
import { menu1, plusIcon } from "@constant/icon";
import { HeaderPasien } from "@data/table/Pasien";
import { PasienAktif } from "@interfaces/rawat-inap";
import { rawatInapCreatePath } from "@pages/rawat-inap/create/index.page";
import { UsePasienAktifListResult } from "@pages/rawat-inap/hooks/usePasienMasukList";
import React from "react";
import { useNavigate } from "react-router";

interface Props {
  logic: UsePasienAktifListResult;
}

const DaftarPasienAktif: React.FC<Props> = ({ logic }) => {
  const { data, query, setSearch, setSort, toggleSortDir, setPage, setPageSize, totalPages } = logic;
  const navigate = useNavigate()
  return (
    <div className="bg-white rounded-2xl p-4 shadow-md border border-gray-100">
      <div className="flex justify-between items-center mb-3">
        <div className="flex justify-start items-center gap-2 mb-4">
          <div className="p-2 rounded-full bg-gradient-to-b from-[#5E9CD6] to-[#34D399]">
            <SvgRecolor svg={menu1} color="#ffffff" height="20" width="20" />
          </div>
          <h2 className="text-lg font-semibold">Daftar Pasien Aktif</h2>
        </div>
        <div className="flex gap-4">
          <input
            value={query.search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari nama / NIK"
            className="focus:outline-none border w-[50%] scale-y-95 rounded-lg border-[#D9D9D9] px-3 py-2"
          />
          <select
            value={query.sortBy}
            onChange={(e) => setSort(e.target.value as any)}
            className="focus:outline-none border w-[50%] scale-y-95 rounded-lg border-[#D9D9D9] px-3 py-2"
          >
            <option value="tanggalMasuk">Sort: Tanggal Masuk</option>
            <option value="nama">Sort: Nama</option>
          </select>
          <button
            onClick={toggleSortDir}
            className="focus:outline-none border w-[50%] scale-y-95 rounded-lg border-[#D9D9D9] px-3 py-2"
            title="Urutan"
          >
            {query.sortDir === "asc" ? "Asc" : "Desc"}
          </button>
        </div>
      </div>
      <div className="flex w-full justify-end">
        <div className="w-fit h-fit">
          <Button
            leftIcon={
              <SvgRecolor
                color={"#ffffff"}
                svg={plusIcon}
                height="20"
                width="20"
              />
            }
            onClick={() => {
              navigate(rawatInapCreatePath)
            }}
            title="Tambah Pasien"
            type="button"
            className="bg-[#5E9CD6] font-semibold"
          />
        </div>
      </div>
      {data !== undefined ? (
        <div className="col-span-1 mt-5">
          <div className="flex flex-col mt-5">
            <div className="overflow-x-auto">
              <div className="align-middle inline-block min-w-full">
                <div className="overflow-hidden shadow-2xl rounded-s-lg bg-white">
                  <Table<PasienAktif>
                    columns={HeaderPasien()}
                    data={data.items}
                    loading={false}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center mt-5">
          <img src={EmptyState} className="w-[350px]" />
          <h3 className="text-lg font-semibold mt-4">
            Pasien tidak tersedia
          </h3>
          <p className="text-base">saat ini masih belum ada Pasien</p>
        </div>
      )}
      <Pagination
        currentPage={data?.page ?? query.page}
        totalPages={totalPages}
        onPageChange={(p) => setPage(p)}
        limit={query.pageSize}
        onLimitChange={(n) => setPageSize(n)}
      />
    </div>
  );
};

export default DaftarPasienAktif;
