import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import { Package, Tag, Building, Quote, TrendingUp, Clock, CheckCircle, ArrowRight, AlertCircle } from "lucide-react"
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import AdminLayout from "../../components/AdminLayout"
import { fetchQuoteRequests, fetchProducts, fetchCategories, fetchBrands, fetchResources } from "../../api"

const QUOTE_TREND = [
  { month: "Feb", quotes: 8 },
  { month: "Mar", quotes: 12 },
  { month: "Apr", quotes: 10 },
  { month: "May", quotes: 15 },
  { month: "Jun", quotes: 18 },
  { month: "Jul", quotes: 23 },
]

const CATEGORY_DATA = [
  { name: "Chemistry", requests: 18 },
  { name: "Hematology", requests: 14 },
  { name: "Immuno", requests: 11 },
  { name: "Urine", requests: 8 },
  { name: "Coag", requests: 6 },
]

const STATUS_COLORS: Record<string, string> = {
  "NEW": "bg-blue-100 text-blue-700 border-blue-200",
  "CONTACTED": "bg-yellow-100 text-yellow-700 border-yellow-200",
  "QUOTATION SENT": "bg-purple-100 text-purple-700 border-purple-200",
  "NEGOTIATION": "bg-orange-100 text-orange-700 border-orange-200",
  "WON": "bg-green-100 text-green-700 border-green-200",
  "CLOSED": "bg-slate-100 text-slate-600 border-slate-200",
}

