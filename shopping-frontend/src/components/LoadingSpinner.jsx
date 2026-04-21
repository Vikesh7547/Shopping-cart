import { Spinner, Container } from 'react-bootstrap';

export default function LoadingSpinner() {
  return (
    <Container className="text-center py-5">
      <Spinner animation="border" variant="primary" />
      <p className="mt-2 text-muted">Loading...</p>
    </Container>
  );
}
