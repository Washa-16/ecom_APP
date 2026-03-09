import { Outlet } from "react-router-dom";
import { loginImage, phoneIcon } from "../../constants/imageConstants";
import styles from "./authLayout.module.scss";

const AuthLayout = () => {
  return (
    <div className="container-fluid vh-100">
      <div className="row h-100">
        <div className="col-md-6 d-flex align-items-center justify-content-center bg-white">
          <div style={{ width: "400px" }}>
            <Outlet />
          </div>
        </div>

        <div
          className={`col-md-6 d-none d-md-flex align-items-center justify-content-center text-white position-relative ${styles.primaryCustombg}`}
        >
          <div className="position-absolute top-0 end-0 p-3 small d-flex align-items-center gap-2">
            <img
              src={phoneIcon}
              alt="Phone Icon"
              className="ms-4"
              width="16"
              height="16"
            />
            +91 2425262728
          </div>

          <div className="text-center px-2">
            <img
              src={loginImage}
              alt="Login"
              className="img-fluid mb-4 h-25"
              //style={{ maxHeight: "550px" }}
            />

            <h3 className="fw-bold">Sign in to My E-Commerce</h3>
            <p>Lorem Ipsum is simply</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
