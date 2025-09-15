import { Navbar, Nav, Button } from 'react-bootstrap'

export default function NavigationBar({ cartCount, onCartClick }) {
  return (
    <Navbar bg="light" expand="lg" sticky="top" className="blur shadow-sm">
      <div className="container">
        <Navbar.Brand href="#home" className="fw-bold">ModeMart</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link href="#home">Home</Nav.Link>
            <Nav.Link href="#products">Products</Nav.Link>
            <Nav.Link href="#contact">Contact Us</Nav.Link>
          </Nav>
          <Button variant="outline-primary" className="position-relative" onClick={onCartClick}>
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" className="bi bi-cart" viewBox="0 0 16 16">
              <path d="M0 1.5A.5.5 0 0 1 .5 1h1l.401 1.607L2.89 7H14.5a.5.5 0 0 1 .49.598l-1 5A.5.5 0 0 1 13.5 13H4a.5.5 0 0 1-.491-.408L1.01 2H.5a.5.5 0 0 1-.5-.5"/>
              <path d="M3 16a1 1 0 1 0 0-2 1 1 0 0 0 0 2m10-1a1 1 0 1 1-2 0 1 1 0 0 1 2 0"/>
            </svg>
            <span className="ms-2">Cart</span>
            <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
              {cartCount}
            </span>
          </Button>
        </Navbar.Collapse>
      </div>
    </Navbar>
  )
}