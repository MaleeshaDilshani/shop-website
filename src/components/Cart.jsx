import { Offcanvas, Button, ListGroup, Badge } from 'react-bootstrap'

export default function Cart({ show, onHide, cart, updateCartItem, removeFromCart }) {
  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)

  return (
    <Offcanvas show={show} onHide={onHide} placement="end" className="offcanvas">
      <Offcanvas.Header closeButton>
        <Offcanvas.Title>Your Cart</Offcanvas.Title>
      </Offcanvas.Header>
      <Offcanvas.Body className="d-flex flex-column">
        {cart.length > 0 ? (
          <>
            <ListGroup variant="flush" className="mb-3">
              {cart.map(item => (
                <ListGroup.Item key={item.id} className="d-flex align-items-center gap-2">
                  <img 
                    src={item.image} 
                    alt={item.title}
                    width="42"
                    height="42"
                    className="rounded border"
                  />
                  <div className="flex-grow-1">
                    <div className="fw-semibold text-truncate" title={item.title}>
                      {item.title}
                    </div>
                    <small>${item.price.toFixed(2)} × {item.quantity}</small>
                  </div>
                  <div className="btn-group btn-group-sm">
                    <Button 
                      variant="outline-secondary" 
                      onClick={() => updateCartItem(item.id, -1)}
                    >
                      -
                    </Button>
                    <Button 
                      variant="outline-secondary" 
                      onClick={() => updateCartItem(item.id, 1)}
                    >
                      +
                    </Button>
                    <Button 
                      variant="outline-danger" 
                      onClick={() => removeFromCart(item.id)}
                    >
                      ×
                    </Button>
                  </div>
                </ListGroup.Item>
              ))}
            </ListGroup>
            
            <div className="mt-auto d-flex justify-content-between align-items-center">
              <strong>Total:</strong>
              <span className="h5 mb-0">${total.toFixed(2)}</span>
            </div>
            <Button variant="success" className="mt-3">
              Checkout
            </Button>
          </>
        ) : (
          <p className="text-muted">Your cart is empty</p>
        )}
      </Offcanvas.Body>
    </Offcanvas>
  )
}