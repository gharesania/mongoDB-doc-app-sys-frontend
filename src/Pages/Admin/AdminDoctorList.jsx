import { useEffect, useState } from "react";
import { Card, Spinner, Form, Row, Col, Badge } from "react-bootstrap";
import { toast } from "react-toastify";
import { getAllDoctors } from "../../../api/userAPI";
import "../styles/DoctorsList.css";

const AdminDoctorsList = () => {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);

  // Search and filter states
  const [searchTerm, setSearchTerm] = useState("");
  const [specialization, setSpecialization] = useState("");
  const [sortOrder, setSortOrder] = useState("");

  const fetchDoctors = async () => {
    try {
      const res = await getAllDoctors();

      if (res.data.success) {
        setDoctors(res.data.doctors || []);
      } else {
        toast.error("Failed to load doctors");
      }
    } catch (error) {
      toast.error(error.response?.data?.msg || "Error fetching doctors");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDoctors();
  }, []);

  // Get unique specializations
  const specializations = [
    ...new Set(doctors.map((doctor) => doctor.specialist).filter(Boolean)),
  ];

  // Search, filter and sort
  const filteredDoctors = doctors
    .filter((doctor) => {
      const search = searchTerm.toLowerCase().trim();

      const matchesSearch =
        doctor.name?.toLowerCase().includes(search) ||
        doctor.email?.toLowerCase().includes(search) ||
        doctor.contactNumber?.includes(search) ||
        doctor.specialist?.toLowerCase().includes(search);

      const matchesSpecialization =
        !specialization || doctor.specialist === specialization;

      return matchesSearch && matchesSpecialization;
    })
    .sort((a, b) => {
      if (sortOrder === "asc") {
        return a.name.localeCompare(b.name);
      }

      if (sortOrder === "desc") {
        return b.name.localeCompare(a.name);
      }

      return 0;
    });

  if (loading) {
    return (
      <div className="doctors-loader">
        <Spinner animation="border" />
        <p>Loading doctors...</p>
      </div>
    );
  }

  return (
    <Card className="doctors-card shadow-sm">
      <Card.Body>
        <h4 className="doctors-title">All Doctors</h4>

        {/* Search and Filters */}
        <Row className="g-3 mb-4">
          <Col md={6}>
            <Form.Label>Search Doctors</Form.Label>
            <Form.Control
              type="text"
              placeholder="Search by name, email, contact or specialization..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </Col>

          <Col md={3}>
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

          <Col md={3}>
            <Form.Label>Sort By Name</Form.Label>
            <Form.Select
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
            >
              <option value="">Default Order</option>
              <option value="asc">Name (A–Z)</option>
              <option value="desc">Name (Z–A)</option>
            </Form.Select>
          </Col>
        </Row>

        {/* Doctor Count */}
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h6 className="mb-0">Doctor List</h6>
          <Badge bg="info">{filteredDoctors.length} Doctors Found</Badge>
        </div>

        {/* Doctor Table */}
        {filteredDoctors.length === 0 ? (
          <div className="text-center text-muted py-4">
            No doctors found matching your search or filters.
          </div>
        ) : (
          <div className="table-responsive">
            <table className="table doctors-table align-middle">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Contact</th>
                  <th>Specialist</th>
                  <th>Consultation Fees</th>
                </tr>
              </thead>

              <tbody>
                {filteredDoctors.map((doctor, index) => (
                  <tr key={doctor._id}>
                    <td>{index + 1}</td>
                    <td className="fw-semibold">{doctor.name}</td>
                    <td>{doctor.email}</td>
                    <td>{doctor.contactNumber || "N/A"}</td>
                    <td>{doctor.specialist}</td>
                    <td>₹ {doctor.fees ?? "N/A"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card.Body>
    </Card>
  );
};

export default AdminDoctorsList;
