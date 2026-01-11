import AdminDashboard from "../Pages/Admin/AdminDashboard";
import DoctorDashboard from "../Pages/Doctor/DoctorDashboard";
import UserDashboard from "../Pages/User/UserDashboard";
import { Spinner } from "react-bootstrap";
import "../Pages/styles/Dashboard.css"


const DashboardHome = ({ user }) => {
  const role = user?.role?.toLowerCase();

  /* ======================
     LOADING / FALLBACK
  =======================*/
  if (!user || !role) {
    return (
      <div className="dashboard-home-loader">
        <Spinner animation="border" />
        <p>Loading dashboard...</p>
      </div>
    );
  }

  /* ======================
     ROLE BASED RENDER
  =======================*/
  return (
    <div className="dashboard-home">
      {role === "admin" && <AdminDashboard />}
      {role === "doctor" && <DoctorDashboard />}
      {role === "user" && <UserDashboard />}
    </div>
  );
};

export default DashboardHome;
