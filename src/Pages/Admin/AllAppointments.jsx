import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { Spinner } from "react-bootstrap";
import { allAppointmennts } from "../../api/appointmentApi";
import "../styles/Appointments.css";

const AllAppointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchAppointments = async () => {
    try {
      const res = await allAppointmennts();
      console.log(res);
      if (res.data.success) setAppointments(res.data.appointments);
    } catch {
      toast.error("Failed to fetch appointments");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  if (loading) {
    return (
      <div className="text-center mt-5">
        <Spinner animation="border" />
        <p className="mt-2 text-muted">Loading appointments...</p>
      </div>
    );
  }

  return (
    <div className="appointments-container">
      <h4>All Appointments</h4>

      <table className="table appointments-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Patient</th>
            <th>Dr. Name</th>
            <th>Date Time</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {appointments.map((appt, i) => (
            <tr key={appt._id}>
              <td>{i + 1}</td>
              <td>{appt.userID?.name || "N/A"}</td>
              <td>{appt.doctorId?.name}</td>
              <td>{new Date(appt.dateTime).toLocaleString()}</td>
              <td>
                <span
                  className={`status-badge ${
                    appt.status === "Pending"
                      ? "pending"
                      : appt.status === "Completed"
                      ? "completed"
                      : appt.status === "Rejected"
                      ? "rejected"
                      : appt.status === "Accepted"
                      ? "accepted"
                      : ""
                  }`}
                >
                  {appt.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AllAppointments;
