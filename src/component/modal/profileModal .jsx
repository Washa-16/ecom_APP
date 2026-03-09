import React from "react";
import { createPortal } from "react-dom";
import { personImage } from "../../constants/imageConstants";
import { useGetUserQuery } from "../../redux/service/useAPI";
import Loader from "../common/loader";

const ProfileModal = ({ isOpen, onConfirm, onClose, title }) => {
  const { data, error, isLoading } = useGetUserQuery(1);
  const modalRoot = document.getElementById("modal-root");
  if (!isOpen) return null;
  if (!modalRoot) return null;
  if (isLoading) return <Loader />;
  return createPortal(
    <div className="fixed inset-0 flex items-center justify-center z-50">
      <div className=" p-6 rounded-xl w-[420px] relative">
        <button onClick={onClose} className="absolute top-8 right-10">
          ✕
        </button>

        {/* Profile Card */}
        <div className="bg-gray-100 rounded-2xl  flex items-center overflow-hidden gap-6">
          <div className="bg-amber-950 p-4 rounded-tr-full">
            <img
              src={personImage}
              className="w-20 h-20 rounded-full object-cover mr-7"
              alt="profile"
            />
          </div>

          <div>
            <h2 className="text-xl font-semibold text-black">{data.username}</h2>

            <p className="text-gray-600">{data.email}</p>

            <button className="px-4 py-1 border border-purple-400 text-purple-600 rounded-full hover:bg-purple-100">
              Message
            </button>
          </div>
        </div>
      </div>
    </div>,
    modalRoot,
  );
};

export default ProfileModal;
