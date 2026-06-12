import { useState } from 'react'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Products from './pages/Products'
import ProductDetail from './pages/ProductDetail'
import Login from './pages/Login'

function App() {
  const [page, setPage] = useState('home')
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [user, setUser] = useState(null)

  function navigate(newPage, data = null) {
    if (newPage === 'product-detail') setSelectedProduct(data)
    setPage(newPage)
    window.scrollTo(0, 0)
  }

  return (
    <div className="min-h-screen bg-[#F5F5F5]">
      <Navbar page={page} navigate={navigate} user={user} setUser={setUser} />
      <main className="max-w-7xl mx-auto px-4 py-6">
        {page === 'home' && <Home navigate={navigate} />}
        {page === 'products' && <Products navigate={navigate} />}
        {page === 'product-detail' && <ProductDetail product={selectedProduct} navigate={navigate} />}
        {page === 'login' && <Login navigate={navigate} setUser={setUser} />}
      </main>
    </div>
  )
}

export default App