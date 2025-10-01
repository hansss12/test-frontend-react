import DaftarPasienAktif from "@section/DaftarPasienAktifForm";
import React from "react";
import { usePasienAktifList } from "./hooks/usePasienMasukList";

export const rawatInapPath = '/patient';
const RawatInapPage: React.FC = () => {
  const listLogic = usePasienAktifList();

  return (
    <div className="flex flex-col gap-6">
      <DaftarPasienAktif logic={listLogic} />
    </div>
  );
};

export default RawatInapPage;
