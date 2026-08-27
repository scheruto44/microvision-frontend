import { useState, useEffect, useRef } from "react"
import { Upload, Trash2 } from "lucide-react"
import AdminLayout from "../../components/AdminLayout"

import { fetchSettings, updateSetting, uploadFile, getImageUrl } from "../../api"

interface Setting {
  key: string
  value: string | null
  label: string | null
}

const IMAGE_SETTINGS = ["hero_image", "why_us_image"]

export default function AdminSettings() {
  const [settings, setSettings] = useState<Setting[]>([])
  const [loadingSettings, setLoadingSettings] = useState(true)
  const [uploading, setUploading] = useState<string | null>(null)
  const fileInputRefs = useRef<Record<string, HTMLInputElement | null>>({})

  useEffect(() => {
    fetchSettings()
      .then((data: Setting[]) => {
        setSettings(data)
        setLoadingSettings(false)
      })
      .catch((err) => {
        console.error(err)
        setLoadingSettings(false)
      })
  }, [])

  const handleImageUpload = async (key: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setUploading(key)
    try {
      const res = await uploadFile(file)
      setSettings((prev) =>
        prev.map((s) => (s.key === key ? { ...s, value: res.url } : s))
      )
      await updateSetting(key, res.url)
    } catch (err) {
      alert("Error uploading image")
    } finally {
      setUploading(null)
    }
  }

  const handleClearImage = async (key: string) => {
    try {
      await updateSetting(key, "")
      setSettings((prev) =>
        prev.map((s) => (s.key === key ? { ...s, value: "" } : s))
      )
    } catch (err) {
      alert("Error clearing image")
    }
  }

  const imageSettings = settings.filter((s) => IMAGE_SETTINGS.includes(s.key))

  return (
    <AdminLayout
      title="Settings"
      breadcrumbs={[{ label: "Settings" }]}
    >
      <div className="max-w-2xl space-y-6">
        {/* Homepage Images */}
        <div className="bg-white border border-slate-100 rounded-xl p-6">
          <h2 className="font-bold text-navy-900 mb-2" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Homepage Images</h2>
          <p className="text-slate-500 text-sm mb-6">Upload or change the images displayed on the public homepage.</p>

          {loadingSettings ? (
            <div className="text-center py-6 text-slate-400 text-sm">Loading image settings...</div>
          ) : (
            <div className="space-y-6">
              {imageSettings.map((setting) => (
                <div key={setting.key}>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    {setting.label || setting.key}
                  </label>
                  <input
                    type="file"
                    ref={(el) => { fileInputRefs.current[setting.key] = el }}
                    onChange={(e) => handleImageUpload(setting.key, e)}
                    accept="image/*"
                    className="hidden"
                  />
                  {setting.value ? (
                    <div className="relative rounded-xl overflow-hidden border border-slate-200 group h-48">
                      <img
                        src={getImageUrl(setting.value)}
                        alt={setting.label || setting.key}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                        <button
                          type="button"
                          onClick={() => fileInputRefs.current[setting.key]?.click()}
                          className="p-3 bg-white rounded-lg text-navy-900 hover:bg-red-50 transition-colors"
                        >
                          <Upload size={18} />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleClearImage(setting.key)}
                          className="p-3 bg-white rounded-lg text-red-500 hover:bg-red-50 transition-colors"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                      {uploading === setting.key && (
                        <div className="absolute inset-0 bg-white/70 flex items-center justify-center">
                          <p className="text-sm font-medium text-navy-900">Uploading...</p>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div
                      onClick={() => fileInputRefs.current[setting.key]?.click()}
                      className={`border-2 border-dashed border-slate-200 hover:border-red-400 rounded-xl p-8 text-center transition-colors cursor-pointer ${
                        uploading === setting.key ? "opacity-50 pointer-events-none" : ""
                      }`}
                    >
                      <Upload size={24} className="text-slate-400 mx-auto mb-3" />
                      <p className="text-sm font-medium text-navy-900">
                        {uploading === setting.key ? "Uploading..." : "Click to upload image"}
                      </p>
                      <p className="text-xs text-slate-400 mt-1">PNG, JPG up to 10MB</p>
                    </div>
                  )}
                  <p className="text-xs text-slate-400 mt-2">
                    Key: <code className="bg-slate-100 px-1.5 py-0.5 rounded text-slate-600">{setting.key}</code>
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Company Information */}
        <div className="bg-white border border-slate-100 rounded-xl p-6">
          <h2 className="font-bold text-navy-900 mb-5" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Company Information</h2>
          <div className="space-y-4">
            {[
              { label: "Company Name", value: "Microvision Enterprises" },
              { label: "Phone", value: "+254 700 000 000" },
              { label: "Email", value: "info@microvision.co.ke" },
              { label: "WhatsApp Number", value: "254700000000" },
              { label: "Location", value: "Nairobi, Kenya" },
              { label: "Business Hours", value: "Mon - Fri, 8:00 AM - 5:00 PM" },
            ].map(({ label, value }) => (
              <div key={label}>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">{label}</label>
                <input
                  type="text"
                  defaultValue={value}
                  className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-red-600/50"
                />
              </div>
            ))}
          </div>
          <button className="mt-5 bg-navy-900 hover:bg-navy-800 text-white font-semibold px-5 py-2.5 rounded-xl transition-colors text-sm">
            Save Changes
          </button>
        </div>

        <div className="bg-white border border-slate-100 rounded-xl p-6">
          <h2 className="font-bold text-navy-900 mb-5" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>SEO Defaults</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Default SEO Title</label>
              <input type="text" defaultValue="Microvision Enterprises | Medical & Laboratory Equipment - Kenya"
                className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-red-600/50"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Default Meta Description</label>
              <textarea rows={3} defaultValue="Microvision Enterprises provides medical, laboratory and diagnostic equipment to healthcare institutions across Kenya. Request a quote today."
                className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-red-600/50 resize-none"
              />
            </div>
          </div>
          <button className="mt-5 bg-navy-900 hover:bg-navy-800 text-white font-semibold px-5 py-2.5 rounded-xl transition-colors text-sm">
            Save SEO Settings
          </button>
        </div>

        <div className="bg-red-50/50 border border-red-100/60 rounded-xl p-6">
          <h2 className="font-bold text-red-700 mb-2" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Danger Zone</h2>
          <p className="text-red-600 text-sm mb-4">These actions are irreversible. Proceed with caution.</p>
          <button className="border border-red-300 text-red-600 hover:bg-red-100 font-medium px-4 py-2.5 rounded-xl transition-colors text-sm">
            Reset to Default Settings
          </button>
        </div>
      </div>
    </AdminLayout>
  )
}
