
import { useState, useEffect } from 'react'

import axios from 'axios'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ProductGrid from './components/ProductGrid'
import ProductModal from './components/ProductModel'
import Cart from './components/Cart'
import Footer from './components/Footer'
import ContactUs from './components/ContactUs'
import './App.css'

function App() {
  const [products, setProducts] = useState([])
  const [filteredProducts, setFilteredProducts] = useState([])
  const [cart, setCart] = useState([])
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [showModal, setShowModal] = useState(false)
  const [showCart, setShowCart] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [categories, setCategories] = useState([])

  useEffect(() => {
    fetchProducts()
  }, [])

  const fetchProducts = async () => {
    try {
      const response = await axios.get('https://fakestoreapi.com/products')
      setProducts(response.data)
      setFilteredProducts(response.data)
      
      // Extract categories
      const uniqueCategories = [...new Set(response.data.map(p => p.category))]
      setCategories(uniqueCategories)
    } catch (error) {
      console.error('Error fetching products:', error)
    }
  }

  useEffect(() => {
    filterProducts()
  }, [searchQuery, selectedCategory, products])

  const filterProducts = () => {
    let filtered = products
    
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(p => p.category === selectedCategory)
    }
    
    if (searchQuery) {
      filtered = filtered.filter(p => 
        p.title.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }
    
    setFilteredProducts(filtered)
  }

  const addToCart = (product) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id)
      if (existingItem) {
        return prevCart.map(item =>
          item.id === product.id 
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }
      return [...prevCart, { ...product, quantity: 1 }]
    })
  }

  const updateCartItem = (id, delta) => {
    setCart(prevCart => {
      const updatedCart = prevCart.map(item => {
        if (item.id === id) {
          const newQuantity = item.quantity + delta
          if (newQuantity <= 0) return null
          return { ...item, quantity: newQuantity }
        }
        return item
      }).filter(Boolean)
      
      return updatedCart
    })
  }

  const removeFromCart = (id) => {
    setCart(prevCart => prevCart.filter(item => item.id !== id))
  }

  const openProductModal = (product) => {
    setSelectedProduct(product)
    setShowModal(true)
  }

  return (
    <div className="App">
      <Navbar 
        cartCount={cart.reduce((total, item) => total + item.quantity, 0)} 
        onCartClick={() => setShowCart(true)}
      />
      
      <Hero />
      
      <ProductGrid 
        products={filteredProducts}
        categories={categories}
        searchQuery={searchQuery}
        selectedCategory={selectedCategory}
        onSearchChange={setSearchQuery}
        onCategoryChange={setSelectedCategory}
        onProductSelect={openProductModal}
        onAddToCart={addToCart}
      />
      <ContactUs />
      <Footer />
      
      <ProductModal 
        product={selectedProduct}
        show={showModal}
        onHide={() => setShowModal(false)}
        onAddToCart={addToCart}
      />
      
      <Cart 
        show={showCart}
        onHide={() => setShowCart(false)}
        cart={cart}
        updateCartItem={updateCartItem}
        removeFromCart={removeFromCart}
      />
    </div>
  )
}

export default App