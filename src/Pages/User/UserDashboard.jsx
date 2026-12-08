import { useEffect, useState } from "react";
import { Row, Spinner } from "react-bootstrap";
import { getUserDashboard } from "../../api/dashboardApi";
import StatCard from "../../Components/StatCard";
import "../styles/Dashboard.css";

const UserDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await getUserDashboard();

        if (res.data.success) {
          setStats(res.data.data);
        } else {
          setError("Failed to load dashboard statistics");
        }
      } catch (err) {
        console.error("Dashboard Error:", err);
        setError(err.response?.data?.msg || "Unable to load dashboard");
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="dashboard-loader">
        <Spinner animation="border" />
        <p>Loading dashboard...</p>
      </div>
    );
  }

  if (error) {
    return <p className="text-danger">{error}</p>;
  }

  return (
    <div className="dashboard-container">
      <h4 className="dashboard-title">My Dashboard</h4>

      <Row>
        <StatCard
          title="My Appointments"
          value={stats?.totalAppointments ?? 0}
        />
      </Row>
    </div>
  );
};

export default UserDashboard;
