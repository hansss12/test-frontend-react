import { PasienAktif } from "@interfaces/rawat-inap";
import moment from "moment";
import { Columns } from "../../components/Table";

export const HeaderPasien = (
): Columns<PasienAktif>[] => {
  return [
    {
      fieldId: "index",
      label: "No",
    },
    {
      fieldId: "nama",
      label: "Nama",
      renderHeader: () => (
        <div className="flex justify-start">
          <p>Nama</p>
        </div>
      ),
      render: (data) => (
        <div className="flex justify-start items-center gap-2">
          <p className="font-normal">{data?.nama}</p>
        </div>
      ),
    },
    {
      fieldId: "diagnose",
      label: "Diagnose",
      renderHeader: () => (
        <div className="flex justify-start">
          <p>Diagnosa Masuk</p>
        </div>
      ),
      render: (data) => (
        <div className="flex justify-start">
          <p className="font-normal">{data?.diagnosaMasuk}</p>
        </div>
      ),
    },
    {
      fieldId: "nik",
      label: "NIK",
      renderHeader: () => (
        <div className="flex justify-center">
          <p>NIK</p>
        </div>
      ),
      render: (data) => (
        <div className="flex justify-center">
          <p className="font-normal">{data?.nik}</p>
        </div>
      ),
    },
    {
      fieldId: "tanggal_masuk",
      label: "Tanggal Masuk",
      renderHeader: () => (
        <div className="flex justify-center">
          <p>Tanggal Masuk</p>
        </div>
      ),
      render: (data) => (
        <div className="flex justify-center">
          <p className="font-normal">{moment(data?.tanggalMasuk).format("MMMM Do YYYY")}</p>
        </div>
      ),
    },
    {
      fieldId: "doctor",
      label: "doctor",
      renderHeader: () => (
        <div className="flex justify-center">
          <p>Dokter</p>
        </div>
      ),
      render: (data) => (
        <div className="flex justify-center">
          <p className="font-normal">{data?.dokterPenanggungJawab}</p>
        </div>
      ),
    },
    {
      fieldId: "ruangam",
      label: "ruangam",
      renderHeader: () => (
        <div className="flex justify-center">
          <p>Ruangan</p>
        </div>
      ),
      render: (data) => (
        <div className="flex justify-center">
          <p className="font-normal">{data?.ruangan}</p>
        </div>
      ),
    },
  ];
};
