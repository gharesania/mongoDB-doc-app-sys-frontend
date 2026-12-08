import React, { useState, useEffect } from "react";
import { toast } from "react-toastify";
import { Card, Form, Button, Spinner, Row, Col, Badge } from "react-bootstrap";

import "../styles/CreateAppointment.css";

import { createAppointment } from "../../api/appointmentApi";

import { getAllDoctors } from "../../../api/userAPI";

const CreateAppointment = () => {
  const [doctors, setDoctors] = useState([]);
  const [dateTimeInput, setDateTimeInput] = useState("");
  const [doctorId, setDoctorId] = useState("");

  const [searchTerm, setSearchTerm] = useState("");
  const [specialization, setSpecialization] = useState("");
  const [maxFees, setMaxFees] = useState("");
  const [sortOrder, setSortOrder] = useState("");

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  // Fetch doctors
  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await getAllDoctors();

        if (res.data.success) {
          setDoctors(res.data.doctors || []);
        } else {
          toast.error("Failed to load doctors");
        }
      } catch (error) {
        console.error(error);
        toast.error("Error fetching doctors list");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Get unique specializations
  const specializations = [
    ...new Set(doctors.map((doc) => doc.specialist).filter(Boolean)),
  ];

  // Filter doctors
  const filteredDoctors = doctors
    .filter((doc) => {
      const matchesSearch =
        doc.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        doc.specialist?.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesSpecialization =
        !specialization || doc.specialist === specialization;

      const matchesFees = !maxFees || Number(doc.fees) <= Number(maxFees);

      return matchesSearch && matchesSpecialization && matchesFees;
    })
    .sort((a, b) => {
      if (sortOrder === "low") {
        return Number(a.fees) - Number(b.fees);
      }

      if (sortOrder === "high") {
        return Number(b.fees) - Number(a.fees);
      }

      return 0;
    });

  // Submit appointment
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!dateTimeInput || !doctorId) {
      toast.error("Please select date & doctor");
      return;
    }

    if (new Date(dateTimeInput) <= new Date()) {
      toast.error("Please select a future appointment date and time");
      return;
    }

    try {
      setSubmitting(true);

      const res = await createAppointment({
        dateTime: dateTimeInput,
        doctorId,
      });

      if (res.data.success) {
        toast.success(res.data.msg || "Appointment created successfully");
        setDateTimeInput("");
        setDoctorId("");
      } else {
        toast.error(res.data.msg || "Appointment creation failed");
      }
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.msg || "Appointment creation failed");
    } finally {
      setSubmitting(false);
    }
  };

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
        <h4 className="appointment-title">Book an Appointment</h4>

        <p className="text-muted">
          Find a doctor and schedule your consultation.
        </p>

        {/* Doctor Filters */}
        <h6 className="mb-3">Find Your Doctor</h6>

        <Row className="g-3 mb-4">
          <Col md={6}>
            <Form.Label>Search Doctor</Form.Label>
            <Form.Control
              type="text"
              placeholder="Search by doctor name or specialization"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </Col>

          <Col md={6}>
            <Form.Label>Specialization</Form.Label>
            <Form.Select
              value={specialization}
              onChange={(e) => setSpecialization(e.target.value)}
            >
              <option value="">All Specializations</option>

              {specializations.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </Form.Select>
          </Col>

          <Col md={6}>
            <Form.Label>Maximum Consultation Fees (₹)</Form.Label>
            <Form.Control
              type="number"
              min="0"
              placeholder="Enter maximum fees"
              value={maxFees}
              onChange={(e) => setMaxFees(e.target.value)}
            />
          </Col>

          <Col md={6}>
            <Form.Label>Sort By Fees</Form.Label>
            <Form.Select
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
            >
              <option value="">Default Order</option>
              <option value="low">Lowest Fees First</option>
              <option value="high">Highest Fees First</option>
            </Form.Select>
          </Col>
        </Row>

        {/* Doctor List */}
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h6 className="mb-0">Available Doctors</h6>
          <Badge bg="info">{filteredDoctors.length} Doctors Found</Badge>
        </div>

        {filteredDoctors.length === 0 ? (
          <p className="text-muted text-center py-3">
            No doctors found matching your filters.
          </p>
        ) : (
          <Form.Group className="mb-4">
            <Form.Label>Select Doctor *</Form.Label>

            <Form.Select
              value={doctorId}
              onChange={(e) => setDoctorId(e.target.value)}
              required
            >
              <option value="">-- Select Doctor --</option>

              {filteredDoctors.map((doc) => (
                <option key={doc._id} value={doc.userId}>
                  Dr. {doc.name} | {doc.specialist} | ₹{doc.fees}
                </option>
              ))}
            </Form.Select>
          </Form.Group>
        )}

        {/* Selected Doctor Details */}
        {doctorId && (
          <Card className="mb-4 border-primary">
            <Card.Body>
              {(() => {
                const selectedDoctor = doctors.find(
                  (doc) => doc.userId === doctorId,
                );

                if (!selectedDoctor) return null;

                return (
                  <>
                    <h6>Selected Doctor</h6>
                    <h5>Dr. {selectedDoctor.name}</h5>
                    <Badge bg="info" className="mb-2">
                      {selectedDoctor.specialist}
                    </Badge>
                    <p className="mb-0">
                      Consultation Fees: ₹{selectedDoctor.fees}
                    </p>
                  </>
                );
              })()}
            </Card.Body>
          </Card>
        )}

        {/* Appointment Form */}
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-4">
            <Form.Label>Select Date & Time *</Form.Label>
            <Form.Control
              type="datetime-local"
              value={dateTimeInput}
              min={new Date(Date.now() - new Date().getTimezoneOffset() * 60000)
                .toISOString()
                .slice(0, 16)}
              onChange={(e) => setDateTimeInput(e.target.value)}
              required
            />
          </Form.Group>

          <Button
            type="submit"
            className="appointment-btn w-100"
            disabled={submitting || !doctorId || !filteredDoctors.length}
          >
            {submitting ? "Booking..." : "Book Appointment"}
          </Button>
        </Form>
      </Card.Body>
    </Card>
  );
};

export default CreateAppointment;
