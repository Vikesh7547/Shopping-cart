import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Container, Row, Col, Card, Button, Form, Badge } from 'react-bootstrap';
import { toast } from 'react-toastify';
import { getProductById, addToCart } from '../services/api';
import { useAuth } from '../context/AuthContext';
import LoadingSpinner from '../components/LoadingSpinner';
import { FaShoppingCart, FaArrowLeft } from 'react-icons/fa';

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    getProductById(id)
      .then(res => setProduct(res.data))
      .catch(() => toast.error('Product not found'))
      .finally(() => setLoading(false));
  }, [id]);

  const handleAddToCart = async () => {
    if (!user) { navigate('/login'); return; }
    try {
      await addToCart({ productId: product.id, quantity });
      toast.success('Added to cart!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to add to cart');
    }
  };

  if (loading) return <LoadingSpinner />;
  if (!product) return <Container className="py-5 text-center"><h4>Product not found</h4></Container>;

  return (
    <Container className="py-4">
      <Button variant="outline-secondary" className="mb-3" onClick={() => navigate(-1)}>
        <FaArrowLeft className="me-1" /> Back
      </Button>
      <Row>
        <Col md={6}>
          <Card>
            <Card.Img
              src={product.imageUrl || 'https://via.placeholder.com/600x400?text=No+Image'}
              alt={product.name}
            />
          </Card>
        </Col>
        <Col md={6}>
          <h2>{product.name}</h2>
          <Badge bg="secondary" className="mb-3">{product.categoryName}</Badge>
          <h3 className="text-primary">${product.price}</h3>
          <p className="text-muted">{product.description}</p>
          <p>
            <strong>Availability: </strong>
            {product.stockQuantity > 0 ? (
              <span className="text-success">In Stock ({product.stockQuantity} left)</span>
            ) : (
              <span className="text-danger">Out of Stock</span>
            )}
          </p>

          {product.stockQuantity > 0 && (
            <div className="d-flex align-items-center gap-3 mt-4">
              <Form.Select
                style={{ width: '80px' }}
                value={quantity}
                onChange={(e) => setQuantity(parseInt(e.target.value))}
              >
                {[...Array(Math.min(product.stockQuantity, 10))].map((_, i) => (
                  <option key={i + 1} value={i + 1}>{i + 1}</option>
                ))}
              </Form.Select>
              <Button variant="primary" size="lg" onClick={handleAddToCart}>
                <FaShoppingCart className="me-2" />Add to Cart
              </Button>
            </div>
          )}
        </Col>
      </Row>
    </Container>
  );
}
