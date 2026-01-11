import { useState } from "react";
import { applyForDoctor } from "../../api/doctorApi";
import { toast } from "react-toastify";
import "../styles/ApplyDoctor.css";

const ApplyDoctor = () => {
  const [specialist, setSpecialist] = useState("");
  const [fees, setFees] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!specialist || !fees) {
      toast.error("All fields are required");
      return;
    }

    try {
      setLoading(true);

      const res = await applyForDoctor({
        specialist,
        fees,
      });

      if (res.data.success) {
        toast.success(res.data.message || "Application submitted");
        setSpecialist("");
        setFees("");
      }
    } catch (error) {
      console.log(error);
      toast.error(
        error.response?.data?.message || "Failed to apply for doctor"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card p-4 shadow-sm" style={{ maxWidth: "500px" }}>
      <h4 className="mb-3">Apply for Doctor</h4>

      <form onSubmit={handleSubmit}>
        {/* Specialist */}
        <div className="mb-3">
          <label className="form-label">Specialization</label>
          <input
            type="text"
            className="form-control"
            placeholder="e.g. Cardiologist"
            value={specialist}
            onChange={(e) => setSpecialist(e.target.value)}
          />
        </div>

        {/* Fees */}
        <div className="mb-3">
          <label className="form-label">Consultation Fees</label>
          <input
            type="number"
            className="form-control"
            placeholder="e.g. 500"
            value={fees}
            onChange={(e) => setFees(e.target.value)}
          />
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="btn btn-primary w-100"
          disabled={loading}
        >
          {loading ? "Submitting..." : "Apply"}
        </button>
      </form>

      <p className="text-muted mt-3 mb-0">
        Your application will be reviewed by admin.
      </p>
    </div>
  );
};

export default ApplyDoctor;
