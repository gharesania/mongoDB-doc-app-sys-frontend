import Sidebar from "./SideBar";
import { Container, Row, Col } from "react-bootstrap";
import "./DashboardLayout.css";

const DashboardLayout = ({
  user,
  activePage,
  setActivePage,
  onLogout,
  children,
}) => {
  return (
    <Container fluid className="dashboard-layout">
      <Row className="min-vh-100">
        {/* Sidebar */}
        <Col md={3} lg={2} className="p-0 sidebar-wrapper">
          <Sidebar
            user={user}
            activePage={activePage}
            setActivePage={setActivePage}
            onLogout={onLogout}
          />
        </Col>

        {/* Main Content */}
        <Col md={9} lg={10} className="content-wrapper">
          {children}
        </Col>
      </Row>
    </Container>
  );
};

export default DashboardLayout;
