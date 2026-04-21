import { useState, useEffect } from 'react';
import { Table, Badge, Form, Pagination } from 'react-bootstrap';
import { toast } from 'react-toastify';
import { adminGetOrders, adminUpdateOrderStatus } from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';

const statusColors = {
  PENDING: 'warning', CONFIRMED: 'info', SHIPPED: 'primary', DELIVERED: 'success', CANCELLED: 'danger',
};
const statuses = ['PENDING', 'CONFIRMED', 'SHIPPED', 'DELIVERED', 'CANCELLED'];

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);

  useEffect(() => { fetchOrders(); }, [page]);

  const fetchOrders = async () => {
    try {
      const { data } = await adminGetOrders({ page, size: 20 });
      setOrders(data.content);
      setTotalPages(data.totalPages);
    } catch {
      toast.error('Failed to load orders');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (orderId, status) => {
    try {
      await adminUpdateOrderStatus(orderId, { status });
      toast.success(`Order #${orderId} updated to ${status}`);
      fetchOrders();
    } catch {
      toast.error('Failed to update status');
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <>
      <h3 className="mb-4">Manage Orders</h3>

      <Table responsive striped hover>
        <thead className="table-dark">
          <tr>
            <th>Order #</th>
            <th>Customer</th>
            <th>Email</th>
            <th>Total</th>
            <th>Date</th>
            <th>Status</th>
            <th>Update Status</th>
          </tr>
        </thead>
        <tbody>
          {orders.map(order => (
            <tr key={order.id}>
              <td>#{order.id}</td>
              <td>{order.username}</td>
              <td>{order.userEmail}</td>
              <td className="fw-bold">${order.totalAmount}</td>
              <td>{new Date(order.createdAt).toLocaleDateString()}</td>
              <td>
                <Badge bg={statusColors[order.status] || 'secondary'}>{order.status}</Badge>
              </td>
              <td>
                <Form.Select
                  size="sm"
                  value={order.status}
                  onChange={(e) => handleStatusChange(order.id, e.target.value)}
                  style={{ width: '140px' }}
                >
                  {statuses.map(s => <option key={s} value={s}>{s}</option>)}
                </Form.Select>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      {totalPages > 1 && (
        <div className="d-flex justify-content-center">
          <Pagination>
            <Pagination.Prev disabled={page === 0} onClick={() => setPage(p => p - 1)} />
            {[...Array(totalPages)].map((_, i) => (
              <Pagination.Item key={i} active={i === page} onClick={() => setPage(i)}>{i + 1}</Pagination.Item>
            ))}
            <Pagination.Next disabled={page === totalPages - 1} onClick={() => setPage(p => p + 1)} />
          </Pagination>
        </div>
      )}
    </>
  );
}
