import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import { ChevronRight, MessageCircle, Check, Trash2, Minus, Plus, ShoppingBag } from "lucide-react"
import { COMPANY } from "../data"
import { fetchCategories, fetchProducts, submitQuoteRequest, getImageUrl } from "../api"
import { useCart } from "../context/CartContext"

export default function RequestQuotePage() {
  const [form, setForm] = useState({
    name: "",
    organization: "",
    email: "",
    phone: "",
    location: "",
    product: "",
    quantity: "1",
    message: "",
  })
  const [submitted, setSubmitted] = useState(false)
  const [categories, setCategories] = useState<any[]>([])
  const [products, setProducts] = useState<any[]>([])
  const [loadingData, setLoadingData] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { items: cartItems, removeFromCart, updateQuantity, clearCart } = useCart()

  useEffect(() => {
    Promise.all([fetchCategories(), fetchProducts()]).then(([c, p]) => {
      setCategories(c)
      setProducts(p)
      setLoadingData(false)
    }).catch(err => {
      console.error(err)
      setLoadingData(false)
    })
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    try {
      // Build product string from cart items if present
      let productStr = form.product
      if (cartItems.length > 0) {
        productStr = cartItems.map(i => `${i.name} (x${i.quantity})`).join(", ")
      }
      await submitQuoteRequest({
        ...form,
        product: productStr,
        quantity: parseInt(form.quantity, 10) || 1,
        message: cartItems.length > 0
          ? `[Cart Items: ${cartItems.map(i => `${i.name} x${i.quantity}`).join("; ")}]\n\n${form.message}`
          : form.message,
        cart_items: cartItems.length > 0 ? cartItems.map(i => ({ product_id: i.id, quantity: i.quantity })) : undefined
      })
      clearCart()
      setSubmitted(true)
    } catch (err) {
      console.error("Failed to submit quote:", err)
      alert("There was an error submitting your request. Please try again or contact us via WhatsApp.")
    } finally {
      setIsSubmitting(false)
    }
  }

  const waMessage = form.product
    ? `Hello Microvision, I am interested in the ${form.product}. I would like to receive a quotation.`
    : "Hello Microvision, I would like to receive a quotation for some equipment."

  if (submitted) {
    return (
      <div className="pt-16 min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="max-w-lg w-full mx-auto px-4 py-16 text-center">
          <div className="w-16 h-16 bg-red-600/8 border-2 border-red-500 rounded-full flex items-center justify-center mx-auto mb-6">
            <Check size={28} className="text-red-600" />
          </div>
          <h1 className="text-3xl font-bold text-navy-900 mb-3" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            Request Received
          </h1>
          <p className="text-slate-600 mb-2">
            Thank you, <strong>{form.name}</strong>. Your quotation request has been received.
          </p>
          <p className="text-slate-500 text-sm mb-8">
            A Microvision representative will review your request and follow up with you at <strong>{form.email}</strong> or <strong>{form.phone}</strong> within one business day.
          </p>
          <div className="space-y-3">
            <a
              href={`https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(waMessage)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-3.5 rounded-xl transition-colors"
            >
              <MessageCircle size={18} />
              Chat on WhatsApp for Faster Response
            </a>
            <Link
              to="/equipment"
              className="block w-full border border-slate-200 hover:border-slate-300 text-slate-700 font-medium py-3.5 rounded-xl transition-colors text-center"
            >
              Continue Browsing Equipment
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="pt-16 min-h-screen bg-slate-50">
      <div className="bg-navy-900 py-16">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <nav className="flex items-center gap-2 text-slate-400 text-sm mb-6">
            <Link to="/" className="hover:text-white">Home</Link>
            <ChevronRight size={14} />
            <span className="text-white">Request a Quote</span>
          </nav>
          <h1 className="text-4xl font-bold text-white mb-3" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            Request a Quotation
          </h1>
          <p className="text-slate-300">
            Complete the form below and a Microvision representative will follow up within one business day.
          </p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-10 py-12">
        <div className="bg-white rounded-2xl border border-slate-100 p-8 shadow-sm">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Cart Items Summary */}
            {cartItems.length > 0 && (
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <ShoppingBag size={18} className="text-red-600" />
                  <h2 className="text-lg font-bold text-navy-900" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                    Items in Your Quote Cart ({cartItems.length})
                  </h2>
                </div>
                <div className="bg-slate-50 rounded-xl border border-slate-100 divide-y divide-slate-100 mb-2">
                  {cartItems.map((item) => (
                    <div key={item.id} className="flex items-center gap-4 p-4">
                      <div className="w-14 h-14 rounded-lg overflow-hidden bg-white border border-slate-100 flex-shrink-0">
                        <img src={getImageUrl(item.image)} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-navy-900 truncate">{item.name}</p>
                      </div>
                      <div className="flex items-center gap-1 border border-slate-200 rounded-lg bg-white">
                        <button type="button" onClick={() => updateQuantity(item.id, item.quantity - 1)} className="p-1.5 text-slate-500 hover:text-navy-900">
                          <Minus size={12} />
                        </button>
                        <span className="w-6 text-center text-xs font-medium">{item.quantity}</span>
                        <button type="button" onClick={() => updateQuantity(item.id, item.quantity + 1)} className="p-1.5 text-slate-500 hover:text-navy-900">
                          <Plus size={12} />
                        </button>
                      </div>
                      <button type="button" onClick={() => removeFromCart(item.id)} className="p-1.5 text-slate-400 hover:text-red-500">
                        <Trash2 size={14} />
                      </button>
                    </div>
                  ))}
                </div>
                <p className="text-xs text-slate-400">These items will be included in your quote request.</p>
              </div>
            )}

            <div>
              <h2 className="text-lg font-bold text-navy-900 mb-5" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                Your Information
              </h2>
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Full Name *</label>
                  <input required type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Dr. Jane Mwangi"
                    className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-red-600/50 focus:ring-1 focus:ring-red-600/30"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Organization *</label>
                  <input required type="text" value={form.organization} onChange={(e) => setForm({ ...form, organization: e.target.value })}
                    placeholder="Nairobi General Hospital"
                    className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-red-600/50 focus:ring-1 focus:ring-red-600/30"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Email Address *</label>
                  <input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="jane@hospital.co.ke"
                    className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-red-600/50 focus:ring-1 focus:ring-red-600/30"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Phone Number *</label>
                  <input required type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+254 700 000 000"
                    className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-red-600/50 focus:ring-1 focus:ring-red-600/30"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Location / City</label>
                  <input type="text" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })}
                    placeholder="Nairobi"
                    className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-red-600/50 focus:ring-1 focus:ring-red-600/30"
                  />
                </div>
              </div>
            </div>

            <div className="border-t border-slate-100 pt-6">
              <h2 className="text-lg font-bold text-navy-900 mb-5" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                Equipment Details
              </h2>
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Equipment / Product</label>
                  <select
                    value={form.product}
                    onChange={(e) => setForm({ ...form, product: e.target.value })}
                    className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-red-600/50 focus:ring-1 focus:ring-red-600/30 bg-white"
                  >
                    <option value="">Select equipment (optional)</option>
                    {categories.map((cat) => (
                      <optgroup key={cat.id} label={cat.name}>
                        {products.filter((p) => (p.category_id || p.categoryId) === cat.id).map((p) => (
                          <option key={p.id} value={p.name}>{p.name}</option>
                        ))}
                      </optgroup>
                    ))}
                    <option value="Other / Not listed">Other / Not listed</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Quantity</label>
                  <input
                    type="number"
                    min="1"
                    value={form.quantity}
                    onChange={(e) => setForm({ ...form, quantity: e.target.value })}
                    className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-red-600/50 focus:ring-1 focus:ring-red-600/30"
                  />
                </div>
              </div>
            </div>

            <div className="border-t border-slate-100 pt-6">
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Additional Information</label>
              <textarea
                rows={4}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Please describe your requirements, timeline, budget considerations or any other relevant information."
                className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-red-600/50 focus:ring-1 focus:ring-red-600/30 resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting || loadingData}
              className="w-full bg-navy-900 hover:bg-navy-800 text-white font-semibold py-4 rounded-xl transition-colors text-base disabled:opacity-70"
            >
              {isSubmitting ? "Submitting..." : "Submit Quote Request"}
            </button>

            <div className="border-t border-slate-100 pt-5 text-center">
              <p className="text-slate-500 text-sm mb-3">Prefer to chat directly?</p>
              <a
                href={`https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(waMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-green-300 hover:bg-green-50 text-green-700 font-medium px-5 py-2.5 rounded-xl transition-colors text-sm"
              >
                <MessageCircle size={16} />
                Chat on WhatsApp
              </a>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
