import { useState, useEffect } from 'react';
import { Container, Table, Badge, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { getOrders } from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';

const statusColors = {
  PENDING: 'warning',
  CONFIRMED: 'info',
  SHIPPED: 'primary',
  DELIVERED: 'success',
  CANCELLED: 'danger',
};

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    getOrders()
      .then(res => setOrders(res.data))
      .catch(() => toast.error('Failed to load orders'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner />;

  return (
    <Container className="py-4">
      <h2 className="mb-4">My Orders</h2>

      {orders.length === 0 ? (
        <div className="text-center py-5">
          <h4 className="text-muted">No orders yet</h4>
          <Button variant="primary" onClick={() => navigate('/shop')}>Start Shopping</Button>
        </div>
      ) : (
        <Table responsive hover>
          <thead className="table-dark">
            <tr>
              <th>Order #</th>
              <th>Date</th>
              <th>Items</th>
              <th>Total</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {orders.map(order => (
              <tr key={order.id}>
                <td>#{order.id}</td>
                <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                <td>{order.items?.length || 0} items</td>
                <td className="fw-bold">${order.totalAmount}</td>
                <td>
                  <Badge bg={statusColors[order.status] || 'secondary'}>
                    {order.status}
                  </Badge>
                </td>
                <td>
                  <Button size="sm" variant="outline-primary" onClick={() => navigate(`/orders/${order.id}`)}>
                    View Details
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}
    </Container>
  );
}
