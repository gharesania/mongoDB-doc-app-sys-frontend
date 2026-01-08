import { Card, Spinner } from "react-bootstrap";
import "../styles/Profile.css";

const Profile = ({ user }) => {
  console.log(user);
  if (!user) {
    return (
      <div className="profile-loader">
        <Spinner animation="border" />
        <p>Loading profile...</p>
      </div>
    );
  }

  return (
    <div className="profile-container">
      <Card className="profile-card shadow-sm">
        {/* Header */}
        <div className="profile-header">
          <div className="profile-avatar">
            {user?.imagePath ? (
              <img src={user.imagePath} alt="Profile" />
            ) : (
              <span>{user?.name?.charAt(0)}</span>
            )}
          </div>

          <h4 className="profile-name">{user.name}</h4>
          <span className="profile-role">{user.role}</span>
        </div>

        {/* Body */}
        <Card.Body>
          <ProfileItem label="Email" value={user.email} />
          <ProfileItem label="Address" value={user.address || "N/A"} />
          <ProfileItem label="Role" value={user.role} />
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
