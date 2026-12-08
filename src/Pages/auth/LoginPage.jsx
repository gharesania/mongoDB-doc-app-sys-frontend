import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import { Container, Row, Col, Card, Form, Button } from "react-bootstrap";
import Lottie from "lottie-react";
import loginAnimation from "../../assets/loginAnimation.json"; // download JSON from lottiefiles
import { loginUser } from "../../api/userAPI";
import "../styles/LoginPage.css";

const LoginPage = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await loginUser(formData);

      if (res.data.success) {
        toast.success(res.data.msg);
        localStorage.setItem("token6163", res.data.token);
        navigate("/dashboard");
      } else {
        toast.error(res.data.msg);
      }
    } catch (error) {
      toast.error(error.response?.data?.msg || "Login failed. Try again.");
    }
  };

  return (
    <Container fluid className="login-container">
      {/* <ToastContainer position="top-right" autoClose={3000} /> */}
      <Row className="justify-content-center align-items-center min-vh-100">
        <Col lg={8}>
          <Card className="login-card shadow-lg">
            {/* <h1 className="text-center">
              Doctor Appointment Management System
            </h1> */}

            <Row className="g-0">
              {/* Animation Section */}
              <Col md={6} className="animation-box">
                <Lottie animationData={loginAnimation} loop />
              </Col>

              {/* Form Section */}
              <Col md={6}>
                <Card.Body className="p-4">
                  <h3 className="text-center mb-4 fw-bold">Welcome Back</h3>

                  <Form onSubmit={handleSubmit}>
                    <Form.Group className="mb-3">
                      <Form.Label>Email</Form.Label>
                      <Form.Control
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Enter your email"
                        required
                      />
                    </Form.Group>

                    <Form.Group className="mb-4">
                      <Form.Label>Password</Form.Label>
                      <Form.Control
                        type="password"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        placeholder="Enter your password"
                        required
                      />
                    </Form.Group>

                    <Button type="submit" className="w-100 login-btn">
                      Login
                    </Button>

                    <p className="text-center mt-3">
                      Don’t have an account?{" "}
                      <Link to="/register" className="register-link">
                        Register
                      </Link>
                    </p>
                  </Form>
                </Card.Body>
              </Col>
            </Row>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default LoginPage;
