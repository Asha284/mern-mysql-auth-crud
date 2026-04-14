import axios from "./axios";

// 🔐 REGISTER
export const registerUser = (data) => {
  return axios.post("/auth/register", data);
};

// 🔐 LOGIN
export const loginUser = (data) => {
  return axios.post("/auth/login", data);
};

// 🔐 GET CURRENT USER
export const getMe = () => {
  return axios.get("/auth/me");
};

// 🔐 FORGOT PASSWORD
export const forgotPassword = (data) => {
  return axios.post("/auth/forgot-password", data);
};

// 🔐 RESET PASSWORD
export const resetPassword = (data) => {
  return axios.post("/auth/reset-password", data);
};