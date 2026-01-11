import { useEffect, useState } from "react";
import { Row } from "react-bootstrap";
import { getAdminDashboard } from "../../api/dashboardApi";
import StatCard from "../../Components/StatCard";
import "../styles/Dashboard.css";
import AdminDoctorApproval from "./AdminDoctorApproval";

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    const fetchStats = async () => {
      const res = await getAdminDashboard();
      if (res.data.success) setStats(res.data.data);
    };
    fetchStats();
  }, []);

  if (!stats) return <p className="dashboard-loader">Loading dashboard...</p>;

  return (
    <>
      <div className="dashboard-container">
        <h4 className="dashboard-title">Admin Dashboard</h4>
        <Row>
          <StatCard title="Total Users" value={stats.totalUsers} />
          <StatCard title="Total Doctors" value={stats.totalDoctors} />
          <StatCard
            title="Total Appointments"
            value={stats.totalAppointments}
          />
          <StatCard
            title="Total Pending Appointments"
            value={stats.totalPendingAppointments} 
          />  
          <StatCard
            title="Total Completed Appointments"
            value={stats.totalCompleteAppointments}
          />
        </Row>

      </div>
        {/* <AdminDoctorApproval/> */}

    </>
  );
};

export default AdminDashboard;
