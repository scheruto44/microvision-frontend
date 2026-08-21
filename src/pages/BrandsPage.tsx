import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import { ExternalLink, Package, ChevronRight } from "lucide-react"
import { fetchBrands, fetchProducts } from "../api"

export default function BrandsPage() {
  const [brands, setBrands] = useState<any[]>([])
  const [products, setProducts] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([fetchBrands(), fetchProducts()]).then(([b, p]) => {
      setBrands(b)
      setProducts(p)
      setLoading(false)
    }).catch(err => {
      console.error(err)
      setLoading(false)
    })
  }, [])

  const getProductCount = (brandId: string) => products.filter((p) => (p.brand_id || p.brandId) === brandId && p.published).length

  return (
    <div className="pt-16 min-h-screen bg-white">
      <div className="bg-navy-900 py-20">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <nav className="flex items-center gap-2 text-slate-400 text-sm mb-6">
            <Link to="/" className="hover:text-white">Home</Link>
            <ChevronRight size={14} />
            <span className="text-white">Brands</span>
          </nav>
          <h1 className="text-5xl font-bold text-white mb-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            Trusted Technology. Reliable Partners.
          </h1>
          <p className="text-slate-300 text-lg max-w-2xl">
            We work with established healthcare equipment manufacturers to provide our clients with reliable, quality-verified products.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-16">
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-10">
          <p className="text-amber-700 text-sm">
            <strong>Note:</strong> Brand partnership details are currently being verified. The information below represents products in our catalogue. Contact us for the most current information about our manufacturer relationships.
          </p>
        </div>

        {loading ? (
          <div className="text-center py-10 text-slate-500">Loading brands...</div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {brands.map((brand) => {
            const count = getProductCount(brand.id)
            return (
              <div key={brand.id} className="bg-white border border-slate-100 rounded-2xl p-8 hover:shadow-md hover:border-slate-200 transition-all">
                {/* Logo placeholder */}
                <div className="w-16 h-16 bg-navy-900 rounded-xl flex items-center justify-center mb-6">
                  <span className="text-red-600 font-bold text-xl" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                    {brand.name.slice(0, 2).toUpperCase()}
                  </span>
                </div>
                <h2 className="text-xl font-bold text-navy-900 mb-3" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  {brand.name}
                </h2>
                <p className="text-slate-500 text-sm leading-relaxed mb-5">{brand.description}</p>
                <div className="flex items-center gap-4 py-4 border-t border-slate-100">
                  <div className="flex items-center gap-2 text-sm text-slate-500">
                    <Package size={14} />
                    <span>{count > 0 ? `${count} products` : "Products available"}</span>
                  </div>
                  {brand.featured && (
                    <span className="bg-red-50 text-red-600 text-xs font-medium px-2.5 py-1 rounded-full border border-red-200">
                      Featured Partner
                    </span>
                  )}
                </div>
                <div className="flex gap-2 mt-2">
                  <Link
                    to={`/equipment?brand=${brand.id}`}
                    className="flex-1 text-center bg-navy-900 hover:bg-navy-800 text-white text-sm font-medium py-2.5 rounded-lg transition-colors"
                  >
                    View Products
                  </Link>
                </div>
              </div>
            )
          })}
        </div>
      )}

        <div className="mt-16 bg-navy-900 rounded-2xl p-10 text-center">
          <h2 className="text-2xl font-bold text-white mb-3" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            Looking for a specific brand?
          </h2>
          <p className="text-slate-400 mb-6 max-w-xl mx-auto">
            If you are looking for equipment from a specific manufacturer not listed here, contact our team. We may be able to assist or source through our network.
          </p>
          <Link to="/contact" className="inline-flex items-center gap-2 bg-red-700 hover:bg-red-600 text-white font-semibold px-6 py-3 rounded-lg transition-colors">
            Contact Us
            <ExternalLink size={16} />
          </Link>
        </div>
      </div>
    </div>
  )
}
