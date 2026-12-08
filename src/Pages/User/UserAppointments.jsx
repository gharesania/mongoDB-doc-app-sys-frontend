import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { Button, Spinner, Modal, Form } from "react-bootstrap";
import { FiEdit } from "react-icons/fi";
import { MdDelete } from "react-icons/md";
import {
  deleteAppointment,
  getAppointmentsByUser,
  updateAppointment,
} from "../../api/appointmentApi";
import "../styles/Appointments.css";
import { getAllDoctors } from "../../../api/userAPI";

const UserAppointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [doctors, setDoctors] = useState([]);
  const [selectedAppointment, setSelectedAppointment] = useState(null);
  const [dateTimeInput, setDateTimeInput] = useState("");
  const [doctorId, setDoctorId] = useState("");
  const [show, setShow] = useState(false);

  const fetchAppointments = async () => {
    try {
      const res = await getAppointmentsByUser();
      if (res.data.success) setAppointments(res.data.appointments);
    } catch {
      toast.error("Failed to fetch appointments");
    } finally {
      setLoading(false);
    }
  };

  const fetchDoctors = async () => {
    try {
      const res = await getAllDoctors();

      console.log("Doctors API Response:", res.data);

      if (res.data.success) {
        setDoctors(res.data.doctors || []);
      } else {
        toast.error("Failed to load doctors");
      }
    } catch (error) {
      console.error("Fetch Doctors Error:", error);
      toast.error(error.response?.data?.msg || "Failed to load doctors");
    }
  };

  useEffect(() => {
    fetchAppointments();
    fetchDoctors();
  }, []);

  const handleEditClick = (appt) => {
    if (appt.status !== "Pending") {
      toast.info("Only pending appointments can be edited");
      return;
    }

    setSelectedAppointment(appt);

    const localDateTime = new Date(
      new Date(appt.dateTime).getTime() -
        new Date(appt.dateTime).getTimezoneOffset() * 60000,
    )
      .toISOString()
      .slice(0, 16);

    setDateTimeInput(localDateTime);
    setDoctorId(appt.doctorId?._id);
    setShow(true);
  };

  const handleUpdate = async () => {
    try {
      const res = await updateAppointment(selectedAppointment._id, {
        dateTime: dateTimeInput,
        doctorId,
      });
      if (res.data.success) {
        toast.success("Appointment updated");
        setShow(false);
        fetchAppointments();
      }
    } catch {
      toast.error("Update failed");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this appointment?")) return;
    try {
      const res = await deleteAppointment(id);
      if (res.data.success) {
        toast.success("Appointment deleted");
        fetchAppointments();
      }
    } catch {
      toast.error("Delete failed");
    }
  };

  if (loading) return <Spinner animation="border" />;

  return (
    <div className="appointments-container">
      <h4>My Appointments</h4>

      <table className="table appointments-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Doctor</th>
            <th>Date & Time</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {appointments.map((appt, i) => (
            <tr key={appt._id}>
              <td>{i + 1}</td>
              <td>Dr. {appt.doctorId?.name}</td>
              <td>{new Date(appt.dateTime).toLocaleString()}</td>
              <td>{appt.status}</td>
              <td>
                {appt.status === "Pending" && (
                  <>
                    <Button size="sm" onClick={() => handleEditClick(appt)}>
                      <FiEdit />
                    </Button>
                    <Button
                      size="sm"
                      variant="danger"
                      onClick={() => handleDelete(appt._id)}
                    >
                      <MdDelete />
                    </Button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Edit Modal */}
      <Modal show={show} onHide={() => setShow(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Edit Appointment</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Control
              type="datetime-local"
              value={dateTimeInput}
              onChange={(e) => setDateTimeInput(e.target.value)}
            />

            <Form.Select
              className="mt-3"
              value={doctorId}
              onChange={(e) => setDoctorId(e.target.value)}
            >
              {doctors.map((doc) => (
                <option key={doc._id} value={doc.userId}>
                  Dr. {doc.name} | {doc.specialist} | ₹{doc.fees}
                </option>
              ))}
            </Form.Select>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button onClick={handleUpdate}>Update</Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default UserAppointments;
