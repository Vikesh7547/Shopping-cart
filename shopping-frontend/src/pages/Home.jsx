import { useState, useEffect } from 'react';
import { Container, Row, Col, Form, InputGroup, Button, Pagination } from 'react-bootstrap';
import { toast } from 'react-toastify';
import { getProducts, getCategories, addToCart } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import LoadingSpinner from '../components/LoadingSpinner';
import { FaSearch } from 'react-icons/fa';

export default function Home() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [keyword, setKeyword] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    getCategories().then(res => setCategories(res.data)).catch(() => {});
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [page, categoryId]);

  const fetchProducts = async (searchKeyword = keyword) => {
    setLoading(true);
    try {
      const params = { page, size: 12 };
      if (searchKeyword) params.keyword = searchKeyword;
      if (categoryId) params.categoryId = categoryId;
      const { data } = await getProducts(params);
      setProducts(data.content);
      setTotalPages(data.totalPages);
    } catch {
      toast.error('Failed to load products');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setPage(0);
    fetchProducts(keyword);
  };

  const handleAddToCart = async (productId) => {
    if (!user) {
      navigate('/login');
      return;
    }
    try {
      await addToCart({ productId, quantity: 1 });
      toast.success('Added to cart!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to add to cart');
    }
  };

  return (
    <>
      <div className="hero-section text-center">
        <Container>
          <h1>Welcome to ShopEasy</h1>
          <p className="lead">Find everything you need at great prices</p>
          <Form onSubmit={handleSearch} className="d-flex justify-content-center mt-4">
            <InputGroup style={{ maxWidth: '500px' }}>
              <Form.Control
                placeholder="Search products..."
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
              />
              <Button type="submit" variant="light">
                <FaSearch />
              </Button>
            </InputGroup>
          </Form>
        </Container>
      </div>

      <Container>
        <Row className="mb-4">
          <Col md={3}>
            <Form.Select
              value={categoryId}
              onChange={(e) => { setCategoryId(e.target.value); setPage(0); }}
            >
              <option value="">All Categories</option>
              {categories.map(c => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </Form.Select>
          </Col>
        </Row>

        {loading ? (
          <LoadingSpinner />
        ) : products.length === 0 ? (
          <div className="text-center py-5">
            <h4 className="text-muted">No products found</h4>
          </div>
        ) : (
          <>
            <Row xs={1} sm={2} md={3} lg={4} className="g-4">
              {products.map(product => (
                <Col key={product.id}>
                  <ProductCard product={product} onAddToCart={handleAddToCart} />
                </Col>
              ))}
            </Row>

            {totalPages > 1 && (
              <div className="d-flex justify-content-center mt-4">
                <Pagination>
                  <Pagination.Prev disabled={page === 0} onClick={() => setPage(p => p - 1)} />
                  {[...Array(totalPages)].map((_, i) => (
                    <Pagination.Item key={i} active={i === page} onClick={() => setPage(i)}>
                      {i + 1}
                    </Pagination.Item>
                  ))}
                  <Pagination.Next disabled={page === totalPages - 1} onClick={() => setPage(p => p + 1)} />
                </Pagination>
              </div>
            )}
          </>
        )}
      </Container>
    </>
  );
}
