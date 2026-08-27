import { useState, useEffect } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { Plus, Trash2, Upload, X } from "lucide-react"
import { useRef } from "react"
import AdminLayout from "../../components/AdminLayout"
import { fetchProduct, createProduct, updateProduct, fetchCategories, fetchBrands, uploadFile, getImageUrl } from "../../api"

export default function AdminProductForm() {
  const { productId } = useParams<{ productId: string }>()
  const navigate = useNavigate()
  const isEdit = !!productId && productId !== "new"

  const [loading, setLoading] = useState(true)
  const [categories, setCategories] = useState<any[]>([])
  const [brands, setBrands] = useState<any[]>([])

  const [form, setForm] = useState({
    name: "",
    slug: "",
    category_id: "",
    brand_id: "",
    short_description: "",
    description: "",
    featured: false,
    published: false,
    has_brochure: false,
    image: "",
    price: 0,
    inventory_quantity: 0,
  })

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

  const [features, setFeatures] = useState<string[]>([""])
  const [specs, setSpecs] = useState<{ key: string; value: string }[]>([{ key: "", value: "" }])
  const [applications, setApplications] = useState<string[]>([""])
  const [benefits, setBenefits] = useState<string[]>([""])

  useEffect(() => {
    Promise.all([fetchCategories(), fetchBrands()]).then(([c, b]) => {
      setCategories(c)
      setBrands(b)
      if (isEdit) {
        fetchProduct(productId!).then(p => {
          setForm({
            name: p.name,
            slug: p.slug || p.id,
            category_id: p.category_id || p.categoryId || "",
            brand_id: p.brand_id || p.brandId || "",
            short_description: p.short_description || p.shortDescription || "",
            description: p.description || "",
            featured: p.featured || false,
            published: p.published || false,
            has_brochure: p.has_brochure || p.hasBrochure || false,
            image: p.image || "",
            price: p.price || 0,
            inventory_quantity: p.inventory_quantity || 0,
          })
          
          if (p.features && p.features.length > 0) {
            setFeatures(p.features.map((f: any) => f.feature || f))
          }
          if (p.specifications && p.specifications.length > 0) {
            setSpecs(p.specifications.map((s: any) => ({ key: s.key, value: s.value })))
          }
          if (p.applications && p.applications.length > 0) {
            setApplications(p.applications.map((a: any) => a.application || a))
          }
          if (p.benefits && p.benefits.length > 0) {
            setBenefits(p.benefits.map((b: any) => b.benefit || b))
          }
          
          setLoading(false)
        })
      } else {
        setLoading(false)
      }
    }).catch(err => {
      console.error(err)
      setLoading(false)
    })
  }, [productId, isEdit])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const payload: any = { ...form };
      if (!payload.brand_id) payload.brand_id = null;
      if (!payload.category_id) payload.category_id = null;
      
      // Clean and map arrays
      payload.features = features.filter(f => f.trim() !== "").map(f => ({ feature: f }));
      payload.specifications = specs.filter(s => s.key.trim() !== "").map(s => ({ key: s.key, value: s.value }));
      payload.applications = applications.filter(a => a.trim() !== "").map(a => ({ application: a }));
      payload.benefits = benefits.filter(b => b.trim() !== "").map(b => ({ benefit: b }));

      if (isEdit) {
        await updateProduct(productId!, payload)
      } else {
        await createProduct(payload)
      }
      navigate("/admin/products")
    } catch (err) {
      alert("Error saving product")
    }
  }

  if (loading) return <AdminLayout title="Loading..."><div className="p-10 text-center text-slate-500">Loading form...</div></AdminLayout>

  return (
    <AdminLayout
      title={isEdit ? `Edit Product: ${form.name}` : "Add New Product"}
      breadcrumbs={[
        { label: "Products", to: "/admin/products" },
        { label: isEdit ? "Edit" : "Add New" },
      ]}
    >
      <form onSubmit={handleSubmit}>
        <div className="grid xl:grid-cols-3 gap-6">
          {/* Main form */}
          <div className="xl:col-span-2 space-y-5">
            {/* Basic Info */}
            <div className="bg-white border border-slate-100 rounded-xl p-6">
              <h2 className="font-bold text-navy-900 mb-5" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Basic Information</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Product Name *</label>
                  <input required type="text" value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value, slug: e.target.value.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "") })}
                    className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-red-600/50"
                    placeholder="e.g. Qlabs 3 Pro"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Slug</label>
                  <input type="text" value={form.slug}
                    onChange={(e) => setForm({ ...form, slug: e.target.value })}
                    className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-red-500 font-mono text-slate-600"
                  />
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Category *</label>
                    <select required value={form.category_id}
                      onChange={(e) => setForm({ ...form, category_id: e.target.value })}
                      className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-red-500 bg-white"
                    >
                      <option value="">Select category</option>
                      {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Brand</label>
                    <select value={form.brand_id}
                      onChange={(e) => setForm({ ...form, brand_id: e.target.value })}
                      className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-red-500 bg-white"
                    >
                      <option value="">Select brand</option>
                      {brands.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Short Description *</label>
                  <input required type="text" value={form.short_description}
                    onChange={(e) => setForm({ ...form, short_description: e.target.value })}
                    className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-red-600/50"
                    placeholder="One-line product description"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Full Description</label>
                  <textarea rows={5} value={form.description}
                    onChange={(e) => setForm({ ...form, description: e.target.value })}
                    className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-red-600/50 resize-none"
                    placeholder="Detailed product description..."
                  />
                </div>
              </div>
            </div>

            {/* Features */}
            <div className="bg-white border border-slate-100 rounded-xl p-6">
              <div className="flex items-center justify-between mb-5">
                <h2 className="font-bold text-navy-900" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Key Features</h2>
                <button type="button"
                  onClick={() => setFeatures([...features, ""])}
                  className="flex items-center gap-1.5 text-red-600 text-sm font-medium hover:text-navy-800"
                >
                  <Plus size={14} />
                  Add Feature
                </button>
              </div>
              <div className="space-y-2">
                {features.map((f, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <input type="text" value={f}
                      onChange={(e) => { const n = [...features]; n[i] = e.target.value; setFeatures(n) }}
                      placeholder="Feature description"
                      className="flex-1 border border-slate-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-red-600/50"
                    />
                    <button type="button"
                      onClick={() => setFeatures(features.filter((_, j) => j !== i))}
                      className="p-2 text-slate-400 hover:text-red-500 transition-colors"
                    >
                      <X size={14} />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Specifications */}
            <div className="bg-white border border-slate-100 rounded-xl p-6">
              <div className="flex items-center justify-between mb-5">
                <h2 className="font-bold text-navy-900" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Specifications</h2>
                <button type="button"
                  onClick={() => setSpecs([...specs, { key: "", value: "" }])}
                  className="flex items-center gap-1.5 text-red-600 text-sm font-medium hover:text-navy-800"
                >
                  <Plus size={14} />
                  Add Row
                </button>
              </div>
              <div className="space-y-2">
                {specs.map((spec, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <input type="text" value={spec.key}
                      onChange={(e) => { const n = [...specs]; n[i] = { ...n[i], key: e.target.value }; setSpecs(n) }}
                      placeholder="Specification name"
                      className="flex-1 border border-slate-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-red-600/50"
                    />
                    <input type="text" value={spec.value}
                      onChange={(e) => { const n = [...specs]; n[i] = { ...n[i], value: e.target.value }; setSpecs(n) }}
                      placeholder="Value"
                      className="flex-1 border border-slate-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-red-600/50"
                    />
                    <button type="button"
                      onClick={() => setSpecs(specs.filter((_, j) => j !== i))}
                      className="p-2 text-slate-400 hover:text-red-500 transition-colors"
                    >
                      <X size={14} />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Pricing & Inventory */}
            <div className="bg-white border border-slate-100 rounded-xl p-6">
              <h2 className="font-bold text-navy-900 mb-5" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Pricing & Inventory</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Price (KES)</label>
                  <input type="number" min="0" step="0.01" value={form.price}
                    onChange={(e) => setForm({ ...form, price: parseFloat(e.target.value) || 0 })}
                    className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-red-600/50"
                    placeholder="0.00"
                  />
                  <p className="text-xs text-slate-500 mt-1">Leave as 0 for "Price on request".</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Inventory Quantity</label>
                  <input type="number" min="0" step="1" value={form.inventory_quantity}
                    onChange={(e) => setForm({ ...form, inventory_quantity: parseInt(e.target.value) || 0 })}
                    className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-red-600/50"
                    placeholder="0"
                  />
                  <p className="text-xs text-slate-500 mt-1">Number of items in stock.</p>
                </div>
              </div>
            </div>

            {/* Applications */}
            <div className="bg-white border border-slate-100 rounded-xl p-6">
              <div className="flex items-center justify-between mb-5">
                <h2 className="font-bold text-navy-900" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Applications</h2>
                <button type="button"
                  onClick={() => setApplications([...applications, ""])}
                  className="flex items-center gap-1.5 text-red-600 text-sm font-medium hover:text-navy-800"
                >
                  <Plus size={14} />
                  Add Application
                </button>
              </div>
              <div className="space-y-2">
                {applications.map((app, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <input type="text" value={app}
                      onChange={(e) => { const n = [...applications]; n[i] = e.target.value; setApplications(n) }}
                      placeholder="e.g. Clinical Laboratories"
                      className="flex-1 border border-slate-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-red-600/50"
                    />
                    <button type="button"
                      onClick={() => setApplications(applications.filter((_, j) => j !== i))}
                      className="p-2 text-slate-400 hover:text-red-500 transition-colors"
                    >
                      <X size={14} />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Benefits */}
            <div className="bg-white border border-slate-100 rounded-xl p-6">
              <div className="flex items-center justify-between mb-5">
                <h2 className="font-bold text-navy-900" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Benefits</h2>
                <button type="button"
                  onClick={() => setBenefits([...benefits, ""])}
                  className="flex items-center gap-1.5 text-red-600 text-sm font-medium hover:text-navy-800"
                >
                  <Plus size={14} />
                  Add Benefit
                </button>
              </div>
              <div className="space-y-2">
                {benefits.map((ben, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <input type="text" value={ben}
                      onChange={(e) => { const n = [...benefits]; n[i] = e.target.value; setBenefits(n) }}
                      placeholder="e.g. High throughput and accuracy"
                      className="flex-1 border border-slate-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-red-600/50"
                    />
                    <button type="button"
                      onClick={() => setBenefits(benefits.filter((_, j) => j !== i))}
                      className="p-2 text-slate-400 hover:text-red-500 transition-colors"
                    >
                      <X size={14} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-5">
            {/* Status */}
            <div className="bg-white border border-slate-100 rounded-xl p-6">
              <h2 className="font-bold text-navy-900 mb-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Publication</h2>
              <div className="space-y-3">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input type="checkbox" checked={form.published}
                    onChange={(e) => setForm({ ...form, published: e.target.checked })}
                    className="w-4 h-4 rounded border-slate-300 text-red-600 focus:ring-red-500"
                  />
                  <div>
                    <p className="text-sm font-medium text-navy-900">Published</p>
                    <p className="text-xs text-slate-400">Visible on the public website</p>
                  </div>
                </label>
                <label className="flex items-center gap-3 cursor-pointer">
                  <input type="checkbox" checked={form.featured}
                    onChange={(e) => setForm({ ...form, featured: e.target.checked })}
                    className="w-4 h-4 rounded border-slate-300 text-red-600 focus:ring-red-500"
                  />
                  <div>
                    <p className="text-sm font-medium text-navy-900">Featured</p>
                    <p className="text-xs text-slate-400">Appears in featured sections</p>
                  </div>
                </label>
                <label className="flex items-center gap-3 cursor-pointer">
                  <input type="checkbox" checked={form.has_brochure}
                    onChange={(e) => setForm({ ...form, has_brochure: e.target.checked })}
                    className="w-4 h-4 rounded border-slate-300 text-red-600 focus:ring-red-500"
                  />
                  <div>
                    <p className="text-sm font-medium text-navy-900">Has Brochure</p>
                    <p className="text-xs text-slate-400">Show download button</p>
                  </div>
                </label>
              </div>
            </div>

            {/* Image Upload */}
            <div className="bg-white border border-slate-100 rounded-xl p-6">
              <h2 className="font-bold text-navy-900 mb-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Product Images</h2>
              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleImageUpload} 
                accept="image/*" 
                className="hidden" 
              />
              {form.image ? (
                <div className="relative rounded-xl overflow-hidden border border-slate-200 group">
                  <img src={getImageUrl(form.image)} alt="Product preview" className="w-full h-48 object-cover" />
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                    <button type="button" onClick={() => fileInputRef.current?.click()} className="p-2 bg-white rounded-lg text-navy-900 hover:bg-red-50">
                      <Upload size={16} />
                    </button>
                    <button type="button" onClick={() => setForm({ ...form, image: "" })} className="p-2 bg-white rounded-lg text-red-500 hover:bg-red-50">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ) : (
                <div 
                  onClick={() => fileInputRef.current?.click()}
                  className={`border-2 border-dashed border-slate-200 hover:border-red-400 rounded-xl p-8 text-center transition-colors cursor-pointer ${uploadingImage ? 'opacity-50 pointer-events-none' : ''}`}
                >
                  <Upload size={24} className="text-slate-400 mx-auto mb-3" />
                  <p className="text-sm font-medium text-navy-900">
                    {uploadingImage ? 'Uploading...' : 'Drag & drop or click to upload'}
                  </p>
                  <p className="text-xs text-slate-400 mt-1">PNG, JPG up to 10MB</p>
                </div>
              )}
            </div>

            {/* Actions */}
            <div className="space-y-3">
              <button
                type="submit"
                className="w-full bg-navy-900 hover:bg-navy-800 text-white font-semibold py-3 rounded-xl transition-colors"
              >
                {isEdit ? "Save Changes" : "Create Product"}
              </button>
              <button
                type="button"
                onClick={() => navigate("/admin/products")}
                className="w-full border border-slate-200 hover:border-slate-300 text-slate-600 font-medium py-3 rounded-xl transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      </form>
    </AdminLayout>
  )
}
