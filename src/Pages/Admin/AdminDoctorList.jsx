import { useEffect, useState } from "react";
import { Card, Spinner } from "react-bootstrap";
import { toast } from "react-toastify";
import { getAllDoctors } from "../../api/userAPI";
import "../styles/DoctorsList.css";

const AdminDoctorsList = () => {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchDoctors = async () => {
    try {
      const res = await getAllDoctors();
      console.log(res);
      console.log(res.data.doctors);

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

  //   <AdminDoctorApproval/>

  if (doctors.length === 0) {
    return <h6 className="text-muted">No doctors found</h6>;
  }

  /* ======================
     TABLE UI
  =======================*/
  return (
    <Card className="doctors-card shadow-sm">
      <Card.Body>
        <h4 className="doctors-title">All Doctors</h4>

        <div className="table-responsive">
          {/* <pre>{JSON.stringify(doctors, null, 2)}</pre> */}

          <table className="table doctors-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Email</th>
                <th>Contact</th>
                <th>Specialist</th>
              </tr>
            </thead>

            <tbody>
              {doctors.map((doctor, index) => (
                <tr key={doctor._id}>
                  <td>{index + 1}</td>
                  <td>{doctor.name}</td>
                  <td>{doctor.email}</td>
                  <td>{doctor.contactNumber || "N/A"}</td>
                  <td>{doctor.specialist}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card.Body>
    </Card>
  );
};

export default AdminDoctorsList;
