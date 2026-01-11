import axiosInstance from "./axiosInstance";

/* ======================
   AUTH
======================*/
export const registerUser = (data) => {
  return axiosInstance.post("/user/register", data, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};

export const loginUser = (data) => {
  return axiosInstance.post("/user/login", data);
};

/* ======================
   PROFILE
======================*/
export const getUserInfo = () => {
  return axiosInstance.get("/user/getUserInfo");
};

export const updateProfile = (data) => {
  return axiosInstance.put("/user/updateProfile", data, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};

/* ======================
   LISTS
======================*/

export const getAllDoctors = () => {
  return axiosInstance.get("/user/doctors");
};

export const getAllUsers = () => {
  return axiosInstance.get("/user/users");
};