import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import { Search, SlidersHorizontal, X, ChevronRight } from "lucide-react"
import ProductCard from "../components/ProductCard"
import { fetchProducts, fetchCategories, fetchBrands } from "../api"

export default function EquipmentPage() {
  const [search, setSearch] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("")
  const [selectedBrand, setSelectedBrand] = useState("")
  const [showFilters, setShowFilters] = useState(false)

  const [products, setProducts] = useState<any[]>([])
  const [categories, setCategories] = useState<any[]>([])
  const [brands, setBrands] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([
      fetchProducts(),
      fetchCategories(),
      fetchBrands()
    ]).then(([p, c, b]) => {
      setProducts(p)
      setCategories(c)
      setBrands(b)
      setLoading(false)
    }).catch(err => {
      console.error(err)
      setLoading(false)
    })
  }, [])

  const filtered = products.filter((p) => {
    const q = search.toLowerCase()
    const matchesSearch =
      !q ||
      p.name.toLowerCase().includes(q) ||
      (p.short_description || p.shortDescription || "").toLowerCase().includes(q) ||
      (p.category_id || p.categoryId || "").includes(q)
    const pCatId = p.category_id || p.categoryId
    const matchesCategory = !selectedCategory || pCatId === selectedCategory
    const pBrandId = p.brand_id || p.brandId
    const matchesBrand = !selectedBrand || pBrandId === selectedBrand
    return matchesSearch && matchesCategory && matchesBrand && p.published
  })

  const getCategoryName = (id: string) => categories.find((c) => c.id === id)?.name || id
  const getBrandName = (id: string) => brands.find((b) => b.id === id)?.name || id

  const hasFilters = selectedCategory || selectedBrand

  return (
    <div className="pt-16 min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-navy-900 py-16">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <nav className="flex items-center gap-2 text-slate-400 text-sm mb-6">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight size={14} />
            <span className="text-white">Equipment</span>
          </nav>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            Medical & Laboratory Equipment
          </h1>
          <p className="text-slate-300 text-lg max-w-2xl">
            Explore our range of laboratory, diagnostic and clinical equipment for modern healthcare environments.
          </p>
        </div>
      </div>

      {/* Filters & Search */}
      <div className="bg-white border-b border-slate-200 sticky top-16 z-30">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-4">
          <div className="flex gap-3 items-center">
            <div className="flex-1 relative">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="What equipment are you looking for?"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-red-600/50 focus:ring-1 focus:ring-red-600/30 bg-slate-50"
              />
            </div>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center gap-2 px-4 py-2.5 border rounded-lg text-sm font-medium transition-colors ${showFilters ? "bg-navy-900 text-white border-navy-900" : "border-slate-200 text-slate-700 hover:border-slate-300"}`}
            >
              <SlidersHorizontal size={15} />
              Filters
              {hasFilters && <span className="w-2 h-2 bg-red-500 rounded-full" />}
            </button>
          </div>

          {showFilters && (
            <div className="mt-4 flex flex-wrap gap-4">
              <div className="relative">
                <label className="text-xs text-slate-500 font-medium mb-1.5 block">Category</label>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full sm:w-48 appearance-none bg-slate-50 border border-slate-200 rounded-lg pl-4 pr-10 py-2.5 text-sm focus:outline-none focus:border-red-600/50 focus:ring-1 focus:ring-red-600/30"
                >
                  <option value="">All Categories</option>
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
                <ChevronRight size={14} className="absolute right-3 top-[34px] text-slate-400 rotate-90 pointer-events-none" />
              </div>
              <div className="relative">
                <label className="text-xs text-slate-500 font-medium mb-1.5 block">Brand</label>
                <select
                  value={selectedBrand}
                  onChange={(e) => setSelectedBrand(e.target.value)}
                  className="w-full sm:w-48 appearance-none bg-slate-50 border border-slate-200 rounded-lg pl-4 pr-10 py-2.5 text-sm focus:outline-none focus:border-red-600/50 focus:ring-1 focus:ring-red-600/30"
                >
                  <option value="">All Brands</option>
                  {brands.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.name}
                    </option>
                  ))}
                </select>
                <ChevronRight size={14} className="absolute right-3 top-[34px] text-slate-400 rotate-90 pointer-events-none" />
              </div>
              {hasFilters && (
                <button
                  onClick={() => { setSelectedCategory(""); setSelectedBrand("") }}
                  className="flex items-center gap-1 text-sm text-red-500 hover:text-navy-800 self-end pb-2"
                >
                  <X size={14} />
                  Clear filters
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Categories quick nav */}
      <div className="bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-3 overflow-x-auto">
          <div className="flex gap-2 min-w-max">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                to={`/equipment/${cat.id}`}
                className="px-3 py-1.5 border border-slate-200 hover:border-navy-900 hover:bg-navy-900 hover:text-white text-slate-600 text-xs font-medium rounded-full transition-all whitespace-nowrap"
              >
                {cat.name}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Product Grid */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-12">
        <div className="flex items-center justify-between mb-6">
          <p className="text-slate-500 text-sm">
            {filtered.length} product{filtered.length !== 1 ? "s" : ""} found
          </p>
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-24">
            <div className="text-5xl mb-4">🔬</div>
            <h3 className="text-navy-900 font-bold text-xl mb-2">No equipment matches your search.</h3>
            <p className="text-slate-500 text-sm mb-6">Try adjusting your search terms or removing filters.</p>
            <button
              onClick={() => { setSearch(""); setSelectedCategory(""); setSelectedBrand("") }}
              className="bg-navy-900 text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-navy-800 transition-colors"
            >
              Clear all filters
            </button>
          </div>
        ) : (
          loading ? (
            <div className="text-center py-20 text-slate-500">Loading equipment...</div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filtered.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  categoryName={getCategoryName(product.category_id || product.categoryId)}
                  brandName={getBrandName(product.brand_id || product.brandId)}
                />
              ))}
            </div>
          )
        )}
      </div>
    </div>
  )
}
