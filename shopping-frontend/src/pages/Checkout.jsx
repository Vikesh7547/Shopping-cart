import { useState, useEffect } from 'react';
import { Container, Card, Form, Button, Table, Alert } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { getCart } from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';

export default function Checkout() {
  const [items, setItems] = useState([]);
  const [address, setAddress] = useState('');
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    getCart()
      .then(res => {
        setItems(res.data);
        if (res.data.length === 0) navigate('/cart');
      })
      .catch(() => toast.error('Failed to load cart'))
      .finally(() => setLoading(false));
  }, []);

  const total = items.reduce((sum, item) => sum + parseFloat(item.subtotal), 0);

  const handleProceedToPayment = (e) => {
    e.preventDefault();
    navigate('/payment', { state: { shippingAddress: address, items, total } });
  };

  if (loading) return <LoadingSpinner />;

  return (
    <Container className="py-4" style={{ maxWidth: '800px' }}>
      <h2 className="mb-4">Checkout</h2>

      <Card className="mb-4">
        <Card.Header><strong>Order Summary</strong></Card.Header>
        <Card.Body>
          <Table borderless size="sm">
            <tbody>
              {items.map(item => (
                <tr key={item.id}>
                  <td>{item.productName} x {item.quantity}</td>
                  <td className="text-end">${item.subtotal}</td>
                </tr>
              ))}
              <tr className="border-top">
                <td><strong>Total</strong></td>
                <td className="text-end"><strong className="text-primary">${total.toFixed(2)}</strong></td>
              </tr>
            </tbody>
          </Table>
        </Card.Body>
      </Card>

      <Card>
        <Card.Header><strong>Shipping Information</strong></Card.Header>
        <Card.Body>
          <Form onSubmit={handleProceedToPayment}>
            <Form.Group className="mb-3">
              <Form.Label>Shipping Address</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                required
                placeholder="Enter your full shipping address"
              />
            </Form.Group>
            <Button type="submit" variant="success" size="lg" className="w-100">
              Proceed to Payment
            </Button>
          </Form>
        </Card.Body>
      </Card>
    </Container>
  );
}
