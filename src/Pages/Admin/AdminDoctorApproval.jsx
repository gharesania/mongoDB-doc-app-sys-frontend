import React, { useEffect, useState } from "react";
import { Card, Spinner, Badge, Button } from "react-bootstrap";
import { toast } from "react-toastify";
import { getDoctorApplications, updateDoctorStatus } from "../../api/doctorApi";
import "../styles/AdminDoctorApproval.css";

const AdminDoctorApproval = () => {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(null);

  const fetchDoctors = async () => {
    try {
      const res = await getDoctorApplications();
      if (res.data.success) {
        setDoctors(res.data.doctors);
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
        fetchDoctors(); // refresh list
      }
    } catch (error) {
      toast.error(error.response?.data?.msg || "Action failed");
    } finally {
      setActionLoading(null);
    }
  };

  /* ======================
     UI STATES
  =======================*/
  if (loading) {
    return (
      <div className="doctors-loader">
        <Spinner animation="border" />
        <p>Loading applications...</p>
      </div>
    );
  }

  if (doctors.length === 0) {
    return <h6 className="text-muted">No doctor applications found</h6>;
  }

  /* ======================
     TABLE UI
  =======================*/
  return (
    <Card className="doctors-card shadow-sm">
      <Card.Body>
        <h4 className="doctors-title">Doctor Applications</h4>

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
              {doctors.map((doc, index) => (
                <tr key={doc._id}>
                  <td>{index + 1}</td>
                  <td className="fw-semibold">{doc.user?.name}</td>
                  <td className="text-muted">{doc.user?.email}</td>

                  <td>{doc.specialist}</td>
                  <td>₹ {doc.fees}</td>
                  <td>
                    <span
                      className={`status-badge ${
                        doc.status === "Pending"
                          ? "pending"
                          : doc.status === "Accepted"
                          ? "accepted"
                          : doc.status === "Reject"
                          ? "rejected"
                          : ""
                      }`}
                    >
                      {doc.status}
                    </span>
                  </td>

                  <td>
                    {doc.status === "Pending" ? (
                      <>
                        <Button
                          size="sm" className="me-3"
                          variant="outline-success"
                          disabled={actionLoading === doc._id}
                          onClick={() =>
                            handleStatusChange(doc._id, "Accepted")
                          }
                        >
                          Accept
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
      </Card.Body>
    </Card>
  );
};

export default AdminDoctorApproval;
