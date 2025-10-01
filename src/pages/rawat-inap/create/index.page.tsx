import PasienMasukForm from "@section/PasienMasukForm";
import React from "react";
import { usePasienMasukForm } from "../hooks/usePasienMasuk";

export const rawatInapCreatePath = '/patient/create';
const RawatInapCreatePage: React.FC = () => {
  const formLogic = usePasienMasukForm();

  return (
    <div className="flex flex-col gap-6">
      <PasienMasukForm logic={formLogic} />
    </div>
  );
};

export default RawatInapCreatePage;
