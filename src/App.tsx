import { useState } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import CartDrawer from './components/CartDrawer'
import Footer from './components/Footer'
import Header from './components/Header'
import ProductModal from './components/ProductModal'
import CatalogPage from './pages/CatalogPage'
import HomePage from './pages/HomePage'
import type { Product } from './types'

export default function App() {
  const [cartOpen, setCartOpen] = useState(false)
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
  const location = useLocation()

  return (
    <>
      <Header onCartOpen={() => setCartOpen(true)} />
      <main key={location.pathname + location.search}>
        <Routes>
          <Route path="/" element={<HomePage onProductSelect={setSelectedProduct} />} />
          <Route path="/catalog" element={<CatalogPage onProductSelect={setSelectedProduct} />} />
          <Route path="*" element={<HomePage onProductSelect={setSelectedProduct} />} />
        </Routes>
      </main>
      <Footer />
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
      <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
    </>
  )
}
