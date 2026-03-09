import { Outlet, useNavigate } from "react-router-dom";
import { useContext, useState } from "react";
import { AuthContext } from "../../context/Auth";
import { NormalButton } from "../../component/common/button";
import { cartIcon, profileIcon } from "../../constants/imageConstants";
import styles from "./mainLayout.module.scss";
import { CART_PATH } from "../../constants/url";
import { logout } from "../../redux/slice/authSlice";
import { useDispatch } from "react-redux";
import Modal from "../../component/modal/modal";
import ProfileModal from "../../component/modal/profileModal ";

const MainLayout = () => {
  //const { logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [isOPen, setIsOpen] = useState();
  const [profileOpen, setProfileOpen] = useState();

  const handleCartClick = () => {
    navigate(CART_PATH);
  };

  const handleLogout = () => {
    dispatch(logout());
    setIsOpen(false);
  };

  const handleOpen = () => {
    setIsOpen(true);
  };
  const handleClose = () => {
    setIsOpen(false);
  };
  //Profile Modal

  const profileModalOpen = () => {
    setProfileOpen(true);
  };

  const profileModalClose = () => {
    setProfileOpen(false);
  };

  return (
    <>
      <nav className="navbar navbar-dark bg-dark px-3">
        <span className="navbar-brand">My E-Commerce</span>
        <div className="d-flex gap-4">
          <img
            src={profileIcon}
            className="h-10 w-10 rounded-full object-cover p-2 cursor-pointer bg-slate-50 hover:shadow-[0_0_18px_rgba(255,255,255,0.7)] hover:-translate-y-1 transition duration-700"
            //className={`${styles.cartStyle} img-fluid bg-light p-2 rounded-circle`}
            alt="Profile Icon"
            onClick={profileModalOpen}
          />
          <img
            src={cartIcon}
            className={`${styles.cartStyle} img-fluid bg-light p-2 rounded-circle`}
            alt="Cart"
            onClick={handleCartClick}
          />
          <NormalButton
            variant="danger"
            size="sm"
            //onClick={() => dispatch(logout())}
            onClick={handleOpen}
          >
            Logout
          </NormalButton>
        </div>
      </nav>

      <div className="container mt-4">
        <Outlet />
      </div>

      <Modal
        isOpen={isOPen}
        title="Logout"
        description="Are you sure you want to logout?"
        onConfirm={handleLogout}
        onClose={handleClose}
      />
      <ProfileModal isOpen={profileOpen} onClose={profileModalClose} />
    </>
  );
};

export default MainLayout;
