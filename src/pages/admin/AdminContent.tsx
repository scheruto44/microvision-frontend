import { useParams } from "react-router-dom"
import AdminLayout from "../../components/AdminLayout"

const SECTIONS: Record<string, { title: string; fields: { label: string; type: string; placeholder: string }[] }> = {
  homepage: {
    title: "Homepage Content",
    fields: [
      { label: "Hero Headline", type: "text", placeholder: "Advancing Healthcare Through Better Technology" },
      { label: "Hero Subtext", type: "textarea", placeholder: "Medical, laboratory and diagnostic equipment..." },
      { label: "Trust Stats", type: "text", placeholder: "10+ Years Experience" },
      { label: "CTA Button Text", type: "text", placeholder: "Explore Equipment" },
    ],
  },
  solutions: {
    title: "Solutions Page",
    fields: [
      { label: "Page Headline", type: "text", placeholder: "Healthcare Solutions Built Around Your Needs" },
      { label: "Page Subtitle", type: "textarea", placeholder: "Description..." },
    ],
  },
  industries: {
    title: "Industries Page",
    fields: [
      { label: "Page Headline", type: "text", placeholder: "Solutions for Every Healthcare Environment" },
      { label: "Page Subtitle", type: "textarea", placeholder: "Description..." },
    ],
  },
}

export default function AdminContent() {
  const { section } = useParams<{ section?: string }>()
  const config = section ? SECTIONS[section] : null

  if (!config) {
    return (
      <AdminLayout title="Content Management" breadcrumbs={[{ label: "Content" }]}>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {Object.entries(SECTIONS).map(([key, val]) => (
            <a
              key={key}
              href={`/admin/content/${key}`}
              className="bg-white border border-slate-100 rounded-xl p-6 hover:shadow-md hover:border-slate-200 transition-all"
            >
              <h3 className="font-bold text-navy-900 mb-2" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{val.title}</h3>
              <p className="text-slate-500 text-sm">{val.fields.length} editable fields</p>
            </a>
          ))}
        </div>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout
      title={config.title}
      breadcrumbs={[{ label: "Content", to: "/admin/content" }, { label: config.title }]}
    >
      <div className="max-w-2xl">
        <div className="bg-white border border-slate-100 rounded-xl p-6 space-y-5">
          {config.fields.map((field) => (
            <div key={field.label}>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">{field.label}</label>
              {field.type === "textarea" ? (
                <textarea
                  rows={3}
                  placeholder={field.placeholder}
                  className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-red-600/50 resize-none"
                />
              ) : (
                <input
                  type="text"
                  placeholder={field.placeholder}
                  className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-red-600/50"
                />
              )}
            </div>
          ))}
          <button className="bg-navy-900 hover:bg-navy-800 text-white font-semibold px-5 py-2.5 rounded-xl transition-colors text-sm">
            Save Changes
          </button>
        </div>
      </div>
    </AdminLayout>
  )
}
