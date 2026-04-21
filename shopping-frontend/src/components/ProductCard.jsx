import { Card, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { FaShoppingCart } from 'react-icons/fa';

export default function ProductCard({ product, onAddToCart }) {
  const navigate = useNavigate();

  return (
    <Card className="product-card shadow-sm">
      <Card.Img
        variant="top"
        src={product.imageUrl || 'https://via.placeholder.com/300x200?text=No+Image'}
        alt={product.name}
        style={{ cursor: 'pointer' }}
        onClick={() => navigate(`/products/${product.id}`)}
      />
      <Card.Body className="d-flex flex-column">
        <Card.Title
          style={{ cursor: 'pointer' }}
          onClick={() => navigate(`/products/${product.id}`)}
        >
          {product.name}
        </Card.Title>
        <Card.Text className="text-muted small flex-grow-1">
          {product.description?.substring(0, 80)}
          {product.description?.length > 80 ? '...' : ''}
        </Card.Text>
        <div className="d-flex justify-content-between align-items-center mt-2">
          <span className="h5 text-primary mb-0">${product.price}</span>
          <Button
            variant="primary"
            size="sm"
            onClick={() => onAddToCart(product.id)}
            disabled={product.stockQuantity === 0}
          >
            <FaShoppingCart className="me-1" />
            {product.stockQuantity === 0 ? 'Out of Stock' : 'Add to Cart'}
          </Button>
        </div>
        <small className="text-muted mt-1">{product.categoryName}</small>
      </Card.Body>
    </Card>
  );
}
