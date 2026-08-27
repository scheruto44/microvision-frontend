import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import { Plus, Search, Edit, Trash2, Copy, Eye, MoreVertical, Star } from "lucide-react"
import AdminLayout from "../../components/AdminLayout"
import { fetchProducts, fetchCategories, fetchBrands, deleteProduct, getImageUrl } from "../../api"

export default function AdminProducts() {
  const [search, setSearch] = useState("")
  const [openMenu, setOpenMenu] = useState<string | null>(null)
  
  const [products, setProducts] = useState<any[]>([])
  const [categories, setCategories] = useState<any[]>([])
  const [brands, setBrands] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  const loadProducts = () => {
    setLoading(true)
    Promise.all([fetchProducts(), fetchCategories(), fetchBrands()]).then(([p, c, b]) => {
      setProducts(p)
      setCategories(c)
      setBrands(b)
      setLoading(false)
    }).catch(err => {
      console.error(err)
      setLoading(false)
    })
  }

  useEffect(() => {
    loadProducts()
  }, [])

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this product?")) return
    try {
      await deleteProduct(id)
      loadProducts()
    } catch (err) {
      alert("Error deleting product")
    }
  }

  const filtered = products.filter((p) =>
    !search || p.name.toLowerCase().includes(search.toLowerCase())
  )

  const getCategoryName = (id: string) => categories.find((c) => c.id === id)?.name || id
  const getBrandName = (id: string) => brands.find((b) => b.id === id)?.name || id

  return (
    <AdminLayout
      title="Products"
      breadcrumbs={[{ label: "Products" }]}
      actions={
        <Link
          to="/admin/products/new"
          className="flex items-center gap-2 bg-navy-900 hover:bg-navy-800 text-white text-sm font-semibold px-4 py-2.5 rounded-lg transition-colors"
        >
          <Plus size={15} />
          Add Product
        </Link>
      }
    >
      {/* Search */}
      <div className="bg-white border border-slate-100 rounded-xl p-4 mb-5 flex gap-3 items-center">
        <div className="relative flex-1 max-w-xs">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-8 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-red-500 bg-slate-50"
          />
        </div>
        <p className="text-slate-500 text-sm ml-auto">{filtered.length} products</p>
      </div>

      {/* Table */}
      <div className="bg-white border border-slate-100 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50">
                <th className="text-left py-3 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wide">Product</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wide hidden md:table-cell">Category</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wide hidden lg:table-cell">Brand</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wide">Status</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wide hidden sm:table-cell">Featured</th>
                <th className="text-right py-3 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wide">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {loading ? (
                <tr><td colSpan={6} className="text-center py-10 text-slate-500">Loading products...</td></tr>
              ) : filtered.map((product) => (
                <tr key={product.id} className="hover:bg-slate-50 transition-colors">
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg overflow-hidden bg-slate-100 flex-shrink-0">
                        <img src={getImageUrl(product.image)} alt={product.name} className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <p className="font-medium text-navy-900 text-sm">{product.name}</p>
                        <p className="text-slate-400 text-xs">{product.slug}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3.5 px-4 hidden md:table-cell">
                    <span className="text-sm text-slate-600">{getCategoryName(product.category_id || product.categoryId)}</span>
                  </td>
                  <td className="py-3.5 px-4 hidden lg:table-cell">
                    <span className="text-sm text-slate-600">{getBrandName(product.brand_id || product.brandId)}</span>
                  </td>
                  <td className="py-3.5 px-4">
                    <span className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full border ${
                      product.published
                        ? "bg-green-50 text-green-700 border-green-200"
                        : "bg-slate-100 text-slate-500 border-slate-200"
                    }`}>
                      <div className={`w-1.5 h-1.5 rounded-full ${product.published ? "bg-green-500" : "bg-slate-400"}`} />
                      {product.published ? "Published" : "Draft"}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 hidden sm:table-cell">
                    {product.featured ? (
                      <Star size={14} className="text-yellow-400 fill-yellow-400" />
                    ) : (
                      <Star size={14} className="text-slate-200" />
                    )}
                  </td>
                  <td className="py-3.5 px-4">
                    <div className="flex items-center justify-end gap-1.5">
                      <Link
                        to={`/equipment/${product.category_id || product.categoryId}/${product.slug}`}
                        target="_blank"
                        className="p-1.5 text-slate-400 hover:text-navy-900 hover:bg-slate-100 rounded-lg transition-colors"
                        title="View"
                      >
                        <Eye size={14} />
                      </Link>
                      <Link
                        to={`/admin/products/${product.id}`}
                        className="p-1.5 text-slate-400 hover:text-navy-900 hover:bg-slate-100 rounded-lg transition-colors"
                        title="Edit"
                      >
                        <Edit size={14} />
                      </Link>
                      <button
                        onClick={() => handleDelete(product.id)}
                        className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                        title="Delete"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16">
            <p className="text-slate-500 text-sm">No products found.</p>
          </div>
        )}
      </div>
    </AdminLayout>
  )
}
