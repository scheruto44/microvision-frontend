import { useState, useEffect } from "react"
import AdminLayout from "../../components/AdminLayout"
import { fetchQuoteRequests } from "../../api"

export default function AdminCustomers() {
  const [customers, setCustomers] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchQuoteRequests().then((quotes) => {
      // Extract unique customers based on email
      const unique = quotes.reduce((acc: any[], q: any) => {
        if (!acc.find(c => c.email === q.email)) {
          acc.push({
            id: q.id,
            name: q.name,
            organization: q.organization,
            email: q.email,
            phone: q.phone,
            location: q.location,
            quoteCount: 1,
            lastDate: q.date,
          })
        }
        return acc
      }, [])
      setCustomers(unique)
      setLoading(false)
    }).catch(console.error)
  }, [])

  return (
    <AdminLayout
      title="Customers"
      breadcrumbs={[{ label: "Customers" }]}
    >
      <div className="bg-white border border-slate-100 rounded-xl overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-100">
              <th className="text-left py-3 px-5 text-xs font-semibold text-slate-500 uppercase">Customer</th>
              <th className="text-left py-3 px-5 text-xs font-semibold text-slate-500 uppercase hidden md:table-cell">Contact</th>
              <th className="text-left py-3 px-5 text-xs font-semibold text-slate-500 uppercase hidden sm:table-cell">Location</th>
              <th className="text-left py-3 px-5 text-xs font-semibold text-slate-500 uppercase hidden lg:table-cell">Last Activity</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {loading ? (
              <tr><td colSpan={4} className="text-center py-10 text-slate-500">Loading customers...</td></tr>
            ) : customers.map((c) => (
              <tr key={c.id} className="hover:bg-slate-50 transition-colors">
                <td className="py-4 px-5">
                  <p className="font-medium text-navy-900 text-sm">{c.name}</p>
                  <p className="text-slate-400 text-xs">{c.organization}</p>
                </td>
                <td className="py-4 px-5 hidden md:table-cell">
                  <p className="text-sm text-slate-600">{c.email}</p>
                  <p className="text-xs text-slate-400">{c.phone}</p>
                </td>
                <td className="py-4 px-5 hidden sm:table-cell">
                  <span className="text-sm text-slate-600">{c.location}</span>
                </td>
                <td className="py-4 px-5 hidden lg:table-cell">
                  <span className="text-sm text-slate-500">{c.lastDate}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  )
}
