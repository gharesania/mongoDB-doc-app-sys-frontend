// http://localhost:7005/api/doc/apply
import axiosInstance from "./axiosInstance";

export const applyForDoctor = (data) => {
  return axiosInstance.post("/doctor/apply", data);
};

// http://localhost:7005/api/doc/docStatus/695e116a6781e1e98d759c6d

export const updateDoctorStatus = (docID, data) => {
  return axiosInstance.patch(`/doctor/docStatus/${docID}`, data);
};

export const getDoctorApplications = () => {
  return axiosInstance.get("/doctor/docApplyList");
};

export const getMyDoctorApplication = () => {
  return axiosInstance.get("/doctor/myApplication");
};