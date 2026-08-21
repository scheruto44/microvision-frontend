import { useState, useEffect } from "react"
import { Plus, Edit, Trash2, X } from "lucide-react"
import AdminLayout from "../../components/AdminLayout"
import { fetchBrands, fetchProducts, createBrand, updateBrand, deleteBrand } from "../../api"

export default function AdminBrands() {
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ name: "", website: "", description: "", featured: false })
  const [editingId, setEditingId] = useState<string | null>(null)
  
  const [brands, setBrands] = useState<any[]>([])
  const [products, setProducts] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  const loadBrands = () => {
    setLoading(true)
    Promise.all([fetchBrands(), fetchProducts()]).then(([b, p]) => {
      setBrands(b)
      setProducts(p)
      setLoading(false)
    }).catch(err => {
      console.error(err)
      setLoading(false)
    })
  }

  useEffect(() => {
    loadBrands()
  }, [])

  const getCount = (id: string) => products.filter((p) => (p.brand_id || p.brandId) === id).length

  const handleEdit = (brand: any) => {
    setForm({ name: brand.name, website: brand.website || "", description: brand.description || "", featured: brand.featured || false })
    setEditingId(brand.id)
    setShowForm(true)
  }

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this brand?")) return
    try {
      await deleteBrand(id)
      loadBrands()
    } catch (err) {
      alert("Error deleting brand")
    }
  }

  const handleSubmit = async () => {
    try {
      if (editingId) {
        await updateBrand(editingId, form)
      } else {
        await createBrand(form)
      }
      setShowForm(false)
      loadBrands()
      setForm({ name: "", website: "", description: "", featured: false })
      setEditingId(null)
    } catch (err) {
      alert("Error saving brand")
    }
  }

  return (
    <AdminLayout
      title="Brands"
      breadcrumbs={[{ label: "Brands" }]}
      actions={
        <button
          onClick={() => {
            setForm({ name: "", website: "", description: "", featured: false })
            setEditingId(null)
            setShowForm(true)
          }}
          className="flex items-center gap-2 bg-navy-900 hover:bg-navy-800 text-white text-sm font-semibold px-4 py-2.5 rounded-lg transition-colors"
        >
          <Plus size={15} />
          Add Brand
        </button>
      }
    >
      {showForm && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md shadow-2xl">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-bold text-navy-900" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                {editingId ? "Edit Brand" : "Add Brand"}
              </h2>
              <button onClick={() => setShowForm(false)} className="p-1.5 text-slate-400 hover:text-navy-900 rounded-lg"><X size={18} /></button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Brand Name</label>
                <input type="text" placeholder="e.g. Qlabs" value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-red-600/50"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Website</label>
                <input type="text" placeholder="https://..." value={form.website}
                  onChange={(e) => setForm({ ...form, website: e.target.value })}
                  className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-red-600/50"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Description</label>
                <textarea rows={3} value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-red-600/50 resize-none"
                />
              </div>
              <div>
                <label className="flex items-center gap-2 text-sm text-slate-700">
                  <input type="checkbox" checked={form.featured}
                    onChange={(e) => setForm({ ...form, featured: e.target.checked })}
                    className="rounded border-slate-300 text-red-600 focus:ring-red-500"
                  />
                  Featured Brand
                </label>
              </div>
              <div className="flex gap-3">
                <button onClick={handleSubmit} className="flex-1 bg-navy-900 text-white font-semibold py-3 rounded-xl hover:bg-navy-800 transition-colors">
                  Save Brand
                </button>
                <button onClick={() => setShowForm(false)} className="flex-1 border border-slate-200 text-slate-600 font-medium py-3 rounded-xl transition-colors">
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="bg-white border border-slate-100 rounded-xl overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-100">
              <th className="text-left py-3 px-5 text-xs font-semibold text-slate-500 uppercase">Brand</th>
              <th className="text-left py-3 px-5 text-xs font-semibold text-slate-500 uppercase hidden md:table-cell">Description</th>
              <th className="text-left py-3 px-5 text-xs font-semibold text-slate-500 uppercase">Products</th>
              <th className="text-left py-3 px-5 text-xs font-semibold text-slate-500 uppercase">Featured</th>
              <th className="text-right py-3 px-5 text-xs font-semibold text-slate-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {loading ? (
              <tr><td colSpan={5} className="text-center py-10 text-slate-500">Loading brands...</td></tr>
            ) : brands.map((brand) => (
              <tr key={brand.id} className="hover:bg-slate-50 transition-colors">
                <td className="py-4 px-5">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-navy-900 rounded-lg flex items-center justify-center">
                      <span className="text-red-400 font-bold text-sm">{brand.name.slice(0, 2).toUpperCase()}</span>
                    </div>
                    <p className="font-semibold text-navy-900 text-sm">{brand.name}</p>
                  </div>
                </td>
                <td className="py-4 px-5 hidden md:table-cell">
                  <p className="text-slate-500 text-sm line-clamp-1 max-w-xs">{brand.description}</p>
                </td>
                <td className="py-4 px-5">
                  <span className="bg-red-50 text-red-600 text-xs font-medium px-2.5 py-1 rounded-full border border-red-200">
                    {getCount(brand.id)} products
                  </span>
                </td>
                <td className="py-4 px-5">
                  <span className={`text-xs font-medium px-2.5 py-1 rounded-full border ${brand.featured ? "bg-yellow-50 text-yellow-700 border-yellow-200" : "bg-slate-100 text-slate-400 border-slate-200"}`}>
                    {brand.featured ? "Featured" : "Standard"}
                  </span>
                </td>
                <td className="py-4 px-5">
                  <div className="flex items-center justify-end gap-1.5">
                    <button onClick={() => handleEdit(brand)} className="p-1.5 text-slate-400 hover:text-navy-900 hover:bg-slate-100 rounded-lg transition-colors">
                      <Edit size={14} />
                    </button>
                    <button onClick={() => handleDelete(brand.id)} className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors">
                      <Trash2 size={14} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  )
}
