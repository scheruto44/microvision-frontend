import { useState, useEffect } from "react"
import { Link, useLocation, useNavigate } from "react-router-dom"
import {
  LayoutDashboard, Package, Tag, Building, Quote, Users, Image, Settings,
  Activity, ChevronLeft, ChevronRight, Bell, Search, LogOut, Menu, X,
  Globe, FileText, Layers, BookOpen, Home,
} from "lucide-react"
import { fetchQuoteRequests } from "../api"

const SIDEBAR_SECTIONS = [
  {
    label: null,
    items: [
      { icon: LayoutDashboard, label: "Overview", to: "/admin" },
      { icon: Activity, label: "Reports", to: "/admin/reports" },
    ],
  },
  {
    label: "Catalogue",
    items: [
      { icon: Package, label: "Products", to: "/admin/products" },
      { icon: Tag, label: "Categories", to: "/admin/categories" },
      { icon: Building, label: "Brands", to: "/admin/brands" },
    ],
  },
  {
    label: "Content",
    items: [
      { icon: Home, label: "Homepage", to: "/admin/content/homepage" },
      { icon: Globe, label: "Solutions", to: "/admin/content/solutions" },
      { icon: Layers, label: "Industries", to: "/admin/content/industries" },

      { icon: FileText, label: "Resources", to: "/admin/resources" },
    ],
  },
  {
    label: "Customers",
    items: [
      { icon: Quote, label: "Quote Requests", to: "/admin/quotes" },
      { icon: Users, label: "Customers", to: "/admin/customers" },
    ],
  },
  {
    label: "Media",
    items: [
      { icon: Image, label: "Media Library", to: "/admin/media" },
    ],
  },
  {
    label: "System",
    items: [
      { icon: Users, label: "Users", to: "/admin/users" },
      { icon: Settings, label: "Settings", to: "/admin/settings" },
      { icon: Activity, label: "Activity Logs", to: "/admin/activity" },
    ],
  },
]

interface AdminLayoutProps {
  children: React.ReactNode
  title?: string
  actions?: React.ReactNode
  breadcrumbs?: { label: string; to?: string }[]
}

