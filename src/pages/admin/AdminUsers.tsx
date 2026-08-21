import { useState, useEffect } from "react"
import { Plus, Edit, Trash2, X } from "lucide-react"
import AdminLayout from "../../components/AdminLayout"
import { fetchUsers, createUser, updateUser, deleteUser } from "../../api"

const ROLES = ["Super Admin", "Catalogue Manager", "Content Manager", "Sales Manager", "Editor", "admin"]

const ROLE_COLORS: Record<string, string> = {
  "Super Admin": "bg-purple-100 text-purple-700 border-purple-200",
  "Catalogue Manager": "bg-blue-100 text-blue-700 border-blue-200",
  "Content Manager": "bg-red-100 text-red-700 border-red-200",
  "Sales Manager": "bg-green-100 text-green-700 border-green-200",
  "Editor": "bg-orange-100 text-orange-700 border-orange-200",
  "admin": "bg-purple-100 text-purple-700 border-purple-200",
}

const ROLE_PERMISSIONS: Record<string, string[]> = {
  "Super Admin": ["Everything - full system access"],
  "admin": ["Everything - full system access"],
  "Catalogue Manager": ["Products", "Categories", "Brands", "Media Library"],
  "Content Manager": ["Homepage CMS", "Solutions", "Industries", "Resources", "Case Studies"],
  "Sales Manager": ["Quote Requests", "Customers", "Sales notes"],
  "Editor": ["Content editing without system settings"],
}

