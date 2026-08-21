import { CheckCircle } from "lucide-react"
import AdminLayout from "../../components/AdminLayout"


export default function AdminActivity() {
  return (
    <AdminLayout
      title="Activity Logs"
      breadcrumbs={[{ label: "Activity Logs" }]}
    >
      <div className="bg-white border border-slate-100 rounded-xl overflow-hidden">
        <div className="p-5 border-b border-slate-100 flex items-center justify-between">
          <p className="text-sm text-slate-500">0 recent actions</p>
        </div>
        <div className="divide-y divide-slate-50">
          <div className="p-10 text-center text-slate-400 text-sm">
            Activity logging is currently not available.
          </div>
        </div>
      </div>
    </AdminLayout>
  )
}
