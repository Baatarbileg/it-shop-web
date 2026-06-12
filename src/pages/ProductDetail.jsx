import { useState } from 'react'
import { ArrowLeft, ShoppingCart, Package, ChevronLeft, ChevronRight } from 'lucide-react'

export default function ProductDetail({ product, navigate }) {
  const [activeImage, setActiveImage] = useState(0)

  if (!product) {
    navigate('products')
    return null
  }

  const images = product.product_images || []

  return (
    <div className="max-w-4xl mx-auto">
      {/* Буцах товч */}
      <button
        onClick={() => navigate('products')}
        className="flex items-center gap-2 text-gray-500 hover:text-gray-800 mb-6 transition"
      >
        <ArrowLeft size={18} /> Бараа жагсаалт руу буцах
      </button>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Зураг */}
        <div>
          <div className="aspect-square bg-gray-50 rounded-2xl overflow-hidden mb-3 relative">
            {images.length > 0 ? (
              <>
                <img
                  src={images[activeImage]?.image_url}
                  alt={product.name}
                  className="w-full h-full object-contain"
                />
                {images.length > 1 && (
                  <>
                    <button
                      onClick={() => setActiveImage(i => (i - 1 + images.length) % images.length)}
                      className="absolute left-2 top-1/2 -translate-y-1/2 bg-black bg-opacity-30 text-white rounded-full p-2"
                    >
                      <ChevronLeft size={18} />
                    </button>
                    <button
                      onClick={() => setActiveImage(i => (i + 1) % images.length)}
                      className="absolute right-2 top-1/2 -translate-y-1/2 bg-black bg-opacity-30 text-white rounded-full p-2"
                    >
                      <ChevronRight size={18} />
                    </button>
                  </>
                )}
              </>
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <Package size={64} className="text-gray-200" />
              </div>
            )}
          </div>

          {/* Thumbnail */}
          {images.length > 1 && (
            <div className="flex gap-2">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImage(idx)}
                  className={`w-16 h-16 rounded-xl overflow-hidden border-2 ${activeImage === idx ? 'border-blue-500' : 'border-transparent'}`}
                >
                  <img src={img.image_url} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Мэдээлэл */}
        <div>
          {product.categories?.name && (
            <span className="text-xs bg-blue-50 text-blue-600 px-3 py-1 rounded-lg">
              {product.categories.name}
            </span>
          )}
          <h1 className="text-2xl font-bold text-gray-800 mt-3 mb-2">{product.name}</h1>
          <p className="text-xs text-gray-400 mb-4">Код: {product.code}</p>

          {product.sell_price && (
            <p className="text-3xl font-bold text-blue-600 mb-6">
              {Number(product.sell_price).toLocaleString()}₮
            </p>
          )}

          {product.description && (
            <div className="bg-gray-50 rounded-xl p-4 mb-6">
              <p className="text-sm text-gray-600">{product.description}</p>
            </div>
          )}

          {/* Үлдэгдэл */}
          <div className="mb-6">
            {product.stock_quantity > 0 ? (
              <span className="text-sm bg-green-100 text-green-600 px-3 py-1.5 rounded-lg font-medium">
                ✓ Бэлэн байна ({product.stock_quantity}ш)
              </span>
            ) : (
              <span className="text-sm bg-red-100 text-red-500 px-3 py-1.5 rounded-lg font-medium">
                Дууссан байна
              </span>
            )}
          </div>

          {/* Захиалах товч */}
          <button
            disabled={product.stock_quantity === 0}
            className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            <ShoppingCart size={20} />
            Захиалах
          </button>
        </div>
      </div>
    </div>
  )
}