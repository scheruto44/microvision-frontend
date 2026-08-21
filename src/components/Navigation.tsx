import { useState, useEffect } from "react"
import { Link, useLocation } from "react-router-dom"
import { Menu, X, ChevronDown, MessageCircle, ShoppingBag } from "lucide-react"
import { COMPANY } from "../data"
import { useCart } from "../context/CartContext"
import CartDrawer from "./CartDrawer"

const SOLUTIONS_LINKS = [
  { label: "Laboratory Solutions", to: "/solutions/laboratory" },
  { label: "Diagnostic Solutions", to: "/solutions/diagnostics" },
  { label: "Hospital Solutions", to: "/solutions/hospitals" },
  { label: "Point-of-Care", to: "/solutions/point-of-care" },
  { label: "Research & Education", to: "/solutions/research" },
]

const EQUIPMENT_LINKS = [
  { label: "All Equipment", to: "/equipment" },
  { label: "Chemistry Analyzers", to: "/equipment/chemistry-analyzers" },
  { label: "Hematology Analyzers", to: "/equipment/hematology-analyzers" },
  { label: "Immunofluorescence", to: "/equipment/immunofluorescence" },
  { label: "Coagulation Analyzers", to: "/equipment/coagulation-analyzers" },
  { label: "Urine Analyzers", to: "/equipment/urine-analyzers" },
  { label: "Microscopes", to: "/equipment/microscopes" },
]

const INDUSTRIES_LINKS = [
  { label: "Hospitals", to: "/industries/hospitals" },
  { label: "Medical Laboratories", to: "/industries/laboratories" },
  { label: "Clinics", to: "/industries/clinics" },
  { label: "Research Institutions", to: "/industries/research" },
  { label: "Universities", to: "/industries/universities" },
  { label: "NGOs & Health Programs", to: "/industries/ngos" },
]

interface DropdownItem {
  label: string
  to: string
}

function NavDropdown({ label, items, to }: { label: string; items: DropdownItem[]; to?: string }) {
  const [open, setOpen] = useState(false)

  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <Link
        to={to || "#"}
        className="flex items-center gap-1 text-sm font-medium text-slate-700 hover:text-navy-900 transition-colors py-2"
      >
        {label}
        <ChevronDown size={14} className={`transition-transform ${open ? "rotate-180" : ""}`} />
      </Link>
      {open && (
        <div className="absolute top-full left-0 pt-1 z-50">
          <div className="bg-white border border-slate-200 rounded-xl shadow-xl py-2 min-w-52">
            {items.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="block px-4 py-2 text-sm text-slate-600 hover:text-navy-900 hover:bg-slate-50 transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [cartOpen, setCartOpen] = useState(false)
  const location = useLocation()
  const { cartCount } = useCart()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
  }, [location])

  const isAdmin = location.pathname.startsWith("/admin")
  if (isAdmin) return null

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-100" : "bg-white/90 backdrop-blur-sm"
        }`}
      >
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group">
              <img src="/image.png" alt="Microvision Enterprises" className="h-12 w-auto" />
            </Link>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-6">
              <NavDropdown label="Solutions" items={SOLUTIONS_LINKS} to="/solutions" />
              <NavDropdown label="Equipment" items={EQUIPMENT_LINKS} to="/equipment" />
              <NavDropdown label="Industries" items={INDUSTRIES_LINKS} to="/industries" />
              <Link to="/brands" className="text-sm font-medium text-slate-700 hover:text-navy-900 transition-colors py-2">
                Brands
              </Link>

              <Link to="/resources" className="text-sm font-medium text-slate-700 hover:text-navy-900 transition-colors py-2">
                Resources
              </Link>
              <Link to="/about" className="text-sm font-medium text-slate-700 hover:text-navy-900 transition-colors py-2">
                About
              </Link>
              <Link to="/contact" className="text-sm font-medium text-slate-700 hover:text-navy-900 transition-colors py-2">
                Contact
              </Link>
            </div>

            {/* CTAs */}
            <div className="hidden lg:flex items-center gap-3">
              <button
                onClick={() => setCartOpen(true)}
                className="relative p-2 text-slate-600 hover:text-navy-900 transition-colors"
                title="Quote Cart"
              >
                <ShoppingBag size={20} />
                {cartCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 bg-red-500 text-white text-[10px] font-bold w-[18px] h-[18px] flex items-center justify-center rounded-full">
                    {cartCount > 9 ? '9+' : cartCount}
                  </span>
                )}
              </button>
              <Link
                to="/request-quote"
                className="bg-navy-900 text-white text-sm font-semibold px-4 py-2 rounded-lg hover:bg-navy-800 transition-colors"
              >
                Request a Quote
              </Link>
            </div>

            {/* Mobile toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 text-slate-700 hover:text-navy-900 transition-colors"
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 bg-white pt-16 overflow-y-auto">
          <div className="p-6 space-y-1">
            <MobileSection label="Solutions" items={SOLUTIONS_LINKS} mainTo="/solutions" />
            <MobileSection label="Equipment" items={EQUIPMENT_LINKS} mainTo="/equipment" />
            <MobileSection label="Industries" items={INDUSTRIES_LINKS} mainTo="/industries" />
            <MobileLink to="/brands" label="Brands" />

            <MobileLink to="/resources" label="Resources" />
            <MobileLink to="/about" label="About" />
            <MobileLink to="/contact" label="Contact" />
            <div className="pt-6 space-y-3">
              <button
                onClick={() => { setMobileOpen(false); setCartOpen(true) }}
                className="flex items-center justify-center gap-2 w-full border border-slate-200 text-navy-900 font-semibold py-3 rounded-xl"
              >
                <ShoppingBag size={18} />
                Quote Cart
                {cartCount > 0 && (
                  <span className="bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                    {cartCount}
                  </span>
                )}
              </button>
              <Link
                to="/request-quote"
                className="block w-full bg-navy-900 text-white text-center font-semibold py-3 rounded-xl"
              >
                Request a Quote
              </Link>
            </div>
          </div>
        </div>
      )}

      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  )
}

function MobileLink({ to, label }: { to: string; label: string }) {
  return (
    <Link to={to} className="block py-3 px-2 text-base font-medium text-navy-900 border-b border-slate-100">
      {label}
    </Link>
  )
}

function MobileSection({ label, items, mainTo }: { label: string; items: DropdownItem[]; mainTo: string }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="border-b border-slate-100">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center justify-between w-full py-3 px-2 text-base font-medium text-navy-900"
      >
        {label}
        <ChevronDown size={16} className={`transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <div className="pb-3 pl-4 space-y-1">
          <Link to={mainTo} className="block py-2 text-sm text-navy-600 font-medium">
            All {label}
          </Link>
          {items.slice(1).map((item) => (
            <Link key={item.to} to={item.to} className="block py-2 text-sm text-slate-600">
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
