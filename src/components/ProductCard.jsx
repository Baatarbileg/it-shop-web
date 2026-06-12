import { Package } from 'lucide-react'

export default function ProductCard({ product, navigate }) {
  function getPrimaryImage(product) {
    const imgs = product.product_images || []
    console.log('images:', imgs)
    return imgs.find(i => i.is_primary)?.image_url || imgs[0]?.image_url || null
  }

  return (
    <div
      onClick={() => navigate('product-detail', product)}
      className="bg-white rounded-2xl shadow-sm overflow-hidden cursor-pointer hover:shadow-md transition group"
    >
      <div className="aspect-square bg-gray-50 overflow-hidden">
        {getPrimaryImage(product) ? (
          <img
            src={getPrimaryImage(product)}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <Package size={40} className="text-gray-200" />
          </div>
        )}
      </div>

      <div className="p-3">
        <p className="text-sm font-medium text-gray-800 line-clamp-2 leading-tight mb-2">
          {product.name}
        </p>
        <div className="flex items-center justify-between">
          {product.sell_price ? (
            <p className="text-base font-bold text-blue-600">
              {Number(product.sell_price).toLocaleString()}₮
            </p>
          ) : (
            <p className="text-sm text-gray-400">Үнэ тодорхойгүй</p>
          )}
          {product.stock_quantity === 0 && (
            <span className="text-xs bg-red-100 text-red-500 px-2 py-0.5 rounded-lg">Дууссан</span>
          )}
        </div>
        {product.categories?.name && (
          <p className="text-xs text-gray-400 mt-1">{product.categories.name}</p>
        )}
      </div>
    </div>
  )
}