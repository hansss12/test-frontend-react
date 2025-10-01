import React from "react";
import Button from "@components/Button";
import SvgRecolor from "@components/SVGRecolor";
import { menu1, plusIcon } from "@constant/icon";
import { UsePasienMasukFormResult } from "@pages/rawat-inap/hooks/usePasienMasuk";

interface Props {
  logic: UsePasienMasukFormResult;
}

const PasienMasukForm: React.FC<Props> = ({ logic }) => {
  const { values, errors, isSubmitting, onChange, onSubmit, reset } = logic;

  return (
    <form
      onSubmit={(e) => { e.preventDefault(); void onSubmit(); }}
      className="bg-white rounded-2xl p-4 shadow-md border border-gray-100"
    >
      <div className="flex justify-start items-center gap-2 mb-4">
        <div className="p-2 rounded-full bg-gradient-to-b from-[#5E9CD6] to-[#34D399]">
          <SvgRecolor svg={menu1} color="#ffffff" height="20" width="20" />
        </div>
        <h1 className="text-xl font-bold">Formulir Pasien Masuk</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-1">Nama</label>
          <input
            className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring"
            value={values.nama}
            onChange={(e) => onChange("nama", e.target.value)}
            placeholder="Nama lengkap"
          />
          {errors.nama && <p className="text-red-600 text-xs mt-1">{errors.nama}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">NIK</label>
          <input
            className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring"
            value={values.nik}
            onChange={(e) => onChange("nik", e.target.value)}
            placeholder="16 digit"
            maxLength={16}
          />
          {errors.nik && <p className="text-red-600 text-xs mt-1">{errors.nik}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Diagnosa Masuk</label>
          <input
            className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring"
            value={values.diagnosaMasuk}
            onChange={(e) => onChange("diagnosaMasuk", e.target.value)}
            placeholder="Diagnosa"
          />
          {errors.diagnosaMasuk && <p className="text-red-600 text-xs mt-1">{errors.diagnosaMasuk}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Tanggal Masuk</label>
          <input
            type="date"
            className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring"
            value={values.tanggalMasuk}
            onChange={(e) => onChange("tanggalMasuk", e.target.value)}
          />
          {errors.tanggalMasuk && <p className="text-red-600 text-xs mt-1">{errors.tanggalMasuk}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Dokter Penanggung Jawab</label>
          <input
            className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring"
            value={values.dokterPenanggungJawab}
            onChange={(e) => onChange("dokterPenanggungJawab", e.target.value)}
            placeholder="Nama Dokter"
          />
          {errors.dokterPenanggungJawab && <p className="text-red-600 text-xs mt-1">{errors.dokterPenanggungJawab}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Ruangan</label>
          <input
            className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring"
            value={values.ruangan}
            onChange={(e) => onChange("ruangan", e.target.value)}
            placeholder="Contoh: Anggrek-3A"
          />
          {errors.ruangan && <p className="text-red-600 text-xs mt-1">{errors.ruangan}</p>}
        </div>
      </div>

      <div className="flex gap-3 justify-end mt-6">
        <Button
          title="Reset"
          type="button"
          className="bg-white border border-[#5E9CD6] !text-[#5E9CD6] font-semibold"
          onClick={reset}
          disabled={isSubmitting}
        />
        <Button
          leftIcon={<SvgRecolor svg={plusIcon} color="#ffffff" height="20" width="20" />}
          title="Simpan"
          type="submit"
          className="bg-[#5E9CD6] font-semibold"
          disabled={isSubmitting}
        />
      </div>
    </form>
  );
};

export default PasienMasukForm;
