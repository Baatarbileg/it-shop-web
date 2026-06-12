import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'
import ProductCard from '../components/ProductCard'
import { ArrowRight } from 'lucide-react'

export default function Home({ navigate }) {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadProducts()
  }, [])

  async function loadProducts() {
    const { data } = await supabase
      .from('products')
      .select(`*, categories(name), product_images(image_url, is_primary)`)
      .eq('is_active', true)
      .gt('stock_quantity', 0)
      .order('created_at', { ascending: false })
      .limit(8)
    setProducts(data || [])
    setLoading(false)
  }

  return (
    <div>
      {/* Hero */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-400 rounded-3xl p-8 mb-8 text-white">
        <p className="text-sm font-medium mb-2 opacity-80">Компьютерийн дагалдах хэрэгсэл</p>
        <h1 className="text-3xl font-bold mb-4">IT-Shop-д тавтай морил</h1>
        <p className="text-blue-100 mb-6">Чанартай, баталгаатай бараа хамгийн хямд үнээр</p>
        <button
          onClick={() => navigate('products')}
          className="bg-white text-blue-600 px-6 py-3 rounded-xl font-medium hover:bg-blue-50 transition flex items-center gap-2"
        >
          Бараа үзэх <ArrowRight size={18} />
        </button>
      </div>

      {/* Шинэ бараанууд */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-gray-800">Шинэ бараанууд</h2>
        <button
          onClick={() => navigate('products')}
          className="text-sm text-blue-600 hover:underline flex items-center gap-1"
        >
          Бүгдийг үзэх <ArrowRight size={14} />
        </button>
      </div>

      {loading ? (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="bg-white rounded-2xl aspect-square animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {products.map(product => (
            <ProductCard key={product.id} product={product} navigate={navigate} />
          ))}
        </div>
      )}
    </div>
  )
}