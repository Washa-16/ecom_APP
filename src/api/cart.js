import { axiosInstance } from "../service/axiosInstance";
import { ADD_CART_API, GET_CART_API } from "../constants/api/cart";

export const addToCart = async (payload) => {
  try {
    return await axiosInstance.post(ADD_CART_API, payload);
  } catch (error) {
    console.error("Add to cart failed:", error);
    throw error;
  }
};

export const getCart = async (id) => {
  try {
    return await axiosInstance.get(`${GET_CART_API}/${id}`);
  } catch (error) {
    console.error("Error fetching cart:", error);
    throw error;
  }
};
