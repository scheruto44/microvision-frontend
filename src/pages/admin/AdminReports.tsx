import { useState, useEffect } from "react"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts"
import { FileText, TrendingUp, Users, ShoppingBag } from "lucide-react"
import AdminLayout from "../../components/AdminLayout"
import { fetchQuoteRequests, fetchProducts } from "../../api"

export default function AdminReports() {
  const [quotes, setQuotes] = useState<any[]>([])
  const [products, setProducts] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([fetchQuoteRequests(), fetchProducts()]).then(([q, p]) => {
      setQuotes(q)
      setProducts(p)
      setLoading(false)
    })
  }, [])

  if (loading) {
    return (
      <AdminLayout title="Reports & Analytics">
        <div className="flex justify-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-navy-900"></div>
        </div>
      </AdminLayout>
    )
  }

  // Calculate stats
  const totalQuotes = quotes.length
  const newQuotes = quotes.filter(q => q.status === "NEW").length
  const completedQuotes = quotes.filter(q => q.status === "COMPLETED" || q.status === "CLOSED").length

  // Process data for charts
  const statusData = [
    { name: 'New', value: quotes.filter(q => q.status === 'NEW').length, color: '#3B82F6' },
    { name: 'Contacted', value: quotes.filter(q => q.status === 'CONTACTED').length, color: '#F59E0B' },
    { name: 'Quoted', value: quotes.filter(q => q.status === 'QUOTED').length, color: '#8B5CF6' },
    { name: 'Completed', value: quotes.filter(q => q.status === 'COMPLETED' || q.status === 'CLOSED').length, color: '#10B981' }
  ].filter(d => d.value > 0)

  // Last 6 months trend
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  const trendData = []
  const today = new Date()
  for (let i = 5; i >= 0; i--) {
    const d = new Date(today.getFullYear(), today.getMonth() - i, 1)
    const monthName = months[d.getMonth()]
    const count = quotes.filter(q => {
      const qDate = new Date(q.date)
      return qDate.getMonth() === d.getMonth() && qDate.getFullYear() === d.getFullYear()
    }).length
    trendData.push({ month: monthName, requests: count })
  }

  return (
    <AdminLayout 
      title="Reports & Analytics"
      breadcrumbs={[{ label: "Reports" }]}
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-xl border border-slate-100 p-6 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center">
              <FileText size={24} />
            </div>
            <div>
              <p className="text-sm text-slate-500 font-medium">Total Quote Requests</p>
              <p className="text-2xl font-bold text-navy-900">{totalQuotes}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-slate-100 p-6 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-amber-50 text-amber-600 rounded-lg flex items-center justify-center">
              <TrendingUp size={24} />
            </div>
            <div>
              <p className="text-sm text-slate-500 font-medium">New / Pending Requests</p>
              <p className="text-2xl font-bold text-navy-900">{newQuotes}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-slate-100 p-6 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-green-50 text-green-600 rounded-lg flex items-center justify-center">
              <ShoppingBag size={24} />
            </div>
            <div>
              <p className="text-sm text-slate-500 font-medium">Completed Quotes</p>
              <p className="text-2xl font-bold text-navy-900">{completedQuotes}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Trend Chart */}
        <div className="bg-white rounded-xl border border-slate-100 p-6 shadow-sm">
          <h3 className="text-lg font-bold text-navy-900 mb-6" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            Quote Requests Trend (Last 6 Months)
          </h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#64748B', fontSize: 12 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748B', fontSize: 12 }} />
                <Tooltip 
                  cursor={{ fill: '#F1F5F9' }}
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="requests" fill="#234B8A" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Status Breakdown */}
        <div className="bg-white rounded-xl border border-slate-100 p-6 shadow-sm">
          <h3 className="text-lg font-bold text-navy-900 mb-6" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            Requests by Status
          </h3>
          <div className="h-72 flex items-center justify-center">
            {statusData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={statusData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {statusData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <p className="text-slate-400">No data available</p>
            )}
          </div>
          <div className="flex flex-wrap justify-center gap-4 mt-4">
            {statusData.map((item, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></span>
                <span className="text-sm text-slate-600">{item.name} ({item.value})</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AdminLayout>
  )
}
