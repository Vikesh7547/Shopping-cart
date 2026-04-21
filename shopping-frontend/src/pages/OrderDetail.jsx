import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Container, Card, Table, Badge, Button, Row, Col } from 'react-bootstrap';
import { toast } from 'react-toastify';
import { getOrderById, downloadInvoice } from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';
import { FaFileDownload, FaArrowLeft } from 'react-icons/fa';

const statusColors = {
  PENDING: 'warning', CONFIRMED: 'info', SHIPPED: 'primary', DELIVERED: 'success', CANCELLED: 'danger',
};

export default function OrderDetail() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    getOrderById(id)
      .then(res => setOrder(res.data))
      .catch(() => toast.error('Order not found'))
      .finally(() => setLoading(false));
  }, [id]);

  const handleDownloadInvoice = async () => {
    try {
      const { data } = await downloadInvoice(id);
      const url = window.URL.createObjectURL(new Blob([data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `invoice-${id}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch {
      toast.error('Failed to download invoice');
    }
  };

  if (loading) return <LoadingSpinner />;
  if (!order) return <Container className="py-5 text-center"><h4>Order not found</h4></Container>;

  return (
    <Container className="py-4" style={{ maxWidth: '800px' }}>
      <Button variant="outline-secondary" className="mb-3" onClick={() => navigate('/orders')}>
        <FaArrowLeft className="me-1" /> Back to Orders
      </Button>

      <Card className="mb-4">
        <Card.Header className="d-flex justify-content-between align-items-center">
          <h4 className="mb-0">Order #{order.id}</h4>
          <Badge bg={statusColors[order.status] || 'secondary'} className="fs-6">
            {order.status}
          </Badge>
        </Card.Header>
        <Card.Body>
          <Row className="mb-3">
            <Col md={6}>
              <p><strong>Date:</strong> {new Date(order.createdAt).toLocaleString()}</p>
              <p><strong>Shipping Address:</strong> {order.shippingAddress}</p>
            </Col>
          </Row>

          <Table bordered>
            <thead className="table-light">
              <tr>
                <th>Product</th>
                <th className="text-center">Qty</th>
                <th className="text-end">Price</th>
                <th className="text-end">Subtotal</th>
              </tr>
            </thead>
            <tbody>
              {order.items?.map(item => (
                <tr key={item.id}>
                  <td>{item.productName}</td>
                  <td className="text-center">{item.quantity}</td>
                  <td className="text-end">${item.price}</td>
                  <td className="text-end">${item.subtotal}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <td colSpan={3} className="text-end"><strong>Total:</strong></td>
                <td className="text-end"><strong className="text-primary fs-5">${order.totalAmount}</strong></td>
              </tr>
            </tfoot>
          </Table>

          <div className="text-end">
            <Button variant="outline-primary" onClick={handleDownloadInvoice}>
              <FaFileDownload className="me-2" />Download Invoice (PDF)
            </Button>
          </div>
        </Card.Body>
      </Card>
    </Container>
  );
}