export default function AdminUsers() {
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ name: "", email: "", role: "", password: "", is_active: true })
  const [editingId, setEditingId] = useState<string | null>(null)
  
  const [users, setUsers] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  const loadUsers = () => {
    setLoading(true)
    fetchUsers().then(u => {
      setUsers(u)
      setLoading(false)
    }).catch(err => {
      console.error(err)
      setLoading(false)
    })
  }

  useEffect(() => {
    loadUsers()
  }, [])

  const handleEdit = (user: any) => {
    setForm({ name: user.name, email: user.email, role: user.role, password: "", is_active: user.is_active })
    setEditingId(user.id)
    setShowForm(true)
  }

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this user?")) return
    try {
      await deleteUser(id)
      loadUsers()
    } catch (err) {
      alert("Error deleting user")
    }
  }

  const handleSubmit = async () => {
    if (!form.name || !form.email || !form.role || (!editingId && !form.password)) {
      alert("Please fill all required fields")
      return
    }
    
    try {
      if (editingId) {
        await updateUser(editingId, { 
          name: form.name, 
          email: form.email, 
          role: form.role,
          is_active: form.is_active,
          ...(form.password ? { password: form.password } : {})
        })
      } else {
        await createUser(form)
      }
      setShowForm(false)
      loadUsers()
      setForm({ name: "", email: "", role: "", password: "", is_active: true })
      setEditingId(null)
    } catch (err: any) {
      alert(err.message || "Error saving user")
    }
  }

  return (
    <AdminLayout
      title="User Management"
      breadcrumbs={[{ label: "Users" }]}
      actions={
        <button
          onClick={() => {
            setForm({ name: "", email: "", role: "", password: "", is_active: true })
            setEditingId(null)
            setShowForm(true)
          }}
          className="flex items-center gap-2 bg-navy-900 hover:bg-navy-800 text-white text-sm font-semibold px-4 py-2.5 rounded-lg transition-colors"
        >
          <Plus size={15} />
          Add User
        </button>
      }
    >
      {showForm && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md shadow-2xl">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-bold text-navy-900" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                {editingId ? "Edit User" : "Add Admin User"}
              </h2>
              <button onClick={() => setShowForm(false)} className="p-1.5 text-slate-400 hover:text-navy-900 rounded-lg"><X size={18} /></button>
            </div>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Full Name *</label>
                  <input type="text" value={form.name} onChange={(e) => setForm({...form, name: e.target.value})} className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-red-600/50" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Role *</label>
                  <select value={form.role} onChange={(e) => setForm({...form, role: e.target.value})}
                    className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-red-500 bg-white"
                  >
                    <option value="">Select role</option>
                    {ROLES.map((r) => <option key={r} value={r}>{r}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Email *</label>
                <input type="email" value={form.email} onChange={(e) => setForm({...form, email: e.target.value})} className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-red-600/50" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Password {editingId ? "(leave blank to keep current)" : "*"}</label>
                <input type="password" value={form.password} onChange={(e) => setForm({...form, password: e.target.value})} className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-red-600/50" />
              </div>
              {form.role && ROLE_PERMISSIONS[form.role] && (
                <div className="bg-slate-50 rounded-xl p-4">
                  <p className="text-xs font-semibold text-slate-500 uppercase mb-2">Permissions for {form.role}</p>
                  <ul className="space-y-1">
                    {ROLE_PERMISSIONS[form.role].map((p) => (
                      <li key={p} className="text-xs text-slate-600 flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-red-500 rounded-full" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              <div className="flex gap-3">
                <button onClick={handleSubmit} className="flex-1 bg-navy-900 text-white font-semibold py-3 rounded-xl hover:bg-navy-800 transition-colors">
                  Save User
                </button>
                <button onClick={() => setShowForm(false)} className="flex-1 border border-slate-200 text-slate-600 font-medium py-3 rounded-xl transition-colors">
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Users table */}
        <div className="lg:col-span-2 bg-white border border-slate-100 rounded-xl overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                <th className="text-left py-3 px-5 text-xs font-semibold text-slate-500 uppercase">User</th>
                <th className="text-left py-3 px-5 text-xs font-semibold text-slate-500 uppercase hidden sm:table-cell">Role</th>
                <th className="text-left py-3 px-5 text-xs font-semibold text-slate-500 uppercase hidden md:table-cell">Status</th>
                <th className="text-left py-3 px-5 text-xs font-semibold text-slate-500 uppercase hidden lg:table-cell">Joined</th>
                <th className="text-right py-3 px-5 text-xs font-semibold text-slate-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {loading ? (
                <tr><td colSpan={5} className="text-center py-10 text-slate-500">Loading users...</td></tr>
              ) : users.map((user) => (
                <tr key={user.id} className="hover:bg-slate-50 transition-colors">
                  <td className="py-4 px-5">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 bg-navy-900 rounded-full flex items-center justify-center">
                        <span className="text-white/60 text-xs font-bold">
                          {user.name?.split(" ").map((n: string) => n[0]).join("").slice(0, 2).toUpperCase() || "U"}
                        </span>
                      </div>
                      <div>
                        <p className="font-medium text-navy-900 text-sm">{user.name}</p>
                        <p className="text-slate-400 text-xs">{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-5 hidden sm:table-cell">
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${ROLE_COLORS[user.role] || "bg-slate-100 text-slate-600 border-slate-200"}`}>
                      {user.role}
                    </span>
                  </td>
                  <td className="py-4 px-5 hidden md:table-cell">
                    <span className={`inline-flex items-center gap-1.5 text-xs font-medium ${user.is_active ? 'text-green-700' : 'text-slate-500'}`}>
                      <div className={`w-1.5 h-1.5 rounded-full ${user.is_active ? 'bg-green-500' : 'bg-slate-400'}`} />
                      {user.is_active ? "Active" : "Inactive"}
                    </span>
                  </td>
                  <td className="py-4 px-5 hidden lg:table-cell">
                    <span className="text-sm text-slate-500">{new Date(user.created_at).toLocaleDateString()}</span>
                  </td>
                  <td className="py-4 px-5">
                    <div className="flex items-center justify-end gap-1.5">
                      <button onClick={() => handleEdit(user)} className="p-1.5 text-slate-400 hover:text-navy-900 hover:bg-slate-100 rounded-lg transition-colors">
                        <Edit size={14} />
                      </button>
                      <button onClick={() => handleDelete(user.id)} className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors">
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Role permissions reference */}
        <div className="lg:col-span-2 grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          {Object.entries(ROLE_PERMISSIONS).map(([role, perms]) => (
            <div key={role} className="bg-white border border-slate-100 rounded-xl p-4">
              <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${ROLE_COLORS[role] || ""} mb-3 inline-block`}>
                {role}
              </span>
              <ul className="space-y-1.5">
                {perms.map((p) => (
                  <li key={p} className="text-xs text-slate-600 flex items-start gap-2">
                    <div className="w-1.5 h-1.5 bg-red-400 rounded-full mt-1.5 flex-shrink-0" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </AdminLayout>
  )
}
