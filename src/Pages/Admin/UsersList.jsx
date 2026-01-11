import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { getAllUsers } from "../../api/userAPI";
import { Spinner, Card } from "react-bootstrap";
import "../styles/UsersList.css";

const UsersList = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchUsers = async () => {
    try {
      const res = await getAllUsers();
      if (res.data.success) {
        setUsers(res.data.users);
      } else {
        toast.error("Failed to load users");
      }
    } catch (error) {
      toast.error(error.response?.data?.msg || "Error fetching users");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  /* ======================
     UI STATES
  =======================*/
  if (loading) {
    return (
      <div className="users-loader">
        <Spinner animation="border" />
        <p>Loading users...</p>
      </div>
    );
  }

  if (users.length === 0) {
    return <h6 className="text-muted">No users found</h6>;
  }

  /* ======================
     TABLE UI
  =======================*/
  return (
    <Card className="users-card shadow-sm">
      <Card.Body>
        <h4 className="users-title">Users List</h4>

        <div className="table-responsive">
          <table className="table users-table">
            <thead>
              <tr>
                <th>#</th>
                <th>User Name</th>
                <th>Email</th>
                <th>Contact Number</th>
                <th>Gender</th>
              </tr>
            </thead>

            <tbody>
              {users.map((user, index) => (
                <tr key={user._id}>
                  <td>{index + 1}</td>
                  <td className="fw-semibold">{user.name}</td>
                  <td>{user.email}</td>
                  <td>{user.contactNumber}</td>
                  <td>{user.gender}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card.Body>
    </Card>
  );
};

export default UsersList;
