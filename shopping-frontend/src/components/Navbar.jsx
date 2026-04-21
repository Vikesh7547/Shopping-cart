import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Navbar as BsNavbar, Nav, Container, Badge, Button } from 'react-bootstrap';
import { FaShoppingCart, FaUser, FaCog, FaStore } from 'react-icons/fa';

export default function Navbar() {
  const { user, logout, isAdmin } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const admin = isAdmin();

  return (
    <BsNavbar bg="dark" variant="dark" expand="lg" sticky="top">
      <Container>
        <BsNavbar.Brand as={Link} to={user ? (admin ? '/admin' : '/shop') : '/'}>
          <strong>ShopEasy</strong>
        </BsNavbar.Brand>
        <BsNavbar.Toggle />
        <BsNavbar.Collapse>
          <Nav className="me-auto">
            {user && !admin && (
              <Nav.Link as={Link} to="/shop">
                <FaStore className="me-1" />Shop
              </Nav.Link>
            )}
            {user && !admin && <Nav.Link as={Link} to="/orders">My Orders</Nav.Link>}
            {admin && (
              <Nav.Link as={Link} to="/admin">
                <FaCog className="me-1" />Admin Panel
              </Nav.Link>
            )}
          </Nav>
          <Nav>
            {user ? (
              <>
                {!admin && (
                  <Nav.Link as={Link} to="/cart">
                    <FaShoppingCart className="me-1" />Cart
                  </Nav.Link>
                )}
                <Nav.Link disabled>
                  <FaUser className="me-1" />{user.username}
                  {' '}
                  <Badge bg={admin ? 'danger' : 'primary'}>
                    {admin ? 'Admin' : 'User'}
                  </Badge>
                </Nav.Link>
                <Button variant="outline-light" size="sm" onClick={handleLogout}>
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Nav.Link as={Link} to="/login">Login</Nav.Link>
                <Nav.Link as={Link} to="/register">Register</Nav.Link>
              </>
            )}
          </Nav>
        </BsNavbar.Collapse>
      </Container>
    </BsNavbar>
  );
}
