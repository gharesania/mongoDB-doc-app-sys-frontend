import {
  FaSignOutAlt,
  FaUsers,
  FaPlus,
  FaUserMd,
  FaCalendarAlt,
  FaRegUser,
  FaChartBar,
  FaBell,
} from "react-icons/fa";
import MenuBtn from "./MenuBtn";
import "./SideBar.css";

const SIDEBAR_CONFIG = {
  admin: [
    { key: "dashboard", label: "Dashboard", icon: <FaChartBar /> },
    { key: "appointments", label: "All Appointments", icon: <FaCalendarAlt /> },
    { key: "doctor-approval", label: "Doctor Applications", icon: <FaUserMd /> },
    { key: "doctors", label: "All Doctors", icon: <FaUserMd /> },
    { key: "users", label: "All Users", icon: <FaUsers /> },
    // { key: "notifications", label: "Notifications", icon: <FaBell /> },
    { key: "profile", label: "Profile", icon: <FaRegUser /> },
  ],
  doctor: [
    { key: "dashboard", label: "Dashboard", icon: <FaChartBar /> },
    { key: "appointments", label: "My Appointments", icon: <FaCalendarAlt /> },
    // { key: "notifications", label: "Notifications", icon: <FaBell /> },
    { key: "profile", label: "Profile", icon: <FaRegUser /> },
  ],
  user: [
    { key: "dashboard", label: "Dashboard", icon: <FaChartBar /> },
    { key: "create-appointment", label: "Book Appointment", icon: <FaPlus /> },
    { key: "appointments", label: "My Appointments", icon: <FaCalendarAlt /> },
    { key: "apply-doctor", label: "Apply for Doctor", icon: <FaUserMd /> },
    // { key: "notifications", label: "Notifications", icon: <FaBell /> },
    { key: "profile", label: "Profile", icon: <FaRegUser /> },
  ],
};

const Sidebar = ({ user, activePage, setActivePage, onLogout }) => {
  const role = user?.role?.toLowerCase();

  return (
    <aside className="sidebar">
      {/* User Info */}
      <div className="sidebar-header">
        <div className="avatar">
          {user?.name?.charAt(0)}
        </div>
        <h6 className="username">{user?.name}</h6>
        <span className="role">{role}</span>
      </div>

      {/* Navigation */}
      <ul className="nav flex-column sidebar-nav">
        {SIDEBAR_CONFIG[role]?.map((item) => (
          <MenuBtn
            key={item.key}
            label={item.label}
            icon={item.icon}
            active={activePage === item.key}
            onClick={() => setActivePage(item.key)}
          />
        ))}
      </ul>

      {/* Logout */}
      <div className="sidebar-footer">
        <MenuBtn
          label="Logout"
          icon={<FaSignOutAlt />}
          onClick={onLogout}
          danger
        />
      </div>
    </aside>
  );
};

export default Sidebar;
