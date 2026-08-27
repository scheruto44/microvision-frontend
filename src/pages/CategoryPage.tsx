import { useState, useEffect } from "react"
import { useParams, Link } from "react-router-dom"
import { ChevronRight } from "lucide-react"
import ProductCard from "../components/ProductCard"
import { fetchCategories, fetchProducts, fetchBrands, getImageUrl } from "../api"

export default function CategoryPage() {
  const [category, setCategory] = useState<any>(null)
  const [allCategories, setAllCategories] = useState<any[]>([])
  const [products, setProducts] = useState<any[]>([])
  const [brands, setBrands] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([fetchCategories(), fetchProducts(), fetchBrands()]).then(([c, p, b]) => {
      setAllCategories(c)
      const cat = c.find((cat: any) => cat.id === categoryId)
      setCategory(cat)
      setProducts(p.filter((prod: any) => (prod.category_id || prod.categoryId) === categoryId && prod.published))
      setBrands(b)
      setLoading(false)
    }).catch(err => {
      console.error(err)
      setLoading(false)
    })
  }, [categoryId])

  const getBrandName = (id: string) => brands.find((b) => b.id === id)?.name || id

  if (loading) {
    return <div className="pt-16 min-h-screen flex items-center justify-center text-slate-500">Loading category...</div>
  }

  if (!category) {
    return (
      <div className="pt-16 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-navy-900 mb-2">Category not found</h1>
          <Link to="/equipment" className="text-red-600 hover:underline text-sm">Back to Equipment</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="pt-16 min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-navy-900 py-16">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <nav className="flex items-center gap-2 text-slate-400 text-sm mb-6">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight size={14} />
            <Link to="/equipment" className="hover:text-white transition-colors">Equipment</Link>
            <ChevronRight size={14} />
            <span className="text-white">{category.name}</span>
          </nav>
          <div className="flex gap-8 items-center">
            <div>
              <h1 className="text-4xl sm:text-5xl font-bold text-white mb-3" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                {category.name}
              </h1>
              <p className="text-slate-300 max-w-2xl">{category.description}</p>
              <p className="text-red-400 text-sm font-medium mt-3">{products.length} products available</p>
            </div>
          </div>
        </div>
      </div>

      {/* Category image banner */}
      <div className="relative h-48 overflow-hidden">
        <img src={getImageUrl(category.image)} alt={category.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-navy-900/30" />
      </div>

      {/* Products */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-12">
        {products.length === 0 ? (
          <div className="text-center py-24">
            <div className="text-5xl mb-4">🔬</div>
            <h3 className="text-navy-900 font-bold text-xl mb-2">Products coming soon</h3>
            <p className="text-slate-500 text-sm mb-6">
              Our team is preparing the product listing for this category. Contact us for immediate assistance.
            </p>
            <Link
              to="/contact"
              className="bg-navy-900 text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-navy-800 transition-colors"
            >
              Contact Us
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                brandName={getBrandName(product.brand_id || product.brandId)}
              />
            ))}
          </div>
        )}

        {/* Other categories */}
        <div className="mt-16 pt-12 border-t border-slate-200">
          <h2 className="text-xl font-bold text-navy-900 mb-6" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            Other Equipment Categories
          </h2>
          <div className="flex flex-wrap gap-3">
            {allCategories.filter((c) => c.id !== categoryId).map((cat) => (
              <Link
                key={cat.id}
                to={`/equipment/${cat.id}`}
                className="px-4 py-2 bg-white border border-slate-200 hover:border-navy-900 hover:bg-navy-900 hover:text-white text-slate-700 text-sm font-medium rounded-lg transition-all"
              >
                {cat.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
