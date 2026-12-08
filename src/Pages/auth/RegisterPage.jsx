import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "react-toastify";
import { Container, Row, Col, Card, Form, Button } from "react-bootstrap";
import Lottie from "lottie-react";
import registerAnimation from "../../assets/loginAnimation.json"; // SAME animation
import { registerUser } from "../../api/userApi";
import "../styles/RegisterPage.css";

const RegisterPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    contactNumber: "",
    address: "",
    gender: "",
    userImage: null,
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData({
      ...formData,
      [name]: files ? files[0] : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();
    data.append("name", formData.name);
    data.append("email", formData.email);
    data.append("password", formData.password);
    data.append("contactNumber", formData.contactNumber);
    data.append("address", formData.address);
    data.append("gender", formData.gender);
    if (formData.userImage) {
      data.append("userImage", formData.userImage);
    }
    console.log("Register Data:", formData);
    // Object.keys(formData).forEach((key) => {
    //   if (formData[key]) {
    //     data.append(key, formData[key]);
    //   }
    // });

    try {
      const res = await registerUser(data); // multipart/form-data

      if (res.data.success) {
        toast.success(res.data.msg);
        navigate("/");
      } else {
        toast.error(res.data.msg);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.response?.data?.msg || "Registration failed");
    }
  };
  return (
    <Container fluid className="register-container">
      {/* <ToastContainer position="top-right" autoClose={3000} /> */}

      <Row className="justify-content-center align-items-center min-vh-100">
        <Col lg={9}>
          <Card className="register-card shadow-lg">
            {/* <h1 className="text-center">
              Doctor Appointment Management System
            </h1> */}
            <Row className="g-0">
              {/* Animation */}
              <Col md={5} className="animation-box">
                <Lottie animationData={registerAnimation} loop />
              </Col>

              {/* Form */}
              <Col md={7}>
                <Card.Body className="p-4">
                  <h3 className="text-center fw-bold mb-4">Create Account</h3>

                  <Form onSubmit={handleSubmit}>
                    <Row>
                      <Col md={6}>
                        <Form.Group className="mb-3">
                          <Form.Label>Name *</Form.Label>
                          <Form.Control
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Your name"
                            required
                          />
                        </Form.Group>
                      </Col>

                      <Col md={6}>
                        <Form.Group className="mb-3">
                          <Form.Label>Email *</Form.Label>
                          <Form.Control
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="Email address"
                            required
                          />
                        </Form.Group>
                      </Col>
                    </Row>

                    <Row>
                      <Col md={6}>
                        <Form.Group className="mb-3">
                          <Form.Label>Password *</Form.Label>
                          <Form.Control
                            type="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            placeholder="Create password"
                            required
                          />
                        </Form.Group>
                      </Col>

                      <Col md={6}>
                        <Form.Group className="mb-3">
                          <Form.Label>Contact Number</Form.Label>
                          <Form.Control
                            type="text"
                            name="contactNumber"
                            value={formData.contactNumber}
                            onChange={handleChange}
                            placeholder="Phone number"
                          />
                        </Form.Group>
                      </Col>
                    </Row>

                    <Row>
                      <Col md={6}>
                        <Form.Group className="mb-3">
                          <Form.Label>Gender</Form.Label>
                          <Form.Select name="gender" onChange={handleChange}>
                            <option value="">Select gender</option>
                            <option value="Male">Male</option>
                            <option value="Female">Female</option>
                            <option value="Other">Other</option>
                          </Form.Select>
                        </Form.Group>
                      </Col>
                      <Col md={6}>
                        <Form.Group className="mb-3">
                          <Form.Label>Profile Photo</Form.Label>
                          <Form.Control
                            type="file"
                            name="userImage"
                            accept="image/*"
                            onChange={handleChange}
                          />
                        </Form.Group>
                      </Col>
                    </Row>

                    <Form.Group className="mb-4">
                      <Form.Label>Address</Form.Label>
                      <Form.Control
                        as="textarea"
                        rows={2}
                        name="address"
                        value={formData.address}
                        onChange={handleChange}
                        placeholder="Your address"
                      />
                    </Form.Group>

                    <Button type="submit" className="w-100 register-btn">
                      Register
                    </Button>

                    <p className="text-center mt-3">
                      Already have an account?{" "}
                      <Link to="/" className="login-link">
                        Login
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

export default RegisterPage;
