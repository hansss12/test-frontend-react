import { ReactNode } from "react";
import { ModalWarningBG, ModalWarningIcon } from "../../assets";
import Button from "../Button";
import Modal from "../Modal";

interface WarningModalI {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  subtitle: string;
  information?: string;
  children?: ReactNode
  loading?: boolean
  confirmTitle?: string
  rejectTitle?: string
}

const WarningModal: React.FC<WarningModalI> = ({
  isOpen,
  onClose,
  subtitle,
  title,
  onConfirm,
  information,
  children,
  loading,
  confirmTitle,
  rejectTitle
}) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} className="bg-white z-20">
      <div className="flex flex-col items-center relative w-[500px] p-6">
        <img src={ModalWarningBG} className="absolute top-0 w-full" />
        <img src={ModalWarningIcon} className="w-28 h-28 z-50 mt-10" />
        <p className="font-semibold text-xl my-2 mt-4">{title}</p>
        <p className="text-sm text-center">{subtitle}</p>
        {information && (
          <div className="bg-[#F5F1FF] w-full p-3 mt-4 flex justify-center">
            <p className="font-semibold text-sm">{information}</p>
          </div>
        )}
        {children ?? children}
        <div className="flex justify-between w-full mt-4 gap-4">
          <Button
            onClick={onClose}
            title={rejectTitle ? rejectTitle : "Tidak"}
            type="button"
            className="bg-white border border-[#5E9CD6] font-semibold !text-[#5E9CD6]"
          />
          <Button
            onClick={onConfirm}
            loading={loading ? loading : false}
            title={confirmTitle ? confirmTitle : "Ya, Syncron-kan"}
            type="button"
            className="bg-[#5E9CD6] font-semibold"
          />
        </div>
      </div>
    </Modal>
  );
};

export default WarningModal;