export default function AdminDashboard() {
  const [quotes, setQuotes] = useState<any[]>([])
  const [products, setProducts] = useState<any[]>([])
  const [categories, setCategories] = useState<any[]>([])
  const [brands, setBrands] = useState<any[]>([])
  const [resources, setResources] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([
      fetchQuoteRequests(),
      fetchProducts(),
      fetchCategories(),
      fetchBrands(),
      fetchResources()
    ]).then(([q, p, c, b, r]) => {
      setQuotes(q)
      setProducts(p)
      setCategories(c)
      setBrands(b)
      setResources(r)
      setLoading(false)
    }).catch(console.error)
  }, [])

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-navy-900"></div>
        </div>
      </AdminLayout>
    )
  }

  const recentQuotes = quotes.slice(0, 5)
  
  const ADMIN_STATS = {
    totalProducts: products.length,
    publishedProducts: products.filter(p => p.published).length,
    quoteRequests: quotes.length,
    newQuotesThisMonth: quotes.filter(q => q.status === 'NEW').length,
    totalCategories: categories.length,
    totalBrands: brands.length,
    conversionRate: quotes.length > 0 ? Math.round((quotes.filter(q => q.status === 'WON').length / quotes.length) * 100) + '%' : '0%',
    totalResources: resources.length
  }

  return (
    <AdminLayout>
      {/* Header */}
      <div className="mb-8">
        <p className="text-slate-500 text-sm">Welcome back</p>
        <h1 className="text-2xl font-bold text-navy-900" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
          Good morning, Admin 👋
        </h1>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4 mb-8">
        {[
          { icon: Package, label: "Total Products", value: ADMIN_STATS.totalProducts, sub: `${ADMIN_STATS.publishedProducts} published`, color: "text-red-600", bg: "bg-red-50", to: "/admin/products" },
          { icon: Quote, label: "Quote Requests", value: ADMIN_STATS.quoteRequests, sub: `${ADMIN_STATS.newQuotesThisMonth} this month`, color: "text-blue-600", bg: "bg-blue-50", to: "/admin/quotes" },
          { icon: Tag, label: "Categories", value: ADMIN_STATS.totalCategories, sub: "Active", color: "text-purple-600", bg: "bg-purple-50", to: "/admin/categories" },
          { icon: Building, label: "Brands", value: ADMIN_STATS.totalBrands, sub: "Partners", color: "text-orange-600", bg: "bg-orange-50", to: "/admin/brands" },
          { icon: TrendingUp, label: "Conversion", value: ADMIN_STATS.conversionRate, sub: "Quote to sale", color: "text-green-600", bg: "bg-green-50", to: "/admin/quotes" },
          { icon: Package, label: "Resources", value: ADMIN_STATS.totalResources, sub: "Published", color: "text-slate-600", bg: "bg-slate-100", to: "/admin/resources" },
        ].map(({ icon: Icon, label, value, sub, color, bg, to }) => (
          <Link
            key={label}
            to={to}
            className="bg-white border border-slate-100 rounded-xl p-5 hover:shadow-md hover:border-slate-200 transition-all"
          >
            <div className={`w-9 h-9 ${bg} rounded-lg flex items-center justify-center mb-3`}>
              <Icon size={18} className={color} />
            </div>
            <div className="text-2xl font-bold text-navy-900 mb-0.5" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{value}</div>
            <div className="text-xs font-medium text-navy-900">{label}</div>
            <div className="text-xs text-slate-400 mt-0.5">{sub}</div>
          </Link>
        ))}
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-6 mb-8">
        <div className="bg-white border border-slate-100 rounded-xl p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-bold text-navy-900" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Quote Request Trends</h2>
            <span className="text-xs text-slate-500">Last 6 months</span>
          </div>
          <ResponsiveContainer width="100%" height={180}>
            <AreaChart data={QUOTE_TREND}>
              <defs>
                <linearGradient id="quoteGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#0DAFA5" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#0DAFA5" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: "8px", border: "1px solid #E2E8F0", fontSize: "12px" }} />
              <Area type="monotone" dataKey="quotes" stroke="#0DAFA5" strokeWidth={2} fill="url(#quoteGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white border border-slate-100 rounded-xl p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-bold text-navy-900" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Top Categories by Requests</h2>
            <span className="text-xs text-slate-500">Current period</span>
          </div>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={CATEGORY_DATA} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" horizontal={false} />
              <XAxis type="number" tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
              <YAxis type="category" dataKey="name" tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} width={60} />
              <Tooltip contentStyle={{ borderRadius: "8px", border: "1px solid #E2E8F0", fontSize: "12px" }} />
              <Bar dataKey="requests" fill="#0B1F3A" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Quotes & Activity */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Recent Quotes */}
        <div className="bg-white border border-slate-100 rounded-xl overflow-hidden">
          <div className="flex items-center justify-between p-5 border-b border-slate-100">
            <h2 className="font-bold text-navy-900" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Recent Quote Requests</h2>
            <Link to="/admin/quotes" className="text-red-600 text-xs font-medium hover:text-navy-800">View all</Link>
          </div>
          <div className="divide-y divide-slate-50">
            {recentQuotes.map((q) => (
              <Link
                key={q.id}
                to="/admin/quotes"
                className="flex items-center gap-4 px-5 py-3.5 hover:bg-slate-50 transition-colors"
              >
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-navy-900 text-sm">{q.name}</p>
                  <p className="text-slate-400 text-xs truncate">{q.organization} · {q.product}</p>
                </div>
                <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${STATUS_COLORS[q.status] || "bg-slate-100 text-slate-600"}`}>
                  {q.status}
                </span>
              </Link>
            ))}
          </div>
          <div className="p-4 border-t border-slate-50">
            <Link to="/admin/quotes" className="flex items-center justify-center gap-1.5 text-sm text-slate-500 hover:text-navy-900 transition-colors">
              View all quote requests <ArrowRight size={14} />
            </Link>
          </div>
        </div>

        {/* Activity Log */}
        <div className="bg-white border border-slate-100 rounded-xl overflow-hidden">
          <div className="flex items-center justify-between p-5 border-b border-slate-100">
            <h2 className="font-bold text-navy-900" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Recent Activity</h2>
            <Link to="/admin/activity" className="text-red-600 text-xs font-medium hover:text-navy-800">View all</Link>
          </div>
          <div className="divide-y divide-slate-50">
            {recentQuotes.map((q) => (
              <div key={q.id} className="flex items-start gap-3 px-5 py-3.5">
                <div className="w-7 h-7 bg-slate-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <CheckCircle size={13} className="text-red-500" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-navy-900">
                    <span className="font-medium">System</span>
                    {" "}
                    <span className="text-slate-500">received a new quote request from</span>
                    {" "}
                    <span className="font-medium">{q.name}</span>
                  </p>
                  <p className="text-slate-400 text-xs mt-0.5">{q.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AdminLayout>
  )
}
