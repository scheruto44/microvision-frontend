import { useState } from "react"
import { Link } from "react-router-dom"
import { ArrowRight, MessageCircle, ShoppingBag, Check } from "lucide-react"
import { COMPANY } from "../data"
import { useCart } from "../context/CartContext"
import { getImageUrl } from "../api"

interface Product {
  id: string
  slug: string
  name: string
  categoryId?: string
  category_id?: string
  brandId?: string
  brand_id?: string
  shortDescription?: string
  short_description?: string
  image: string
  price?: number
  inventory_quantity?: number
}

interface ProductCardProps {
  product: Product
  categoryName?: string
  brandName?: string
}

export default function ProductCard({ product, categoryName, brandName }: ProductCardProps) {
  const waMessage = `Hello Microvision, I am interested in the ${product.name}. I would like to receive more information and a quotation.`
  const { addToCart, isInCart } = useCart()
  const [justAdded, setJustAdded] = useState(false)

  const handleAddToCart = () => {
    if ((product.inventory_quantity || 0) <= 0) return;
    
    addToCart({
      id: product.id,
      slug: product.slug,
      name: product.name,
      image: product.image,
      categoryId: product.category_id || product.categoryId || "",
      price: product.price || 0,
      inventory_quantity: product.inventory_quantity || 0
    })
    setJustAdded(true)
    setTimeout(() => setJustAdded(false), 1500)
  }

  const inCart = isInCart(product.id)
  const isOutOfStock = (product.inventory_quantity || 0) <= 0

  return (
    <div className="bg-white rounded-xl border border-slate-100 overflow-hidden hover:shadow-lg hover:border-slate-200 transition-all duration-300 group flex flex-col">
      <div className="relative overflow-hidden bg-slate-50 aspect-[4/3]">
        <img
          src={getImageUrl(product.image)}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {categoryName && (
          <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-navy-900 text-xs font-medium px-2.5 py-1 rounded-full border border-slate-100">
            {categoryName}
          </span>
        )}
      </div>
      <div className="p-5 flex flex-col flex-1">
        {brandName && (
          <p className="text-navy-600 text-xs font-semibold tracking-wide uppercase mb-1">{brandName}</p>
        )}
        <h3 className="font-bold text-navy-900 text-base mb-2 line-clamp-2" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
          {product.name}
        </h3>
        
        <div className="flex items-center justify-between mb-2">
          {product.price && product.price > 0 ? (
            <span className="font-bold text-red-600">KES {product.price.toLocaleString()}</span>
          ) : (
            <span className="text-sm font-medium text-slate-500">Price on request</span>
          )}
          {isOutOfStock && (
            <span className="text-xs font-semibold text-red-500 bg-red-50 px-2 py-1 rounded-full border border-red-100">Out of Stock</span>
          )}
        </div>

        <p className="text-slate-500 text-sm leading-relaxed line-clamp-2 flex-1 mb-4">
          {product.short_description || product.shortDescription}
        </p>
        <div className="flex gap-2 mt-auto">
          <Link
            to={`/equipment/${product.category_id || product.categoryId}/${product.slug}`}
            className="flex-1 flex items-center justify-center gap-1.5 bg-navy-900 hover:bg-navy-800 text-white text-sm font-medium py-2.5 rounded-lg transition-colors"
          >
            View Product
            <ArrowRight size={14} />
          </Link>
          <button
            onClick={handleAddToCart}
            disabled={isOutOfStock}
            className={`flex items-center justify-center w-10 h-10 border rounded-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed ${
              justAdded || inCart
                ? "border-red-300 bg-red-50 text-red-600"
                : "border-slate-200 hover:border-red-300 hover:bg-red-50 text-slate-600 hover:text-navy-800"
            }`}
            title={isOutOfStock ? "Out of stock" : (inCart ? "In cart" : "Add to cart")}
          >
            {justAdded ? <Check size={16} /> : <ShoppingBag size={16} />}
          </button>
          <a
            href={`https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(waMessage)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center w-10 h-10 border border-slate-200 hover:border-green-300 hover:bg-green-50 text-slate-600 hover:text-green-700 rounded-lg transition-colors"
            title="Ask on WhatsApp"
          >
            <MessageCircle size={16} />
          </a>
        </div>
      </div>
    </div>
  )
}
