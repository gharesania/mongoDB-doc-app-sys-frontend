import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { Button, Spinner } from "react-bootstrap";
import {
  getAppointmentsOfDoctor,
  updateAppointmentStatusByDoctor,
} from "../../api/appointmentApi";
import "../styles/Appointments.css";

const DoctorAppointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchAppointments = async () => {
    try {
      const res = await getAppointmentsOfDoctor();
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

  const updateStatus = async (id, status) => {
    try {
      const res = await updateAppointmentStatusByDoctor(id, { status });
      if (res.data.success) {
        toast.success(res.data.msg);
        fetchAppointments();
      }
    } catch (error) {
      toast.error("Status update failed");
    }
  };

  if (loading) return <Spinner animation="border" />;

  return (
    <div className="appointments-container">
      <h4>Patient Appointments</h4>

      <table className="table appointments-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Patient</th>
            <th>Date & Time</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {appointments.map((appt, i) => (
            <tr key={appt._id}>
              <td>{i + 1}</td>
              <td>{appt.userID?.name || "N/A"}</td>
              <td>{new Date(appt.dateTime).toLocaleString()}</td>
              <td>
                <span
                  className={`status-badge ${
                    appt.status === "Pending"
                      ? "pending"
                      : appt.status === "Accepted"
                      ? "accepted"
                      : appt.status === "Completed"
                      ? "completed"
                      : appt.status === "Rejected"
                      ? "rejected"
                      : ""
                  }`}
                >
                  {appt.status}
                </span>
              </td>

              <td>
                {appt.status === "Pending" && (
                  <>
                    <Button
                      size="sm"
                      className="me-2"
                      variant="outline-success"
                      onClick={() => updateStatus(appt._id, "Accepted")}
                    >
                      Approve
                    </Button>

                    <Button
                      size="sm"
                      variant="outline-danger"
                      onClick={() => updateStatus(appt._id, "Rejected")}
                    >
                      Reject
                    </Button>
                  </>
                )}

                {appt.status === "Accepted" && (
                  <Button
                    size="sm"
                    variant="primary"
                    onClick={() => updateStatus(appt._id, "Completed")}
                  >
                    Complete
                  </Button>
                )}

                {(appt.status === "Completed" ||
                  appt.status === "Rejected") && (
                  <span className="text-muted">No Action</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default DoctorAppointments;
