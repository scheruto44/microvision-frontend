import { useState, useEffect, useRef } from "react"
import { Plus, Edit, Trash2, Eye, X } from "lucide-react"
import AdminLayout from "../../components/AdminLayout"
import { fetchCategories, createCategory, updateCategory, deleteCategory, uploadFile, getImageUrl } from "../../api"

export default function AdminCategories() {
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ name: "", slug: "", description: "", image: "", featured: false })
  const [editingId, setEditingId] = useState<string | null>(null)
  const [categories, setCategories] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  const loadCategories = () => {
    setLoading(true)
    fetchCategories().then(c => {
      setCategories(c)
      setLoading(false)
    }).catch(err => {
      console.error(err)
      setLoading(false)
    })
  }

  useEffect(() => {
    loadCategories()
  }, [])

  const handleEdit = (cat: any) => {
    setForm({ name: cat.name, slug: cat.id, description: cat.description || "", image: cat.image || "", featured: cat.featured || false })
    setEditingId(cat.id)
    setShowForm(true)
  }

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this category?")) return
    try {
      await deleteCategory(id)
      loadCategories()
    } catch (err) {
      alert("Error deleting category")
    }
  }

  const [uploadingImage, setUploadingImage] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    
    setUploadingImage(true)
    try {
      const res = await uploadFile(file)
      setForm(prev => ({ ...prev, image: res.url }))
    } catch (err) {
      alert("Error uploading image")
    } finally {
      setUploadingImage(false)
    }
  }

  const handleSubmit = async () => {
    try {
      const data = {
        name: form.name,
        description: form.description,
        image: form.image || "https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&q=80&w=800",
        featured: form.featured,
      }
      if (editingId) {
        await updateCategory(editingId, data)
      } else {
        await createCategory({ ...data, id: form.slug })
      }
      setShowForm(false)
      loadCategories()
      setForm({ name: "", slug: "", description: "", image: "", featured: false })
      setEditingId(null)
    } catch (err) {
      alert("Error saving category")
    }
  }

  return (
    <AdminLayout
      title="Categories"
      breadcrumbs={[{ label: "Categories" }]}
      actions={
        <button
          onClick={() => {
            setForm({ name: "", slug: "", description: "", image: "", featured: false })
            setEditingId(null)
            setShowForm(true)
          }}
          className="flex items-center gap-2 bg-navy-900 hover:bg-navy-800 text-white text-sm font-semibold px-4 py-2.5 rounded-lg transition-colors"
        >
          <Plus size={15} />
          Add Category
        </button>
      }
    >
      {showForm && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md shadow-2xl">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-bold text-navy-900" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                {editingId ? "Edit Category" : "Add Category"}
              </h2>
              <button onClick={() => setShowForm(false)} className="p-1.5 text-slate-400 hover:text-navy-900 rounded-lg">
                <X size={18} />
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Category Name</label>
                <input type="text" value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value, slug: e.target.value.toLowerCase().replace(/\s+/g, "-") })}
                  className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-red-600/50"
                  placeholder="e.g. Chemistry Analyzers"
                />
              </div>
              {!editingId && (
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Slug</label>
                  <input type="text" value={form.slug}
                    onChange={(e) => setForm({ ...form, slug: e.target.value })}
                    className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm font-mono focus:outline-none focus:border-red-600/50"
                  />
                </div>
              )}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Category Image</label>
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  onChange={handleImageUpload} 
                  accept="image/*" 
                  className="hidden" 
                />
                {form.image ? (
                  <div className="relative rounded-xl overflow-hidden border border-slate-200 group h-32">
                    <img src={getImageUrl(form.image)} alt="Category preview" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                      <button type="button" onClick={() => fileInputRef.current?.click()} className="p-2 bg-white rounded-lg text-navy-900 hover:bg-red-50">
                        <Plus size={16} />
                      </button>
                      <button type="button" onClick={() => setForm({ ...form, image: "" })} className="p-2 bg-white rounded-lg text-red-500 hover:bg-red-50">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                ) : (
                  <div 
                    onClick={() => fileInputRef.current?.click()}
                    className={`border-2 border-dashed border-slate-200 hover:border-red-400 rounded-xl p-4 text-center transition-colors cursor-pointer ${uploadingImage ? 'opacity-50 pointer-events-none' : ''}`}
                  >
                    <p className="text-sm font-medium text-navy-900">
                      {uploadingImage ? 'Uploading...' : 'Click to upload image'}
                    </p>
                  </div>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Description</label>
                <textarea rows={3} value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-red-600/50 resize-none"
                />
              </div>
              <div>
                <label className="flex items-center gap-3 cursor-pointer">
                  <input type="checkbox" checked={form.featured}
                    onChange={(e) => setForm({ ...form, featured: e.target.checked })}
                    className="w-4 h-4 rounded border-slate-300 text-red-600 focus:ring-red-500"
                  />
                  <div>
                    <p className="text-sm font-medium text-navy-900">Featured Category</p>
                    <p className="text-xs text-slate-400">Display this category on the Home Page</p>
                  </div>
                </label>
              </div>
              <div className="flex gap-3 pt-2">
                <button
                  onClick={handleSubmit}
                  className="flex-1 bg-navy-900 hover:bg-navy-800 text-white font-semibold py-3 rounded-xl transition-colors"
                >
                  Save Category
                </button>
                <button
                  onClick={() => setShowForm(false)}
                  className="flex-1 border border-slate-200 text-slate-600 font-medium py-3 rounded-xl hover:border-slate-300 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {loading ? (
          <div className="col-span-full text-center py-10 text-slate-500">Loading categories...</div>
        ) : categories.map((cat) => (
          <div key={cat.id} className="bg-white border border-slate-100 rounded-xl overflow-hidden hover:shadow-md transition-all">
            <div className="aspect-video overflow-hidden bg-slate-100">
              <img src={getImageUrl(cat.image)} alt={cat.name} className="w-full h-full object-cover" />
            </div>
            <div className="p-4">
              <h3 className="font-bold text-navy-900 text-sm mb-1" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{cat.name}</h3>
              <p className="text-slate-500 text-xs mb-3 line-clamp-2">{cat.description}</p>
              <div className="flex items-center justify-between">
                <span className="text-xs text-red-600 font-medium">{cat.products ? cat.products.length : 0} products</span>
                <div className="flex items-center gap-1">
                  <button onClick={() => handleEdit(cat)} className="p-1.5 text-slate-400 hover:text-navy-900 hover:bg-slate-100 rounded-lg transition-colors">
                    <Edit size={13} />
                  </button>
                  <button onClick={() => handleDelete(cat.id)} className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors">
                    <Trash2 size={13} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </AdminLayout>
  )
}
