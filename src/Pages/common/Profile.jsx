import { useState, useEffect } from "react";
import { Card, Spinner, Button, Form } from "react-bootstrap";
import { toast } from "react-toastify";
import { updateProfile} from "../../../api/userAPI";
import "../styles/Profile.css";

const Profile = ({ user, onProfileUpdate }) => {
  const [editMode, setEditMode] = useState(false);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: user?.name || "",
    address: user?.address || "",
    contactNumber: user?.contactNumber || "",
    gender: user?.gender || "",
  });

  const [imageFile, setImageFile] = useState(null);

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || "",
        address: user.address || "",
        contactNumber: user.contactNumber || "",
        gender: user.gender || "",
      });
    }
  }, [user]);

  if (!user) {
    return (
      <div className="profile-loader">
        <Spinner animation="border" />
        <p>Loading profile...</p>
      </div>
    );
  }

  /* ======================
     HANDLERS
  =======================*/
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    setImageFile(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const payload = new FormData();

      Object.entries(formData).forEach(([key, value]) => {
        payload.append(key, value);
      });

      if (imageFile) {
        payload.append("userImage", imageFile);
      }

      const res = await updateProfile(payload);

      if (res.data.success) {
        toast.success(res.data.msg);

        // Fetch updated user information
        await onProfileUpdate();

        setImageFile(null);
        setEditMode(false);
      }
    } catch (error) {
      toast.error(error.response?.data?.msg || "Profile update failed");
    } finally {
      setLoading(false);
    }
  };

  /* ======================
     VIEW MODE
  =======================*/
  if (!editMode) {
    return (
      <div className="profile-container">
        <Card className="profile-card shadow-sm">
          <div className="profile-header">
            <div className="profile-avatar">
              {user.imagePath ? (
                <img
                  src={`http://localhost:7008${user.imagePath}`}
                  alt="Profile"
                />
              ) : (
                <span>{user.name?.charAt(0)}</span>
              )}
            </div>

            <h4 className="profile-name">{user.name}</h4>
            <span className="profile-role">{user.role}</span>
          </div>

          <Card.Body>
            <ProfileItem label="Email" value={user.email} />
            <ProfileItem label="Contact" value={user.contactNumber || "N/A"} />
            <ProfileItem label="Address" value={user.address || "N/A"} />
            <ProfileItem label="Gender" value={user.gender || "N/A"} />
            <ProfileItem label="Role" value={user.role} />

            <div className="text-end mt-3">
              <Button onClick={() => setEditMode(true)}>Edit Profile</Button>
            </div>
          </Card.Body>
        </Card>
      </div>
    );
  }

  /* ======================
     EDIT MODE
  =======================*/
  return (
    <div className="profile-container">
      <Card className="profile-card shadow-sm">
        <Card.Body>
          <h4 className="mb-3">Edit Profile</h4>

          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Name</Form.Label>
              <Form.Control
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Contact Number</Form.Label>
              <Form.Control
                name="contactNumber"
                value={formData.contactNumber}
                onChange={handleChange}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Address</Form.Label>
              <Form.Control
                name="address"
                value={formData.address}
                onChange={handleChange}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Gender</Form.Label>
              <Form.Select
                name="gender"
                value={formData.gender}
                onChange={handleChange}
              >
                <option value="">Select</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </Form.Select>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Profile Image</Form.Label>
              <Form.Control type="file" onChange={handleImageChange} />
            </Form.Group>

            <div className="d-flex gap-2">
              <Button type="submit" disabled={loading}>
                {loading ? "Updating..." : "Save"}
              </Button>
              <Button variant="secondary" onClick={() => setEditMode(false)}>
                Cancel
              </Button>
            </div>
          </Form>
        </Card.Body>
      </Card>
    </div>
  );
};

/* ======================
   REUSABLE ROW
======================*/
const ProfileItem = ({ label, value }) => (
  <div className="profile-item">
    <span className="profile-label">{label}</span>
    <span className="profile-value">{value}</span>
  </div>
);

export default Profile;
