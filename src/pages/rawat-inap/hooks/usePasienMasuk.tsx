import { CreatePasienMasukDTO, PasienAktif } from "@interfaces/rawat-inap";
import { createPasienMasukMock } from "../../../mocks/rawat-inap";
import { useState } from "react";
import { toast } from "react-toastify";

export interface UsePasienMasukFormResult {
  values: CreatePasienMasukDTO;
  errors: Partial<Record<keyof CreatePasienMasukDTO, string>>;
  isSubmitting: boolean;
  onChange: (field: keyof CreatePasienMasukDTO, value: string) => void;
  onSubmit: (onSuccess?: (row: PasienAktif) => void) => Promise<void>;
  reset: () => void;
}

const initial: CreatePasienMasukDTO = {
  nama: "",
  nik: "",
  diagnosaMasuk: "",
  tanggalMasuk: "",
  dokterPenanggungJawab: "",
  ruangan: "",
};

export function usePasienMasukForm(): UsePasienMasukFormResult {
  const [values, setValues] = useState<CreatePasienMasukDTO>(initial);
  const [errors, setErrors] = useState<UsePasienMasukFormResult["errors"]>({});
  const [isSubmitting, setSubmitting] = useState(false);

  const onChange = (field: keyof CreatePasienMasukDTO, value: string) => {
    setValues(v => ({ ...v, [field]: value }));
    setErrors(e => ({ ...e, [field]: undefined }));
  };

  const validate = (): boolean => {
    const e: UsePasienMasukFormResult["errors"] = {};
    if (!values.nama.trim()) e.nama = "Nama wajib diisi";
    if (!values.nik.trim()) e.nik = "NIK wajib diisi";
    else if (!/^\d{16}$/.test(values.nik)) e.nik = "NIK harus 16 digit angka";
    if (!values.diagnosaMasuk.trim()) e.diagnosaMasuk = "Diagnosa masuk wajib diisi";
    if (!values.tanggalMasuk) e.tanggalMasuk = "Tanggal masuk wajib diisi";
    if (!values.dokterPenanggungJawab.trim()) e.dokterPenanggungJawab = "Dokter PJ wajib diisi";
    if (!values.ruangan.trim()) e.ruangan = "Ruangan wajib diisi";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onSubmit = async (onSuccess?: (row: PasienAktif) => void) => {
    if (!validate()) return;
    try {
      setSubmitting(true);
      const saved = await createPasienMasukMock(values);
      toast.success("Pasien berhasil didaftarkan ke rawat inap");
      onSuccess?.(saved);
      setValues(initial);
      setErrors({});
    } catch (err) {
      toast.error("Gagal menyimpan data");
    } finally {
      setSubmitting(false);
    }
  };

  const reset = () => {
    setValues(initial);
    setErrors({});
  };

  return { values, errors, isSubmitting, onChange, onSubmit, reset };
}
