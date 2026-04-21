import { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Table, Nav } from 'react-bootstrap';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { toast } from 'react-toastify';
import { getDashboardStats } from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';
import { FaBoxOpen, FaShoppingBag, FaUsers, FaDollarSign, FaChartBar, FaList, FaTags, FaUserShield } from 'react-icons/fa';

export default function AdminDashboard() {
  const location = useLocation();
  const isRoot = location.pathname === '/admin';

  return (
    <Container fluid className="py-3">
      <Row>
        <Col md={2} className="admin-sidebar rounded p-0">
          <Nav className="flex-column pt-3">
            <Nav.Link as={Link} to="/admin" className={isRoot ? 'active' : ''}>
              <FaChartBar className="me-2" />Dashboard
            </Nav.Link>
            <Nav.Link as={Link} to="/admin/products" className={location.pathname.includes('products') ? 'active' : ''}>
              <FaBoxOpen className="me-2" />Products
            </Nav.Link>
            <Nav.Link as={Link} to="/admin/categories" className={location.pathname.includes('categories') ? 'active' : ''}>
              <FaTags className="me-2" />Categories
            </Nav.Link>
            <Nav.Link as={Link} to="/admin/orders" className={location.pathname.includes('orders') ? 'active' : ''}>
              <FaShoppingBag className="me-2" />Orders
            </Nav.Link>
            <Nav.Link as={Link} to="/admin/users" className={location.pathname.includes('users') ? 'active' : ''}>
              <FaUserShield className="me-2" />Users
            </Nav.Link>
          </Nav>
        </Col>
        <Col md={10} className="ps-4">
          {isRoot ? <DashboardHome /> : <Outlet />}
        </Col>
      </Row>
    </Container>
  );
}

function DashboardHome() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getDashboardStats()
      .then(res => setStats(res.data))
      .catch(() => toast.error('Failed to load dashboard'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner />;
  if (!stats) return null;

  const cards = [
    { title: 'Total Orders', value: stats.totalOrders, icon: <FaShoppingBag />, color: '#3498db' },
    { title: 'Today Orders', value: stats.todayOrders, icon: <FaList />, color: '#2ecc71' },
    { title: 'Total Revenue', value: `$${stats.totalRevenue}`, icon: <FaDollarSign />, color: '#e74c3c' },
    { title: 'Month Revenue', value: `$${stats.monthRevenue}`, icon: <FaDollarSign />, color: '#f39c12' },
    { title: 'Total Products', value: stats.totalProducts, icon: <FaBoxOpen />, color: '#9b59b6' },
    { title: 'Total Users', value: stats.totalUsers, icon: <FaUsers />, color: '#1abc9c' },
  ];

  return (
    <>
      <h3 className="mb-4">Admin Dashboard</h3>
      <Row xs={1} sm={2} lg={3} className="g-3 mb-4">
        {cards.map((card, i) => (
          <Col key={i}>
            <Card className="stat-card">
              <Card.Body className="d-flex align-items-center">
                <div style={{ fontSize: 36, color: card.color, marginRight: 20 }}>{card.icon}</div>
                <div>
                  <div className="text-muted small">{card.title}</div>
                  <div className="fs-4 fw-bold">{card.value}</div>
                </div>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      {stats.topProducts?.length > 0 && (
        <Card>
          <Card.Header><strong>Top Selling Products</strong></Card.Header>
          <Card.Body>
            <Table striped hover size="sm">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Product</th>
                  <th>Total Sold</th>
                  <th>Revenue</th>
                </tr>
              </thead>
              <tbody>
                {stats.topProducts.map((p, i) => (
                  <tr key={i}>
                    <td>{i + 1}</td>
                    <td>{p.productName}</td>
                    <td>{p.totalQuantity}</td>
                    <td>${p.totalRevenue}</td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </Card.Body>
        </Card>
      )}
    </>
  );
}
