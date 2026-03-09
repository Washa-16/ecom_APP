import { BrowserRouter, Routes, Route } from "react-router-dom";
import LoginComp from "../pages/login";
import DashboardComp from "../pages/dashboard";
import {
  LOGIN_PATH,
  DASHBOARD_PATH,
  CART_PATH,
  PRODUCT_DETAIL_PATH,
} from "../constants/url";
import PrivateRoutes from "../constants/privateRoutes";
import AuthLayout from "../layout/authLayout/AuthLayout";
import MainLayout from "../layout/mainLayout/MainLayout";
import ViewProduct from "../pages/dashboard/product/ViewProduct";
import CartComp from "../pages/cart";

export const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AuthLayout />}>
          <Route path="/" element={<LoginComp />} />
          <Route path={LOGIN_PATH} element={<LoginComp />} />
        </Route>
        <Route
          element={
            <PrivateRoutes>
              <MainLayout />
            </PrivateRoutes>
          }
        >
          <Route path={DASHBOARD_PATH} element={<DashboardComp />} />
          <Route path={PRODUCT_DETAIL_PATH} element={<ViewProduct />} />
          <Route path={CART_PATH} element={<CartComp />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};
