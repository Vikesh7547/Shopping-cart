import { useState, useEffect } from 'react';
import { Table, Button, Modal, Form, Badge, Row, Col } from 'react-bootstrap';
import { toast } from 'react-toastify';
import { getProducts, getCategories, adminCreateProduct, adminUpdateProduct, adminDeleteProduct, adminGetProductImages } from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';
import { FaPlus, FaEdit, FaTrash, FaCheck, FaImages } from 'react-icons/fa';

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [productImages, setProductImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [showImagePicker, setShowImagePicker] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({
    name: '', description: '', price: '', stockQuantity: '', imageUrl: '', categoryId: ''
  });
  const [selectedImage, setSelectedImage] = useState('');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [prodRes, catRes, imgRes] = await Promise.all([
        getProducts({ size: 100 }),
        getCategories(),
        adminGetProductImages()
      ]);
      setProducts(prodRes.data.content);
      setCategories(catRes.data);
      setProductImages(imgRes.data);
    } catch {
      toast.error('Failed to load data');
    } finally {
      setLoading(false);
    }
  };

  const openCreate = () => {
    setEditing(null);
    setForm({ name: '', description: '', price: '', stockQuantity: '', imageUrl: '', categoryId: '' });
    setShowModal(true);
  };

  const openEdit = (product) => {
    setEditing(product);
    setForm({
      name: product.name,
      description: product.description || '',
      price: product.price,
      stockQuantity: product.stockQuantity,
      imageUrl: product.imageUrl || '',
      categoryId: product.categoryId
    });
    setShowModal(true);
  };

  const openImagePicker = () => {
    setSelectedImage(form.imageUrl);
    setShowImagePicker(true);
  };

  const confirmImageSelection = () => {
    setForm({ ...form, imageUrl: selectedImage });
    setShowImagePicker(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      ...form,
      price: parseFloat(form.price),
      stockQuantity: parseInt(form.stockQuantity),
      categoryId: parseInt(form.categoryId)
    };
    try {
      if (editing) {
        await adminUpdateProduct(editing.id, payload);
        toast.success('Product updated');
      } else {
        await adminCreateProduct(payload);
        toast.success('Product created');
      }
      setShowModal(false);
      fetchData();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Operation failed');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this product?')) return;
    try {
      await adminDeleteProduct(id);
      toast.success('Product deleted');
      fetchData();
    } catch {
      toast.error('Failed to delete product');
    }
  };

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  if (loading) return <LoadingSpinner />;

  return (
    <>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3>Manage Products</h3>
        <Button variant="primary" onClick={openCreate}><FaPlus className="me-1" />Add Product</Button>
      </div>

      <Table responsive striped hover>
        <thead className="table-dark">
          <tr>
            <th>ID</th>
            <th>Image</th>
            <th>Name</th>
            <th>Category</th>
            <th>Price</th>
            <th>Stock</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map(p => (
            <tr key={p.id} className="align-middle">
              <td>{p.id}</td>
              <td>
                {p.imageUrl ? (
                  <img src={p.imageUrl} alt={p.name} style={{ width: 50, height: 50, objectFit: 'cover', borderRadius: 4 }} />
                ) : (
                  <span className="text-muted">No image</span>
                )}
              </td>
              <td>{p.name}</td>
              <td><Badge bg="secondary">{p.categoryName}</Badge></td>
              <td>${p.price}</td>
              <td>
                <Badge bg={p.stockQuantity > 0 ? 'success' : 'danger'}>
                  {p.stockQuantity}
                </Badge>
              </td>
              <td>
                <Button size="sm" variant="outline-primary" className="me-1" onClick={() => openEdit(p)}>
                  <FaEdit />
                </Button>
                <Button size="sm" variant="outline-danger" onClick={() => handleDelete(p.id)}>
                  <FaTrash />
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      {/* Product Form Modal */}
      <Modal show={showModal} onHide={() => setShowModal(false)} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>{editing ? 'Edit Product' : 'Add Product'}</Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleSubmit}>
          <Modal.Body>
            <Form.Group className="mb-3">
              <Form.Label>Name</Form.Label>
              <Form.Control value={form.name} onChange={update('name')} required />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Description</Form.Label>
              <Form.Control as="textarea" rows={3} value={form.description} onChange={update('description')} />
            </Form.Group>
            <div className="row">
              <Form.Group className="mb-3 col-md-4">
                <Form.Label>Price</Form.Label>
                <Form.Control type="number" step="0.01" min="0.01" value={form.price} onChange={update('price')} required />
              </Form.Group>
              <Form.Group className="mb-3 col-md-4">
                <Form.Label>Stock Quantity</Form.Label>
                <Form.Control type="number" min="0" value={form.stockQuantity} onChange={update('stockQuantity')} required />
              </Form.Group>
              <Form.Group className="mb-3 col-md-4">
                <Form.Label>Category</Form.Label>
                <Form.Select value={form.categoryId} onChange={update('categoryId')} required>
                  <option value="">Select Category</option>
                  {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                </Form.Select>
              </Form.Group>
            </div>
            <Form.Group className="mb-3">
              <Form.Label>Image</Form.Label>
              <div className="d-flex gap-2 align-items-start">
                <div className="flex-grow-1">
                  <Form.Control value={form.imageUrl} onChange={update('imageUrl')} placeholder="Paste URL or browse gallery..." />
                </div>
                <Button variant="outline-primary" type="button" onClick={openImagePicker} style={{ whiteSpace: 'nowrap' }}>
                  <FaImages className="me-1" />Browse
                </Button>
              </div>
              {form.imageUrl && (
                <img
                  src={form.imageUrl}
                  alt="Preview"
                  className="mt-2"
                  style={{ width: 80, height: 80, objectFit: 'cover', borderRadius: 6, border: '2px solid #dee2e6' }}
                />
              )}
            </Form.Group>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowModal(false)}>Cancel</Button>
            <Button type="submit" variant="primary">{editing ? 'Update' : 'Create'}</Button>
          </Modal.Footer>
        </Form>
      </Modal>

      {/* Image Picker Modal */}
      <Modal show={showImagePicker} onHide={() => setShowImagePicker(false)} size="lg" centered>
        <Modal.Header closeButton>
          <Modal.Title><FaImages className="me-2" />Select Product Image</Modal.Title>
        </Modal.Header>
        <Modal.Body style={{ maxHeight: '60vh', overflowY: 'auto' }}>
          {productImages.length === 0 ? (
            <p className="text-muted text-center py-4">No images available. Add images in the database.</p>
          ) : (
            <Row xs={2} sm={3} md={4} className="g-3">
              {productImages.map((img) => (
                <Col key={img.id}>
                  <div
                    onClick={() => setSelectedImage(img.url)}
                    style={{
                      cursor: 'pointer',
                      border: selectedImage === img.url ? '3px solid #0d6efd' : '2px solid #dee2e6',
                      borderRadius: 8,
                      overflow: 'hidden',
                      position: 'relative',
                      background: '#f8f9fa'
                    }}
                  >
                    <img
                      src={img.url}
                      alt={img.label}
                      style={{ width: '100%', height: 120, objectFit: 'cover' }}
                    />
                    {selectedImage === img.url && (
                      <div style={{
                        position: 'absolute', top: 6, right: 6,
                        background: '#0d6efd', color: 'white', borderRadius: '50%',
                        width: 24, height: 24, display: 'flex', alignItems: 'center', justifyContent: 'center'
                      }}>
                        <FaCheck size={12} />
                      </div>
                    )}
                    <div className="text-center py-1 fw-semibold small">{img.label}</div>
                  </div>
                </Col>
              ))}
            </Row>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowImagePicker(false)}>Cancel</Button>
          <Button variant="primary" onClick={confirmImageSelection} disabled={!selectedImage}>
            <FaCheck className="me-1" />Select Image
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}