export default function AdminLayout({ children, title, actions, breadcrumbs }: AdminLayoutProps) {
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [newQuotesCount, setNewQuotesCount] = useState(0)
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    fetchQuoteRequests().then((data) => {
      setNewQuotesCount(data.filter((q: any) => q.status === "NEW").length)
    }).catch(console.error)
  }, [])

  const isActive = (to: string) => to === "/admin" ? location.pathname === "/admin" : location.pathname.startsWith(to)

  const Sidebar = ({ mobile = false }: { mobile?: boolean }) => (
    <div className={`flex flex-col h-full ${mobile ? "w-64" : collapsed ? "w-16" : "w-60"} transition-all duration-200`}>
      {/* Logo */}
      <div className="flex items-center justify-center gap-3 px-4 py-4 border-b border-slate-100">
        <img src="/image.png" alt="Microvision Enterprises" className="h-10 w-auto flex-shrink-0" />
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-4 px-2">
        {SIDEBAR_SECTIONS.map((section, si) => (
          <div key={si} className="mb-4">
            {section.label && (!collapsed || mobile) && (
              <p className="text-slate-400 text-[10px] font-semibold uppercase tracking-widest px-2 mb-1.5">{section.label}</p>
            )}
            {section.items.map(({ icon: Icon, label, to }) => {
              const active = isActive(to)
              return (
                <Link
                  key={to}
                  to={to}
                  className={`flex items-center gap-2.5 px-2.5 py-2 rounded-lg mb-0.5 text-sm transition-all ${
                    active
                      ? "bg-navy-900 text-white"
                      : "text-slate-600 hover:bg-slate-100 hover:text-navy-900"
                  } ${collapsed && !mobile ? "justify-center" : ""}`}
                  title={collapsed && !mobile ? label : undefined}
                >
                  <Icon size={16} className={active ? "text-white/70" : ""} />
                  {(!collapsed || mobile) && <span className="font-medium">{label}</span>}
                </Link>
              )
            })}
          </div>
        ))}
      </nav>

      {/* Footer */}
      <div className="border-t border-slate-100 p-3">
        <button
          onClick={() => navigate("/admin/login")}
          className={`flex items-center gap-2.5 w-full px-2.5 py-2 text-slate-500 hover:text-red-500 hover:bg-red-50 rounded-lg text-sm transition-colors ${collapsed && !mobile ? "justify-center" : ""}`}
        >
          <LogOut size={15} />
          {(!collapsed || mobile) && <span>Sign Out</span>}
        </button>
      </div>
    </div>
  )

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      {/* Desktop sidebar */}
      <div className={`hidden lg:flex flex-col bg-white border-r border-slate-100 relative ${collapsed ? "w-16" : "w-60"} transition-all duration-200`}>
        <Sidebar />
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="absolute -right-3 top-16 w-6 h-6 bg-white border border-slate-200 rounded-full flex items-center justify-center hover:bg-slate-50 shadow-sm z-10"
        >
          {collapsed ? <ChevronRight size={12} /> : <ChevronLeft size={12} />}
        </button>
      </div>

      {/* Mobile sidebar overlay */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div className="bg-white border-r border-slate-100 shadow-xl">
            <Sidebar mobile />
          </div>
          <button onClick={() => setMobileOpen(false)} className="flex-1 bg-black/30 backdrop-blur-sm" />
        </div>
      )}

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top bar */}
        <header className="bg-white border-b border-slate-100 px-4 sm:px-6 py-3 flex items-center gap-4">
          <button onClick={() => setMobileOpen(true)} className="lg:hidden p-1.5 text-slate-600 hover:text-navy-900">
            <Menu size={20} />
          </button>
          <div className="flex-1 flex items-center gap-3">
            <div className="relative max-w-xs hidden sm:block">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search..."
                className="bg-slate-50 border border-slate-200 rounded-lg pl-8 pr-4 py-2 text-sm w-64 focus:outline-none focus:border-red-600/50"
              />
            </div>
          </div>
          <Link to="/admin/quotes" className="relative p-2 text-slate-500 hover:text-navy-900 hover:bg-slate-100 rounded-lg transition-colors">
            <Bell size={18} />
            {newQuotesCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-4 h-4 flex items-center justify-center bg-red-500 text-white text-[9px] font-bold rounded-full">
                {newQuotesCount}
              </span>
            )}
          </Link>
          <div className="flex items-center gap-2.5 pl-2 border-l border-slate-100">
            <div className="w-8 h-8 bg-navy-900 rounded-full flex items-center justify-center">
              <span className="text-white/60 text-xs font-bold">A</span>
            </div>
            <span className="text-sm font-medium text-navy-900 hidden sm:block">Admin</span>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto">
          {(title || actions || breadcrumbs) && (
            <div className="bg-white border-b border-slate-100 px-4 sm:px-8 py-5">
              {breadcrumbs && (
                <nav className="flex items-center gap-1.5 text-xs text-slate-400 mb-2">
                  <Link to="/admin" className="hover:text-navy-900 transition-colors">Dashboard</Link>
                  {breadcrumbs.map((b, i) => (
                    <span key={i} className="flex items-center gap-1.5">
                      <ChevronRight size={11} />
                      {b.to ? (
                        <Link to={b.to} className="hover:text-navy-900 transition-colors">{b.label}</Link>
                      ) : (
                        <span className="text-navy-900 font-medium">{b.label}</span>
                      )}
                    </span>
                  ))}
                </nav>
              )}
              <div className="flex items-center justify-between gap-4">
                {title && (
                  <h1 className="text-xl font-bold text-navy-900" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                    {title}
                  </h1>
                )}
                {actions && <div className="flex items-center gap-3">{actions}</div>}
              </div>
            </div>
          )}
          <div className="p-4 sm:p-8">{children}</div>
        </main>
      </div>
    </div>
  )
}
