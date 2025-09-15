import { useState } from 'react'
import { Row, Col, Form, Button, Card, Badge } from 'react-bootstrap'

export default function ProductGrid({ 
  products,  
  categories, 
  searchQuery, 
  selectedCategory, 
  onSearchChange, 
  onCategoryChange, 
  onProductSelect, 
  onAddToCart 
}) {
  const [currentPage, setCurrentPage] = useState(1)
  const productsPerPage = 10

  // Pagination logic
  const indexOfLastProduct = currentPage * productsPerPage
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage
  const currentProducts = products.slice(indexOfFirstProduct, indexOfLastProduct)
  const totalPages = Math.ceil(products.length / productsPerPage)

  const handleSearchChange = (e) => {
    onSearchChange(e.target.value)
    setCurrentPage(1)
  }

  const handleCategoryChange = (e) => {
    onCategoryChange(e.target.value)
    setCurrentPage(1)
  }

  const clearFilters = () => {
    onSearchChange('')
    onCategoryChange('all')
    setCurrentPage(1)
  }

  const highlightText = (text, query) => {
    if (!query) return text
    const re = new RegExp(`(${query})`, 'gi')
    return text.replace(re, '<mark class="highlight">$1</mark>')
  }

  const changePage = (page) => {
    setCurrentPage(page)
    document.getElementById('products').scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="container" id="products">
      <div className="row g-3 align-items-end">
        <div className="col-md-4">
          <Form.Label>Search by title</Form.Label>
          <Form.Control
            type="search"
            placeholder="Type to search..."
            value={searchQuery}
            onChange={handleSearchChange}
          />
        </div>
        <div className="col-md-4">
          <Form.Label>Category</Form.Label>
          <Form.Select value={selectedCategory} onChange={handleCategoryChange}>
            <option value="all">All categories</option>
            {categories.map(category => (
              <option key={category} value={category}>{category}</option>
            ))}
          </Form.Select>
        </div>
        <div className="col-md-4 text-md-end">
          <Button variant="outline-secondary" onClick={clearFilters}>
            Clear Filters
          </Button>
        </div>
      </div>

      {/* Product Grid */}
      <div className="my-4 grid">
        {currentProducts.length > 0 ? (
          currentProducts.map(product => (
            <Card key={product.id} className="product-card">
              <Card.Img 
                variant="top" 
                src={product.image} 
                className="p-3"
                style={{ height: '180px', objectFit: 'contain' }}
              />
              <Card.Body className="d-flex flex-column">
                <Badge bg="primary" className="badge-cat align-self-start mb-2">
                  {product.category}
                </Badge>
                <Card.Title 
                  className="mb-1" 
                  dangerouslySetInnerHTML={{ 
                    __html: highlightText(product.title, searchQuery) 
                  }} 
                />
                <div className="mb-2 price">${product.price.toFixed(2)}</div>
                <div className="mt-auto d-flex gap-2">
                  <Button 
                    variant="outline-primary" 
                    size="sm"
                    onClick={() => onProductSelect(product)}
                  >
                    Details
                  </Button>
                  <Button 
                    variant="primary" 
                    size="sm"
                    onClick={() => onAddToCart(product)}
                  >
                    Add to Cart
                  </Button>
                </div>
              </Card.Body>
            </Card>
          ))
        ) : (
          <p className="text-muted">No products found.</p>
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <nav className="d-flex justify-content-center my-4">
          <ul className="pagination">
            <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
              <button 
                className="page-link" 
                onClick={() => changePage(currentPage - 1)}
              >
                Previous
              </button>
            </li>
            
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
              <li 
                key={page} 
                className={`page-item ${currentPage === page ? 'active' : ''}`}
              >
                <button 
                  className="page-link" 
                  onClick={() => changePage(page)}
                >
                  {page}
                </button>
              </li>
            ))}
            
            <li className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`}>
              <button 
                className="page-link" 
                onClick={() => changePage(currentPage + 1)}
              >
                Next
              </button>
            </li>
          </ul>
        </nav>
      )}
    </section>
  )
}