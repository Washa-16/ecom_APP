import { axiosInstance } from "../service/axiosInstance";
import { USER_LOGIN_API } from "../constants/api/login";

export const userLogin = async (payload) => {
  try {
    return await axiosInstance.post(USER_LOGIN_API, payload);
  } catch (error) {
    console.error("Login failed:", error);
    throw error;
  }
};
