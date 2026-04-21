import { useState } from 'react';
import { Container, Card, Form, Button, Table, Spinner, Row, Col } from 'react-bootstrap';
import { useNavigate, useLocation } from 'react-router-dom';
import { toast } from 'react-toastify';
import { placeOrder } from '../services/api';
import { FaCreditCard } from 'react-icons/fa';

export default function Payment() {
  const navigate = useNavigate();
  const { state } = useLocation();

  const [cardForm, setCardForm] = useState({
    name: '', number: '', expiry: '', cvv: ''
  });
  const [errors, setErrors] = useState({});
  const [processing, setProcessing] = useState(false);

  if (!state?.shippingAddress || !state?.items) {
    navigate('/cart', { replace: true });
    return null;
  }

  const { shippingAddress, items, total } = state;

  const formatCardNumber = (value) => {
    const digits = value.replace(/\D/g, '').slice(0, 16);
    return digits.replace(/(.{4})/g, '$1 ').trim();
  };

  const formatExpiry = (value) => {
    const digits = value.replace(/\D/g, '').slice(0, 4);
    if (digits.length > 2) return digits.slice(0, 2) + '/' + digits.slice(2);
    return digits;
  };

  const validate = () => {
    const errs = {};
    if (!cardForm.name.trim()) errs.name = 'Cardholder name is required';
    const digits = cardForm.number.replace(/\s/g, '');
    if (digits.length !== 16) errs.number = 'Card number must be 16 digits';
    if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(cardForm.expiry)) errs.expiry = 'Use MM/YY format';
    if (!/^\d{3}$/.test(cardForm.cvv)) errs.cvv = 'CVV must be 3 digits';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handlePay = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setProcessing(true);
    // Simulate 2-second payment processing
    await new Promise(resolve => setTimeout(resolve, 2000));

    try {
      const { data } = await placeOrder({ shippingAddress });
      toast.success('Payment successful! Order placed.');
      navigate(`/orders/${data.id}`, { replace: true });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to place order');
      setProcessing(false);
    }
  };

  return (
    <Container className="py-4" style={{ maxWidth: '800px' }}>
      <h2 className="mb-4"><FaCreditCard className="me-2" />Payment</h2>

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
          <p className="text-muted mb-0"><strong>Ship to:</strong> {shippingAddress}</p>
        </Card.Body>
      </Card>

      <Card>
        <Card.Header><strong>Card Details</strong></Card.Header>
        <Card.Body>
          <Form onSubmit={handlePay}>
            <Form.Group className="mb-3">
              <Form.Label>Cardholder Name</Form.Label>
              <Form.Control
                type="text"
                placeholder="John Doe"
                value={cardForm.name}
                onChange={(e) => setCardForm({ ...cardForm, name: e.target.value })}
                isInvalid={!!errors.name}
                disabled={processing}
              />
              <Form.Control.Feedback type="invalid">{errors.name}</Form.Control.Feedback>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Card Number</Form.Label>
              <Form.Control
                type="text"
                placeholder="1234 5678 9012 3456"
                value={cardForm.number}
                onChange={(e) => setCardForm({ ...cardForm, number: formatCardNumber(e.target.value) })}
                isInvalid={!!errors.number}
                disabled={processing}
                maxLength={19}
              />
              <Form.Control.Feedback type="invalid">{errors.number}</Form.Control.Feedback>
            </Form.Group>

            <Row className="g-3 mb-3">
              <Col md={6}>
                <Form.Group>
                  <Form.Label>Expiry Date</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="MM/YY"
                    value={cardForm.expiry}
                    onChange={(e) => setCardForm({ ...cardForm, expiry: formatExpiry(e.target.value) })}
                    isInvalid={!!errors.expiry}
                    disabled={processing}
                    maxLength={5}
                  />
                  <Form.Control.Feedback type="invalid">{errors.expiry}</Form.Control.Feedback>
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group>
                  <Form.Label>CVV</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="123"
                    value={cardForm.cvv}
                    onChange={(e) => setCardForm({ ...cardForm, cvv: e.target.value.replace(/\D/g, '').slice(0, 3) })}
                    isInvalid={!!errors.cvv}
                    disabled={processing}
                    maxLength={3}
                  />
                  <Form.Control.Feedback type="invalid">{errors.cvv}</Form.Control.Feedback>
                </Form.Group>
              </Col>
            </Row>

            <Button type="submit" variant="success" size="lg" className="w-100" disabled={processing}>
              {processing ? (
                <><Spinner animation="border" size="sm" className="me-2" />Processing Payment...</>
              ) : (
                `Pay Now - $${total.toFixed(2)}`
              )}
            </Button>
          </Form>
        </Card.Body>
      </Card>
    </Container>
  );
}
