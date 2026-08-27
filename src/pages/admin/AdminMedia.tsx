import { useState } from "react"
import { Upload, Search, Trash2, Copy, FileText, Image } from "lucide-react"
import AdminLayout from "../../components/AdminLayout"
import { getImageUrl } from "../../api"


export default function AdminMedia() {
  const [search, setSearch] = useState("")
  const [filter, setFilter] = useState("all")

  const filtered: any[] = []

  return (
    <AdminLayout
      title="Media Library"
      breadcrumbs={[{ label: "Media Library" }]}
      actions={
        <button className="flex items-center gap-2 bg-navy-900 hover:bg-navy-800 text-white text-sm font-semibold px-4 py-2.5 rounded-lg transition-colors">
          <Upload size={15} />
          Upload Files
        </button>
      }
    >
      {/* Upload zone */}
      <div className="border-2 border-dashed border-slate-200 hover:border-red-400 rounded-xl p-10 text-center mb-6 transition-colors cursor-pointer bg-white">
        <Upload size={28} className="text-slate-400 mx-auto mb-3" />
        <p className="text-navy-900 font-semibold">Drag & drop files here</p>
        <p className="text-slate-400 text-sm mt-1">PNG, JPG, PDF up to 20MB each</p>
      </div>

      {/* Controls */}
      <div className="flex flex-wrap items-center gap-3 mb-5">
        <div className="relative">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search files..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-8 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-red-500 bg-white w-56"
          />
        </div>
        <div className="flex gap-2">
          {["all", "image", "pdf"].map((t) => (
            <button
              key={t}
              onClick={() => setFilter(t)}
              className={`px-3 py-2 text-sm font-medium rounded-lg capitalize transition-colors ${filter === t ? "bg-navy-900 text-white" : "bg-white border border-slate-200 text-slate-600 hover:border-slate-300"}`}
            >
              {t === "all" ? "All Files" : t === "image" ? "Images" : "Documents"}
            </button>
          ))}
        </div>
        <p className="text-slate-500 text-sm ml-auto">{filtered.length} files</p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {filtered.map((file) => (
          <div key={file.id} className="group bg-white border border-slate-100 rounded-xl overflow-hidden hover:shadow-md hover:border-slate-200 transition-all">
            {file.type === "image" ? (
              <div className="aspect-square overflow-hidden bg-slate-100">
                <img src={getImageUrl(file.url)} alt={file.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
              </div>
            ) : (
              <div className="aspect-square bg-red-50 flex items-center justify-center">
                <FileText size={28} className="text-red-400" />
              </div>
            )}
            <div className="p-3">
              <p className="text-navy-900 text-xs font-medium truncate" title={file.name}>{file.name}</p>
              <p className="text-slate-400 text-[10px] mt-0.5">{file.size}</p>
              <div className="flex items-center gap-1 mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button className="p-1 text-slate-400 hover:text-red-600 rounded transition-colors" title="Copy URL">
                  <Copy size={12} />
                </button>
                <button className="p-1 text-slate-400 hover:text-red-500 rounded transition-colors" title="Delete">
                  <Trash2 size={12} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </AdminLayout>
  )
}
