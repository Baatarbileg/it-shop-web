import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'
import ProductCard from '../components/ProductCard'
import { Search, X } from 'lucide-react'

export default function Products({ navigate }) {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('')
  const [page, setPage] = useState(0)
  const [hasMore, setHasMore] = useState(true)
  const pageSize = 24

  useEffect(() => {
    loadCategories()
  }, [])

  useEffect(() => {
    setProducts([])
    setPage(0)
    setHasMore(true)
    loadProducts(0, true)
  }, [search, categoryFilter])

  async function loadCategories() {
    const { data } = await supabase.from('categories').select('*').order('name')
    setCategories(data || [])
  }

  async function loadProducts(pageNum = 0, reset = false) {
    setLoading(true)
    let query = supabase
      .from('products')
      .select(`*, categories(name), product_images(image_url, is_primary)`)
      .eq('is_active', true)
      .gt('stock_quantity', 0)
      .order('created_at', { ascending: false })
      .range(pageNum * pageSize, (pageNum + 1) * pageSize - 1)

    if (search) {
      query = query.or(`name.ilike.%${search}%,code.ilike.%${search}%,barcode.ilike.%${search}%`)
    }
    if (categoryFilter) {
      query = query.eq('category_id', categoryFilter)
    }

    const { data } = await query

    if (reset) {
      setProducts(data || [])
    } else {
      setProducts(prev => [...prev, ...(data || [])])
    }

    if (!data || data.length < pageSize) setHasMore(false)
    setLoading(false)
  }

  function loadMore() {
    const nextPage = page + 1
    setPage(nextPage)
    loadProducts(nextPage)
  }

  return (
    <div>
      {/* Хайлт + шүүлт */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search size={18} className="absolute left-3 top-3 text-gray-400" />
          <input
            type="text"
            placeholder="Бараа хайх..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-10 pr-10 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
          />
          {search && (
            <button onClick={() => setSearch('')} className="absolute right-3 top-3 text-gray-400">
              <X size={16} />
            </button>
          )}
        </div>
        <select
          value={categoryFilter}
          onChange={e => setCategoryFilter(e.target.value)}
          className="border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
        >
          <option value="">Бүх ангилал</option>
          {categories.map(c => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>
      </div>

      {/* Бараа grid */}
      {products.length === 0 && !loading ? (
        <div className="text-center py-16 text-gray-400">
          <p>Бараа олдсонгүй</p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {products.map(product => (
              <ProductCard key={product.id} product={product} navigate={navigate} />
            ))}
          </div>

          {/* Дараагийн хуудас */}
          {hasMore && (
            <div className="text-center mt-8">
              <button
                onClick={loadMore}
                disabled={loading}
                className="bg-white border border-gray-200 text-gray-600 px-8 py-3 rounded-xl hover:bg-gray-50 transition disabled:opacity-50"
              >
                {loading ? 'Ачааллаж байна...' : 'Цааш харах'}
              </button>
            </div>
          )}

          {loading && products.length === 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {[...Array(10)].map((_, i) => (
                <div key={i} className="bg-white rounded-2xl aspect-square animate-pulse" />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  )
}