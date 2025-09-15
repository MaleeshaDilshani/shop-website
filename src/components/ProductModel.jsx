import { Modal, Button, Badge } from 'react-bootstrap'

export default function ProductModal({ product, show, onHide, onAddToCart }) {
  if (!product) return null

  const renderStars = (rating) => {
    const fullStars = Math.round(rating)
    let stars = ''
    for (let i = 1; i <= 5; i++) {
      stars += i <= fullStars ? '★' : '☆'
    }
    return <span className="fs-5">{stars}</span>
  }

  const convertToLKR = (usd) => {
    const rate = 360 // 1 USD = 360 LKR
    return usd * rate
  }

  return (
    <Modal show={show} onHide={onHide} size="lg" scrollable>
      <Modal.Header closeButton>
        <Modal.Title>{product.title}</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <div className="row g-3">
          <div className="col-md-5">
            <img 
              src={product.image} 
              alt={product.title}
              className="img-fluid border rounded"
            />
          </div>
          <div className="col-md-7">
            <p className="mb-1">
              <Badge bg="primary" className="badge-cat">
                {product.category}
              </Badge>
            </p>
            <p className="price h4 mb-2">Rs {convertToLKR(product.price).toFixed(2)}</p>
            <p className="text-muted">{product.description}</p>
            <div className="d-flex align-items-center gap-2">
              <div>{renderStars(product.rating?.rate || 0)}</div>
              <small className="text-muted">
                ({product.rating?.count || 0} reviews)
              </small>
            </div>
          </div>
        </div>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="primary" onClick={() => {
          onAddToCart(product)
          onHide()
        }}>
          Add to Cart
        </Button>
      </Modal.Footer>
    </Modal>
  )
}
