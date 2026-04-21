import { useState, useEffect } from 'react';
import { Container, Table, Button, Form, Card } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { getCart, updateCartItem, removeCartItem } from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';
import { FaTrash, FaShoppingBag } from 'react-icons/fa';

export default function Cart() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchCart();
  }, []);

  const fetchCart = async () => {
    try {
      const { data } = await getCart();
      setItems(data);
    } catch {
      toast.error('Failed to load cart');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateQty = async (id, qty) => {
    try {
      await updateCartItem(id, qty);
      fetchCart();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update');
    }
  };

  const handleRemove = async (id) => {
    try {
      await removeCartItem(id);
      toast.success('Item removed');
      fetchCart();
    } catch {
      toast.error('Failed to remove item');
    }
  };

  const total = items.reduce((sum, item) => sum + parseFloat(item.subtotal), 0);

  if (loading) return <LoadingSpinner />;

  return (
    <Container className="py-4">
      <h2 className="mb-4">Shopping Cart</h2>

      {items.length === 0 ? (
        <Card className="text-center py-5">
          <Card.Body>
            <FaShoppingBag size={48} className="text-muted mb-3" />
            <h4 className="text-muted">Your cart is empty</h4>
            <Button variant="primary" className="mt-3" onClick={() => navigate('/shop')}>
              Continue Shopping
            </Button>
          </Card.Body>
        </Card>
      ) : (
        <>
          <Table responsive hover>
            <thead className="table-dark">
              <tr>
                <th>Product</th>
                <th>Price</th>
                <th style={{ width: '120px' }}>Quantity</th>
                <th>Subtotal</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {items.map(item => (
                <tr key={item.id} className="cart-item-row align-middle">
                  <td>
                    <div className="d-flex align-items-center">
                      <img
                        src={item.productImageUrl || 'https://via.placeholder.com/60'}
                        alt={item.productName}
                        style={{ width: 60, height: 60, objectFit: 'cover', marginRight: 15, borderRadius: 4 }}
                      />
                      {item.productName}
                    </div>
                  </td>
                  <td>${item.productPrice}</td>
                  <td>
                    <Form.Select
                      size="sm"
                      value={item.quantity}
                      onChange={(e) => handleUpdateQty(item.id, parseInt(e.target.value))}
                    >
                      {[...Array(10)].map((_, i) => (
                        <option key={i + 1} value={i + 1}>{i + 1}</option>
                      ))}
                    </Form.Select>
                  </td>
                  <td className="fw-bold">${item.subtotal}</td>
                  <td>
                    <Button variant="outline-danger" size="sm" onClick={() => handleRemove(item.id)}>
                      <FaTrash />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>

          <div className="d-flex justify-content-between align-items-center mt-3">
            <h4>Total: <span className="text-primary">${total.toFixed(2)}</span></h4>
            <Button variant="success" size="lg" onClick={() => navigate('/checkout')}>
              Proceed to Checkout
            </Button>
          </div>
        </>
      )}
    </Container>
  );
}
