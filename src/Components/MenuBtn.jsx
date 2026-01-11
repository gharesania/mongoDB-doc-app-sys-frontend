import './MenuBtn.css';

const MenuBtn = ({ label, icon, onClick, active, danger }) => {
  return (
    <li className="nav-item mb-2">
      <button
        onClick={onClick}
        className={`menu-btn w-100 ${active ? "active" : ""} ${
          danger ? "danger" : ""
        }`}
      >
        {icon && <span className="menu-icon">{icon}</span>}
        <span>{label}</span>
      </button>
    </li>
  );
};

export default MenuBtn;
