import React, { useEffect, useState } from "react";
import { Card, Spinner, Badge, Button, Form, Row, Col } from "react-bootstrap";
import { toast } from "react-toastify";
import { getDoctorApplications, updateDoctorStatus } from "../../api/doctorApi";
import "../styles/AdminDoctorApproval.css";

const AdminDoctorApproval = () => {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(null);

  // Search and filter
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const fetchDoctors = async () => {
    try {
      const res = await getDoctorApplications();

      if (res.data.success) {
        setDoctors(res.data.doctors || []);
      } else {
        toast.error("Failed to load doctor applications");
      }
    } catch (error) {
      toast.error(error.response?.data?.msg || "Error fetching data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDoctors();
  }, []);

  const handleStatusChange = async (doctorId, status) => {
    try {
      setActionLoading(doctorId);

      const res = await updateDoctorStatus(doctorId, { status });

      if (res.data.success) {
        toast.success(res.data.msg);
        await fetchDoctors();
      }
    } catch (error) {
      toast.error(error.response?.data?.msg || "Action failed");
    } finally {
      setActionLoading(null);
    }
  };

  // Search and status filtering
  const filteredDoctors = doctors.filter((doc) => {
    const search = searchTerm.toLowerCase().trim();

    const matchesSearch =
      doc.user?.name?.toLowerCase().includes(search) ||
      doc.user?.email?.toLowerCase().includes(search) ||
      doc.specialist?.toLowerCase().includes(search);

    const matchesStatus = statusFilter === "All" || doc.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const getStatusBadge = (status) => {
    const variants = {
      Pending: "warning",
      Accepted: "success",
      Rejected: "danger",
    };

    return <Badge bg={variants[status] || "secondary"}>{status}</Badge>;
  };

  if (loading) {
    return (
      <div className="doctors-loader">
        <Spinner animation="border" />
        <p>Loading applications...</p>
      </div>
    );
  }

  return (
    <Card className="doctors-card shadow-sm">
      <Card.Body>
        <h4 className="doctors-title">Doctor Applications</h4>

        {/* Search and Filters */}
        <Row className="g-3 mb-4">
          <Col md={7}>
            <Form.Label>Search Applications</Form.Label>
            <Form.Control
              type="text"
              placeholder="Search by name, email or specialization..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </Col>

          <Col md={5}>
            <Form.Label>Filter by Status</Form.Label>
            <Form.Select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="All">All Applications</option>
              <option value="Pending">Pending</option>
              <option value="Accepted">Accepted</option>
              <option value="Rejected">Rejected</option>
            </Form.Select>
          </Col>
        </Row>

        {/* Application Count */}
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h6 className="mb-0">Application List</h6>
          <Badge bg="info">{filteredDoctors.length} Applications Found</Badge>
        </div>

        {/* Table */}
        {filteredDoctors.length === 0 ? (
          <div className="text-center text-muted py-4">
            No applications found matching your search or filter.
          </div>
        ) : (
          <div className="table-responsive">
            <table className="table doctors-table align-middle">
              <thead>
                <tr>
                  <th>#</th>
                  <th>User</th>
                  <th>Email</th>
                  <th>Specialist</th>
                  <th>Fees</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {filteredDoctors.map((doc, index) => (
                  <tr key={doc._id}>
                    <td>{index + 1}</td>

                    <td className="fw-semibold">{doc.user?.name || "N/A"}</td>

                    <td className="text-muted">{doc.user?.email || "N/A"}</td>

                    <td>{doc.specialist}</td>

                    <td>₹ {doc.fees}</td>

                    <td>{getStatusBadge(doc.status)}</td>

                    <td>
                      {doc.status === "Pending" ? (
                        <>
                          <Button
                            size="sm"
                            className="me-2"
                            variant="outline-success"
                            disabled={actionLoading === doc._id}
                            onClick={() =>
                              handleStatusChange(doc._id, "Accepted")
                            }
                          >
                            {actionLoading === doc._id
                              ? "Processing..."
                              : "Accept"}
                          </Button>

                          <Button
                            size="sm"
                            variant="outline-danger"
                            disabled={actionLoading === doc._id}
                            onClick={() =>
                              handleStatusChange(doc._id, "Rejected")
                            }
                          >
                            Reject
                          </Button>
                        </>
                      ) : (
                        <span className="text-muted">No Action</span>
                      )}
                    </td>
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

export default AdminDoctorApproval;
