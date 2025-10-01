import { ModalDeleteBG, ModalDeleteIcon } from "../../assets";
import Button from "../Button";
import Modal from "../Modal";

interface DeleteModalI {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  subtitle: string;
  information?: string;
}

const DeleteModal: React.FC<DeleteModalI> = ({
  isOpen,
  onClose,
  subtitle,
  title,
  onConfirm,
  information,
}) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} className="bg-white">
      <div className="flex flex-col items-center relative w-[500px] p-6">
        <img src={ModalDeleteBG} className="absolute top-0 w-full" />
        <img src={ModalDeleteIcon} className="w-28 h-28 z-50 mt-10" />
        <p className="font-semibold text-xl my-2 mt-4">{title}</p>
        <p className="text-sm text-center">{subtitle}</p>
        {information && (
          <div className="bg-[#F5F1FF] w-full p-3 mt-4 flex justify-center">
            <p className="font-semibold text-sm">{information}</p>
          </div>
        )}
        <div className="flex justify-between w-full mt-4 gap-4">
          <Button
            onClick={onClose}
            title="Batal"
            type="button"
            className="bg-white border border-[#CF0606] font-semibold !text-[#CF0606]"
          />
          <Button
            onClick={onConfirm}
            title="Ya, Hapus"
            type="button"
            className="bg-[#CF0606] font-semibold"
          />
        </div>
      </div>
    </Modal>
  );
};

export default DeleteModal;
