import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Spinner } from "react-bootstrap";
import DashboardLayout from "../Components/DashboardLayout";
import { getUserInfo } from "../../api/userAPI";

// Pages
import DashboardHome from "../Pages/DashboardHome";
import Profile from "../Pages/common/Profile";
import CreateAppointment from "../Pages/User/CreateAppointment";
import DoctorsList from "../Pages/User/DoctorsList";
import UsersList from "../Pages/Admin/UsersList";
import ApplyDoctor from "../Pages/User/ApplyDoctor";
import Notifications from "../Pages/common/Notifications";
import DoctorAppointments from "../Pages/Doctor/DoctorAppointments";
import UserAppointments from "../Pages/User/UserAppointments";
import AdminDoctorApproval from "./Admin/AdminDoctorApproval";

import "./DashboardPage.css";
import AllAppointments from "./Admin/AllAppointments";
import AdminDoctorsList from "./Admin/AdminDoctorList";

const DashboardPage = () => {
  const [user, setUser] = useState(null);
  const [activePage, setActivePage] = useState("dashboard");
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token6163");
    navigate("/", { replace: true });
  };

  const fetchUser = async () => {
    try {
      const res = await getUserInfo();
      if (res.data.success) {
        setUser(res.data.user);
      } else {
        handleLogout();
      }
    } catch {
      handleLogout();
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUser();
  }, []);

  const renderContent = () => {
    switch (activePage) {
      case "dashboard":
        return <DashboardHome user={user} />;
      case "profile":
        return <Profile user={user} onProfileUpdate={fetchUser} />;
      case "appointments":
        if (user.role === "Doctor") return <DoctorAppointments />;
        if (user.role === "Admin") return <AllAppointments />;
        return <UserAppointments />;
      case "create-appointment":
        return <CreateAppointment />;
      case "doctors":
        if (user.role === "Admin") return <AdminDoctorsList />;
        return <DoctorsList />;
      case "doctor-approval":
        return <AdminDoctorApproval />;
      case "users":
        if (user.role === "Admin") return <UsersList />;
      case "apply-doctor":
        return <ApplyDoctor />;
      case "notifications":
        return <Notifications />;
      default:
        return <DashboardHome user={user} />;
    }
  };

  /* ======================
     LOADING STATE
  =======================*/
  if (loading) {
    return (
      <div className="dashboard-page-loader">
        <Spinner animation="border" />
        <p>Loading Dashboard...</p>
      </div>
    );
  }

  return (
    <DashboardLayout
      user={user}
      activePage={activePage}
      setActivePage={setActivePage}
      onLogout={handleLogout}
    >
      <div className="dashboard-content">{renderContent()}</div>
    </DashboardLayout>
  );
};

export default DashboardPage;
