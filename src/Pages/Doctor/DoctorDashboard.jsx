import { useEffect, useState } from "react";
import { Row } from "react-bootstrap";
import { getDoctorDashboard } from "../../api/dashboardApi";
import StatCard from "../../Components/StatCard";
import "../styles/Dashboard.css"


const DoctorDashboard = () => {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    const fetchStats = async () => {
      const res = await getDoctorDashboard();
      if (res.data.success) setStats(res.data.data);
    };
    fetchStats();
  }, []);

  if (!stats) return <p className="dashboard-loader">Loading dashboard...</p>;

  return (
    <div className="dashboard-container">
      <h4 className="dashboard-title">Doctor Dashboard</h4>
      <Row>
        <StatCard title="My Appointments" value={stats.totalAppointments} />
        <StatCard title="My Patients" value={stats.totalPatients} />
      </Row>
    </div>
  );
};

export default DoctorDashboard;
