import React, { useEffect, useMemo, useState } from "react";
import { toast } from "react-toastify";
import { getAllUsers } from "../../../api/userAPI";
import { Spinner, Card, Form } from "react-bootstrap";
import "../styles/UsersList.css";

const UsersList = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [genderFilter, setGenderFilter] = useState("All");
  const [sortOrder, setSortOrder] = useState("asc");

  const fetchUsers = async () => {
    try {
      const res = await getAllUsers();

      if (res.data.success) {
        setUsers(res.data.users || []);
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

  const filteredUsers = useMemo(() => {
    let result = [...users];

    if (search.trim()) {
      const keyword = search.toLowerCase();

      result = result.filter((user) =>
        [user.name, user.email, user.contactNumber, user.gender].some((value) =>
          String(value || "")
            .toLowerCase()
            .includes(keyword),
        ),
      );
    }

    if (genderFilter !== "All") {
      result = result.filter(
        (user) =>
          (user.gender || "").toLowerCase() === genderFilter.toLowerCase(),
      );
    }

    result.sort((a, b) => {
      const comparison = (a.name || "").localeCompare(b.name || "");
      return sortOrder === "asc" ? comparison : -comparison;
    });

    return result;
  }, [users, search, genderFilter, sortOrder]);

  if (loading) {
    return (
      <div className="users-loader">
        <Spinner animation="border" />
        <p>Loading users...</p>
      </div>
    );
  }

  return (
    <Card className="users-card shadow-sm">
      <Card.Body>
        <div className="users-header">
          <h4 className="users-title">Users List</h4>
          <span className="users-count">
            {filteredUsers.length} of {users.length} users
          </span>
        </div>

        <div className="users-filters">
          <Form.Control
            type="text"
            placeholder="Search by name, email, contact or gender..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <Form.Select
            value={genderFilter}
            onChange={(e) => setGenderFilter(e.target.value)}
          >
            <option value="All">All Genders</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </Form.Select>

          <Form.Select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
          >
            <option value="asc">Name: A to Z</option>
            <option value="desc">Name: Z to A</option>
          </Form.Select>
        </div>

        {filteredUsers.length === 0 ? (
          <p className="text-muted text-center mt-4">No matching users found</p>
        ) : (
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
                {filteredUsers.map((user, index) => (
                  <tr key={user._id}>
                    <td>{index + 1}</td>
                    <td className="fw-semibold">{user.name || "-"}</td>
                    <td>{user.email || "-"}</td>
                    <td>{user.contactNumber || "-"}</td>
                    <td>{user.gender || "-"}</td>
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

export default UsersList;
