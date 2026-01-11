import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { Spinner, Card } from "react-bootstrap";
import "../styles/DoctorsList.css";
import { getAllDoctors } from "../../api/userAPI";

const DoctorsList = () => {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchDoctors = async () => {
    try {
      const res = await getAllDoctors();
      if (res.data.success) {
        setDoctors(res.data.doctors);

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

  

  /* ======================
     UI STATES
  =======================*/
  if (loading) {
    return (
      <div className="doctors-loader">
        <Spinner animation="border" />
        <p>Loading doctors...</p>
      </div>
    );
  }

  if (doctors.length === 0) {
    return <h6 className="text-muted">No doctors found</h6>;
  }

  /* ======================
     TABLE UI
  =======================*/
  return (
    <Card className="doctors-card shadow-sm">
      <Card.Body>
        <h4 className="doctors-title">Doctors List</h4>

        <div className="table-responsive">
          <table className="table doctors-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Doctor Name</th>
                {/* <th>Doctor ID</th> */}
              </tr>
            </thead>

            <tbody>
              {doctors.map((doctor, index) => (
                <tr key={doctor._id}>
                  <td>{index + 1}</td>
                  <td className="fw-semibold">{doctor.name}</td>
                  {/* <td className="text-muted">{doctor.id}</td> */}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card.Body>
    </Card>
  );
};

export default DoctorsList;
