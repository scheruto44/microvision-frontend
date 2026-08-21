import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import { ChevronRight, FileText, Download, BookOpen, Newspaper } from "lucide-react"
import { fetchResources } from "../api"

const TYPE_ICONS = {
  pdf: FileText,
  article: BookOpen,
  news: Newspaper,
}

export default function ResourcesPage() {
  const [activeType, setActiveType] = useState("all")
  const [resources, setResources] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchResources().then(r => {
      setResources(r)
      setLoading(false)
    }).catch(err => {
      console.error(err)
      setLoading(false)
    })
  }, [])

  if (loading) {
    return <div className="pt-16 min-h-screen flex items-center justify-center text-slate-500">Loading resources...</div>
  }

  const filtered = activeType === "all" ? resources : resources.filter((r) => r.type === activeType)

  return (
    <div className="pt-16 min-h-screen bg-white">
      <div className="bg-navy-900 py-20">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <nav className="flex items-center gap-2 text-slate-400 text-sm mb-6">
            <Link to="/" className="hover:text-white">Home</Link>
            <ChevronRight size={14} />
            <span className="text-white">Resources</span>
          </nav>
          <h1 className="text-5xl font-bold text-white mb-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            Resources & Documentation
          </h1>
          <p className="text-slate-300 text-lg max-w-2xl">
            Product guides, technical articles and documentation to support informed equipment decisions.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-12">
        <div className="flex gap-2 mb-10">
          {["all", "pdf", "article"].map((type) => (
            <button
              key={type}
              onClick={() => setActiveType(type)}
              className={`px-4 py-2 text-sm font-medium rounded-lg capitalize transition-colors ${activeType === type ? "bg-navy-900 text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"}`}
            >
              {type === "all" ? "All Resources" : type === "pdf" ? "Documents" : "Articles"}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((resource) => {
            const Icon = TYPE_ICONS[resource.type as keyof typeof TYPE_ICONS] || FileText
            return (
              <div key={resource.id} className="bg-white border border-slate-100 rounded-xl p-6 hover:shadow-md hover:border-slate-200 transition-all">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-10 h-10 bg-red-50 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Icon size={20} className="text-red-600" />
                  </div>
                  <div className="flex-1">
                    <span className="text-xs font-semibold text-red-600 uppercase tracking-wider">{resource.category}</span>
                    <h3 className="font-bold text-navy-900 mt-0.5 text-base leading-tight" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                      {resource.title}
                    </h3>
                  </div>
                </div>
                <p className="text-slate-500 text-sm leading-relaxed mb-5">{resource.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400 text-xs">{new Date(resource.date).toLocaleDateString("en-GB", { year: "numeric", month: "long" })}</span>
                  {resource.type === "pdf" ? (
                    <button className="flex items-center gap-1.5 bg-navy-900 hover:bg-navy-800 text-white text-xs font-medium px-3 py-2 rounded-lg transition-colors">
                      <Download size={13} />
                      Download
                    </button>
                  ) : (
                    <button className="flex items-center gap-1.5 border border-slate-200 hover:border-slate-300 text-slate-600 text-xs font-medium px-3 py-2 rounded-lg transition-colors">
                      Read More
                    </button>
                  )}
                </div>
              </div>
            )
          })}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16">
            <p className="text-slate-500">No resources found in this category.</p>
          </div>
        )}

        <div className="mt-16 border-2 border-dashed border-slate-200 rounded-2xl p-12 text-center">
          <div className="text-4xl mb-4">📚</div>
          <h3 className="text-navy-900 font-bold text-lg mb-2" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>More resources coming soon</h3>
          <p className="text-slate-500 text-sm max-w-md mx-auto">
            We are expanding our resource library. Contact us for specific technical documentation or product brochures.
          </p>
          <Link to="/contact" className="inline-block mt-5 bg-navy-900 hover:bg-navy-800 text-white font-semibold px-5 py-2.5 rounded-xl transition-colors text-sm">
            Contact Us
          </Link>
        </div>
      </div>
    </div>
  )
}
