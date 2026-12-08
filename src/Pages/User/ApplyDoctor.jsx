import { useEffect, useState } from "react";
import { applyForDoctor, getMyDoctorApplication } from "../../api/doctorApi";
import { toast } from "react-toastify";
import { Spinner, Badge } from "react-bootstrap";
import "../styles/ApplyDoctor.css";

const ApplyDoctor = () => {
  const [specialist, setSpecialist] = useState("");
  const [fees, setFees] = useState("");

  const [application, setApplication] = useState(null);
  const [hasApplied, setHasApplied] = useState(false);

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  // Check existing application
  const fetchApplication = async () => {
    try {
      const res = await getMyDoctorApplication();

      if (res.data.success) {
        setHasApplied(res.data.applied);
        setApplication(res.data.application);
      }
    } catch (error) {
      console.error(error);
      toast.error("Failed to check application status");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplication();
  }, []);

  // Submit application
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!specialist.trim() || !fees || Number(fees) <= 0) {
      toast.error("Please enter valid application details");
      return;
    }

    try {
      setSubmitting(true);

      const res = await applyForDoctor({
        specialist: specialist.trim(),
        fees: Number(fees),
      });

      if (res.data.success) {
        toast.success(res.data.msg || "Application submitted");

        setSpecialist("");
        setFees("");

        // Fetch newly created application
        await fetchApplication();
      }
    } catch (error) {
      toast.error(
        error.response?.data?.msg ||
          error.response?.data?.message ||
          "Failed to apply for doctor",
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="text-center p-4">
        <Spinner animation="border" />
        <p>Checking application status...</p>
      </div>
    );
  }

  // Application already exists
  if (hasApplied && application) {
    const statusVariant = {
      Pending: "warning",
      Accepted: "success",
      Rejected: "danger",
    };

    return (
      <div className="card p-4 shadow-sm" style={{ maxWidth: "500px" }}>
        <h4 className="mb-3">Doctor Application Status</h4>

        <div className="mb-3">
          <strong>Application ID:</strong>
          <p>{application._id}</p>
        </div>

        <div className="mb-3">
          <strong>Specialization:</strong>
          <p>{application.specialist}</p>
        </div>

        <div className="mb-3">
          <strong>Consultation Fees:</strong>
          <p>₹{application.fees}</p>
        </div>

        <div className="mb-3">
          <strong>Application Status:</strong>
          <div>
            <Badge bg={statusVariant[application.status] || "secondary"}>
              {application.status}
            </Badge>
          </div>
        </div>

        {application.status === "Pending" && (
          <p className="text-muted mb-0">
            Your application is under review by the admin.
          </p>
        )}

        {application.status === "Accepted" && (
          <p className="text-success mb-0">
            Congratulations! Your doctor application has been approved.
          </p>
        )}

        {application.status === "Rejected" && (
          <p className="text-danger mb-0">
            Your doctor application was rejected.
          </p>
        )}
      </div>
    );
  }

  // No existing application: show form
  return (
    <div className="card p-4 shadow-sm" style={{ maxWidth: "500px" }}>
      <h4 className="mb-3">Apply for Doctor</h4>

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Specialization</label>
          <input
            type="text"
            className="form-control"
            placeholder="e.g. Cardiologist"
            value={specialist}
            onChange={(e) => setSpecialist(e.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Consultation Fees</label>
          <input
            type="number"
            className="form-control"
            placeholder="e.g. 500"
            min="1"
            value={fees}
            onChange={(e) => setFees(e.target.value)}
            required
          />
        </div>

        <button
          type="submit"
          className="btn btn-primary w-100"
          disabled={submitting}
        >
          {submitting ? "Submitting..." : "Apply"}
        </button>
      </form>

      <p className="text-muted mt-3 mb-0">
        Your application will be reviewed by admin.
      </p>
    </div>
  );
};

export default ApplyDoctor;
