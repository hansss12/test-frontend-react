import { ModalSuccessBG, ModalSuccessIcon } from "../../assets";
import Button from "../Button";
import Modal from "../Modal";

interface SuccessModalI {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  subtitle: string;
}

const SuccessModal: React.FC<SuccessModalI> = ({
  isOpen,
  onClose,
  subtitle,
  title,
}) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} className="bg-white">
      <div className="flex flex-col items-center relative w-[500px] p-6">
        <img src={ModalSuccessBG} className="absolute top-0 w-full" />
        <img src={ModalSuccessIcon} className="w-28 h-28 z-50 mt-10" />
        <p className="font-semibold text-xl my-2 mt-4">{title}</p>
        <p className="text-sm max-w-[90%] text-center">{subtitle}</p>
        <div className="flex w-full mt-4">
          <Button
            onClick={onClose}
            title="OK"
            type="button"
            className="bg-[#5E9CD6] font-semibold"
          />
        </div>
      </div>
    </Modal>
  );
};

export default SuccessModal;
