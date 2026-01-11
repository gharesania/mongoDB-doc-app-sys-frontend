import axiosInstance from "./axiosInstance";

// ADMIN DASHBOARD
export const getAdminDashboard = () => {
  return axiosInstance.get("/dashboard/admin");
};

// DOCTOR DASHBOARD
export const getDoctorDashboard = () => {
  return axiosInstance.get("/dashboard/doctor");
};

// USER DASHBOARD
export const getUserDashboard = () => {
  return axiosInstance.get("/dashboard/user");
};
