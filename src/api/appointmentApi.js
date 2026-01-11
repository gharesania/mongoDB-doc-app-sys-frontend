import axiosInstance from "./axiosInstance";

export const createAppointment = (data) => {
  return axiosInstance.post("/appointment/createAppointment", data);
};

export const allAppointmennts = (data) => {
  return axiosInstance.get("/appointment/allAppointments");
};

export const getAppointmentsOfDoctor = () => {
  return axiosInstance.get("/appointment/showAppointmentsOfDoctor");
};

export const updateAppointment = (id, data) => {
  return axiosInstance.put(`/appointment/updateAppoint/${id}`, data);
}

export const deleteAppointment = (id) => {
  return axiosInstance.delete(`/appointment/deleteAppoint/${id}`);
}

export const updateAppointmentStatusByDoctor = (id, data) => {
  return axiosInstance.patch(`/appointment/statusUpdateByDoctor/${id}`, data);
};

/* ======================
   APPOINTMENT (USER)
======================*/
export const getAppointmentsByUser = () => {
  return axiosInstance.get("/appointment/getAppointmentsByUser");
};
