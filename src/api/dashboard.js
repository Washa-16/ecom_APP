import { axiosInstance } from "../service/axiosInstance";
import {
  PRODUCT_DETAIL_API,
  PRODUCT_LIST_API,
} from "../constants/api/dashboard";

export const getProductList = async (query) => {
  try {
    return await axiosInstance.get(PRODUCT_LIST_API, {
      params: query,
    });
  } catch (error) {
    console.error("Failed to fetch product list:", error);
    throw error;
  }
};

export const getProductDetails = async (id) => {
  try {
    return await axiosInstance.get(`${PRODUCT_DETAIL_API}/${id}`);
  } catch (error) {
    console.error("Failed to fetch product details:", error);
    throw error;
  }
};
