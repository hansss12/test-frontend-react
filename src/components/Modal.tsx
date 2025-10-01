import React from "react";

type ModalProps = {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  className: string
};

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, children, className }) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 flex items-center justify-center bg-black/40 z-[999] transition-opacity duration-300 ease-in-out"
      onClick={onClose}
    >
      <div
        className={`${className} rounded-lg shadow-lg transform transition-transform duration-300 ease-in-out scale-95 animate-fadeIn`}
        onClick={(e) => e.stopPropagation()}
      >
        {children}
      </div>
    </div>
  );
};

export default Modal;