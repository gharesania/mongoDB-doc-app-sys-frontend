import { Card, Col } from "react-bootstrap";
import "./StatCard.css";

const StatCard = ({ title, value, icon }) => {
  return (
    <Col md={4} sm={6} className="mb-4">
      <Card className="stat-card shadow-sm">
        <Card.Body className="text-center">
          {icon && <div className="stat-icon mb-2">{icon}</div>}
          <h6 className="stat-title">{title}</h6>
          <h2 className="stat-value">{value}</h2>
        </Card.Body>
      </Card>
    </Col>
  );
};

export default StatCard;
