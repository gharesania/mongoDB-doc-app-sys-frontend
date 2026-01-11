import React, { useState, useEffect } from "react";
import { toast } from "react-toastify";
import { Card, Form, Button, Spinner } from "react-bootstrap";
import "../styles/CreateAppointment.css";
import { createAppointment, getAppointmentsByUser } from "../../api/appointmentApi";
import { getAllDoctors } from "../../api/userAPI";

const CreateAppointment = () => {
  const [doctors, setDoctors] = useState([]);
  const [dateTimeInput, setDateTimeInput] = useState("");
  const [doctorId, setDoctorId] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  getAppointmentsByUser
  /* ======================
     FETCH DOCTORS
  =======================*/
  const fetchData = async () => {
    try {
      const res = await getAllDoctors();
      console.log(res.data);

      if (res.data.success) {
        setDoctors(res.data.doctors);
      } else {
        toast.error("Failed to load doctors");
      }
    } catch (error) {
      console.log(error);
      toast.error("Error fetching doctors list");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  /* ======================
     SUBMIT
  =======================*/
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!dateTimeInput || !doctorId) {
      toast.error("Please select date & doctor");
      return;
    }

    try {
      setSubmitting(true);

      const res = await createAppointment({
        dateTime: dateTimeInput,
        doctorId,
      });

      if (res.data.success) {
        toast.success(res.data.msg || "Appointment created");
        setDateTimeInput("");
        setDoctorId("");
      } else {
        toast.error(res.data.msg);
      }
    } catch (error) {
      console.log(error)
      toast.error(error.response?.data?.msg || "Appointment creation failed");
    } finally {
      setSubmitting(false);
    }
  };

  /* ======================
     UI STATES
  =======================*/
  if (loading) {
    return (
      <div className="appointment-loader">
        <Spinner animation="border" />
        <p>Loading doctors...</p>
      </div>
    );
  }

  return (
    <Card className="create-appointment-card shadow-sm">
      <Card.Body>
        <h4 className="appointment-title">Create Appointment</h4>

        <Form onSubmit={handleSubmit}>
          {/* Date & Time */}
          <Form.Group className="mb-3">
            <Form.Label>Select Date & Time</Form.Label>
            <Form.Control
              type="datetime-local"
              value={dateTimeInput}
              onChange={(e) => setDateTimeInput(e.target.value)}
              required
            />
          </Form.Group>

          {/* Doctor */}
          <Form.Group className="mb-4">
            <Form.Label>Select Doctor</Form.Label>
            <Form.Select
              value={doctorId}
              onChange={(e) => setDoctorId(e.target.value)}
              required
            >
              <option value="">-- Select Doctor --</option>

              {doctors.map((doc) => (
                <option key={doc._id} value={doc._id}>
                  Dr. {doc.name}
                </option>
              ))}
            </Form.Select>
          </Form.Group>

          <Button
            type="submit"
            className="appointment-btn"
            disabled={submitting}
          >
            {submitting ? "Creating..." : "Create Appointment"}
          </Button>
        </Form>
      </Card.Body>
    </Card>
  );
};

export default CreateAppointment;
