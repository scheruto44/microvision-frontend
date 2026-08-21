import { useState, useEffect } from "react"
import { Plus, Edit, Trash2, X, FileText, BookOpen } from "lucide-react"
import AdminLayout from "../../components/AdminLayout"
import { fetchResources } from "../../api"

export default function AdminResources() {
  const [showForm, setShowForm] = useState(false)
  const [resources, setResources] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchResources().then((data) => {
      setResources(data)
      setLoading(false)
    }).catch(console.error)
  }, [])

  return (
    <AdminLayout
      title="Resources"
      breadcrumbs={[{ label: "Resources" }]}
      actions={
        <button
          onClick={() => setShowForm(true)}
          className="flex items-center gap-2 bg-navy-900 hover:bg-navy-800 text-white text-sm font-semibold px-4 py-2.5 rounded-lg transition-colors"
        >
          <Plus size={15} />
          Add Resource
        </button>
      }
    >
      {showForm && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md shadow-2xl">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-bold text-navy-900" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Add Resource</h2>
              <button onClick={() => setShowForm(false)} className="p-1.5 text-slate-400 hover:text-navy-900 rounded-lg"><X size={18} /></button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Title</label>
                <input type="text" className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-red-600/50" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Type</label>
                <select className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-red-500 bg-white">
                  <option>Article</option>
                  <option>PDF Document</option>
                  <option>User Manual</option>
                  <option>Brochure</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Description</label>
                <textarea rows={3} className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-red-600/50 resize-none" />
              </div>
              <div className="flex gap-3">
                <button onClick={() => setShowForm(false)} className="flex-1 bg-navy-900 text-white font-semibold py-3 rounded-xl hover:bg-navy-800 transition-colors">
                  Save Resource
                </button>
                <button onClick={() => setShowForm(false)} className="flex-1 border border-slate-200 text-slate-600 font-medium py-3 rounded-xl transition-colors">
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="space-y-3">
        {loading ? (
          <div className="text-center py-10 text-slate-500">Loading resources...</div>
        ) : resources.map((r) => {
          const Icon = r.type === "pdf" ? FileText : BookOpen
          return (
            <div key={r.id} className="bg-white border border-slate-100 rounded-xl p-5 flex items-start gap-4 hover:shadow-sm transition-all">
              <div className="w-10 h-10 bg-red-50 rounded-lg flex items-center justify-center flex-shrink-0">
                <Icon size={18} className="text-red-600" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-semibold text-navy-900 text-sm">{r.title}</p>
                    <p className="text-slate-500 text-xs mt-0.5">{r.category} · {new Date(r.date).toLocaleDateString("en-GB", { year: "numeric", month: "long" })}</p>
                  </div>
                  <span className={`text-xs font-medium px-2.5 py-1 rounded-full border flex-shrink-0 ${r.published ? "bg-green-50 text-green-700 border-green-200" : "bg-slate-100 text-slate-400 border-slate-200"}`}>
                    {r.published ? "Published" : "Draft"}
                  </span>
                </div>
                <p className="text-slate-500 text-xs mt-2 line-clamp-1">{r.description}</p>
              </div>
              <div className="flex items-center gap-1.5 flex-shrink-0">
                <button className="p-1.5 text-slate-400 hover:text-navy-900 hover:bg-slate-100 rounded-lg transition-colors"><Edit size={14} /></button>
                <button className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"><Trash2 size={14} /></button>
              </div>
            </div>
          )
        })}
      </div>
    </AdminLayout>
  )
}
