import React from "react";
import { useContext } from "react";
import { AuthContext } from "../context/Auth";
import { Navigate } from "react-router-dom";
import { LOGIN_PATH } from "./url";
import { useSelector } from "react-redux";

const PrivateRoutes = ({ children }) => {
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
  console.log(isAuthenticated,'isAuthenticated');
  
  // const {authtoken}= useContext(AuthContext)
  // console.log(authtoken,"authToken");

  if (!isAuthenticated) {
    return <Navigate to={LOGIN_PATH} />;
  }
  return children;
};

export default PrivateRoutes;
