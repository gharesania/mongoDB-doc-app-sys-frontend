import { Link } from "react-router-dom";
import "../styles/NotFound.css";

const NotFound = () => {
  return (
    <div className="notfound-container">
      <div className="notfound-card shadow">
        <h1 className="notfound-code">404</h1>
        <h3 className="notfound-title">Page Not Found</h3>
        <p className="notfound-text">
          The page you’re looking for doesn’t exist or was moved.
        </p>

        <Link to="/dashboard" className="notfound-btn">
          Go to Home
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
