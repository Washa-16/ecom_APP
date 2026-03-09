import React from "react";
import { createPortal } from "react-dom";
import { NormalButton } from "../common/button";

const Modal = ({
  isOpen,
  onConfirm,
  onClose,
  title,
  description,
  confirmText = "Confirm",
  cancelText = "Cancel",
}) => {
  if (!isOpen) return null;

  const modalRoot = document.getElementById("modal-root");
  if (!modalRoot) return null;

  return createPortal(
    <div className="position-fixed top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center bg-dark bg-opacity-50">
      <div className="card p-3 shadow-lg ">
        <div>
          <h4>{title}</h4>
          <hr/>
          <p>{description}</p>
        </div>
        <div className="d-flex gap-2 justify-content-end">
          <NormalButton variant="dark" onClick={onConfirm}>{confirmText}</NormalButton>
          <NormalButton variant="secondary" onClick={onClose}>{cancelText}</NormalButton>
        </div>
      </div>
    </div>,
    modalRoot,
  );
};

export default Modal;
