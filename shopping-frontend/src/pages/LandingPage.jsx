import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Container, Button, Row, Col, Card } from 'react-bootstrap';
import { FaBoxOpen, FaShippingFast, FaHeadset } from 'react-icons/fa';
import { useEffect } from 'react';

export default function LandingPage() {
  const { user, isAdmin } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (user) navigate(isAdmin() ? '/admin' : '/shop', { replace: true });
  }, [user, navigate]);

  if (user) return null;

  return (
    <>
      <div className="landing-hero text-center">
        <Container>
          <h1 className="display-3 fw-bold mb-3">Welcome to ShopEasy</h1>
          <p className="lead mb-4" style={{ maxWidth: 600, margin: '0 auto' }}>
            Discover amazing products at unbeatable prices. Sign in to start shopping today.
          </p>
          <div className="d-flex justify-content-center gap-3">
            <Button variant="light" size="lg" className="fw-semibold px-4" onClick={() => navigate('/login')}>
              Login
            </Button>
            <Button variant="outline-light" size="lg" className="fw-semibold px-4" onClick={() => navigate('/register')}>
              Register
            </Button>
          </div>
        </Container>
      </div>

      <Container className="py-5">
        <Row className="g-4">
          <Col md={4}>
            <Card className="text-center h-100 border-0 shadow-sm">
              <Card.Body className="py-4">
                <FaBoxOpen className="feature-icon text-primary mb-3" />
                <h5>Wide Selection</h5>
                <p className="text-muted mb-0">Browse thousands of products across multiple categories.</p>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4}>
            <Card className="text-center h-100 border-0 shadow-sm">
              <Card.Body className="py-4">
                <FaShippingFast className="feature-icon text-success mb-3" />
                <h5>Fast Shipping</h5>
                <p className="text-muted mb-0">Get your orders delivered quickly and reliably.</p>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4}>
            <Card className="text-center h-100 border-0 shadow-sm">
              <Card.Body className="py-4">
                <FaHeadset className="feature-icon text-info mb-3" />
                <h5>24/7 Support</h5>
                <p className="text-muted mb-0">Our team is always here to help you with any questions.</p>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </>
  );
}
