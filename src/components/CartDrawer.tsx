import { useState } from "react"
import { Link } from "react-router-dom"
import { X, Minus, Plus, Trash2, ShoppingBag, ArrowRight, CheckCircle2 } from "lucide-react"
import { useCart } from "../context/CartContext"
import { submitQuoteRequest, getImageUrl } from "../api"

interface CartDrawerProps {
  open: boolean
  onClose: () => void
}

export default function CartDrawer({ open, onClose }: CartDrawerProps) {
  const { items, removeFromCart, updateQuantity, clearCart, cartCount } = useCart()
  const [isCheckout, setIsCheckout] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    organization: "",
  })

  const handleClose = () => {
    onClose()
    // Reset state after drawer transition
    setTimeout(() => {
      setIsCheckout(false)
      setIsSuccess(false)
    }, 300)
  }

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    try {
      const productStr = items.map(i => `${i.name} (x${i.quantity})`).join(", ")
      
      await submitQuoteRequest({
        name: form.name,
        email: form.email,
        phone: form.phone,
        organization: form.organization || "N/A",
        product: productStr,
        quantity: 1,
        message: `[Cart Items: ${items.map(i => `${i.name} x${i.quantity}`).join("; ")}]`,
        cart_items: items.map(i => ({ product_id: i.id, quantity: i.quantity }))
      })
      
      clearCart()
      setIsSuccess(true)
    } catch (err) {
      console.error("Failed to submit checkout:", err)
      alert("There was an error processing your request. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <>
      {/* Backdrop */}
      {open && (
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[60] transition-opacity"
          onClick={handleClose}
        />
      )}

      {/* Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-full max-w-md bg-white shadow-2xl z-[70] transform transition-transform duration-300 ease-in-out flex flex-col ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <ShoppingBag size={20} className="text-navy-900" />
            <h2
              className="text-lg font-bold text-navy-900"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              {isCheckout ? "Checkout Details" : "Quote Cart"}
            </h2>
            {!isCheckout && !isSuccess && cartCount > 0 && (
              <span className="bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                {cartCount}
              </span>
            )}
          </div>
          <button
            onClick={handleClose}
            className="p-2 text-slate-400 hover:text-navy-900 hover:bg-slate-100 rounded-lg transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto">
          {isSuccess ? (
             <div className="flex flex-col items-center justify-center h-full px-6 text-center">
              <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mb-4">
                <CheckCircle2 size={40} className="text-green-500" />
              </div>
              <h3
                className="text-xl font-bold text-navy-900 mb-2"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                Request Received
              </h3>
              <p className="text-slate-600 text-sm mb-6">
                Our team will reach out in a few to give you the quote.
              </p>
              <button
                onClick={handleClose}
                className="inline-flex items-center gap-2 bg-navy-900 hover:bg-navy-800 text-white font-semibold px-5 py-2.5 rounded-lg transition-colors text-sm"
              >
                Continue Browsing
              </button>
            </div>
          ) : isCheckout ? (
            <div className="p-6">
               <p className="text-slate-500 text-sm mb-6">
                Please provide your contact information to complete the checkout process.
               </p>
               <form id="checkout-form" onSubmit={handleCheckout} className="space-y-4">
                 <div>
                   <label className="block text-sm font-medium text-slate-700 mb-1.5">Full Name *</label>
                   <input required type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                     className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-red-600/50 focus:ring-1 focus:ring-red-600/30"
                   />
                 </div>
                 <div>
                   <label className="block text-sm font-medium text-slate-700 mb-1.5">Email Address *</label>
                   <input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                     className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-red-600/50 focus:ring-1 focus:ring-red-600/30"
                   />
                 </div>
                 <div>
                   <label className="block text-sm font-medium text-slate-700 mb-1.5">Phone Number *</label>
                   <input required type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })}
                     className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-red-600/50 focus:ring-1 focus:ring-red-600/30"
                   />
                 </div>
                 <div>
                   <label className="block text-sm font-medium text-slate-700 mb-1.5">Organization (Optional)</label>
                   <input type="text" value={form.organization} onChange={(e) => setForm({ ...form, organization: e.target.value })}
                     className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-red-600/50 focus:ring-1 focus:ring-red-600/30"
                   />
                 </div>
               </form>
            </div>
          ) : items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full px-6 text-center">
              <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mb-4">
                <ShoppingBag size={32} className="text-slate-300" />
              </div>
              <h3
                className="text-lg font-bold text-navy-900 mb-2"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                Your cart is empty
              </h3>
              <p className="text-slate-500 text-sm mb-6">
                Browse our equipment catalogue and add items you'd like a quote for.
              </p>
              <button
                onClick={handleClose}
                className="inline-flex items-center gap-2 bg-navy-900 hover:bg-navy-800 text-white font-semibold px-5 py-2.5 rounded-lg transition-colors text-sm"
              >
                Browse Equipment
                <ArrowRight size={16} />
              </button>
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {items.map((item) => (
                <div key={item.id} className="px-6 py-4 flex gap-4">
                  {/* Image */}
                  <div className="w-20 h-20 rounded-lg overflow-hidden bg-slate-100 flex-shrink-0">
                    <img
                      src={getImageUrl(item.image)}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Details */}
                  <div className="flex-1 min-w-0">
                    <Link
                      to={`/equipment/${item.categoryId}/${item.slug}`}
                      onClick={handleClose}
                      className="text-sm font-semibold text-navy-900 hover:text-navy-700 transition-colors line-clamp-2"
                      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                    >
                      {item.name}
                    </Link>
                    
                    {item.price > 0 && (
                      <div className="text-red-600 text-sm font-bold mt-1">
                        KES {(item.price * item.quantity).toLocaleString()}
                      </div>
                    )}

                    {/* Quantity controls */}
                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center gap-1 border border-slate-200 rounded-lg">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="p-1.5 text-slate-500 hover:text-navy-900 transition-colors"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="w-8 text-center text-sm font-medium text-navy-900">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          disabled={item.quantity >= item.inventory_quantity}
                          className="p-1.5 text-slate-500 hover:text-navy-900 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          <Plus size={14} />
                        </button>
                      </div>

                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="p-1.5 text-slate-400 hover:text-red-500 transition-colors"
                        title="Remove item"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {!isSuccess && items.length > 0 && (
          <div className="border-t border-slate-100 px-6 py-5 space-y-3 bg-white">
            {isCheckout ? (
              <>
                 <button
                   type="submit"
                   form="checkout-form"
                   disabled={isSubmitting}
                   className="flex items-center justify-center gap-2 w-full bg-navy-900 hover:bg-navy-800 text-white font-semibold py-3.5 rounded-xl transition-colors disabled:opacity-70"
                 >
                   {isSubmitting ? "Processing..." : "Complete Checkout"}
                   {!isSubmitting && <ArrowRight size={16} />}
                 </button>
                 <button
                   onClick={() => setIsCheckout(false)}
                   className="w-full border border-slate-200 hover:border-slate-300 text-slate-600 font-medium py-3 rounded-xl transition-colors text-sm"
                 >
                   Back to Cart
                 </button>
              </>
            ) : (
              <>
                <div className="flex items-center justify-between text-sm mb-1">
                  <span className="text-slate-500">
                    {cartCount} item{cartCount !== 1 ? "s" : ""} in cart
                  </span>
                  <button
                    onClick={clearCart}
                    className="text-red-500 hover:text-navy-800 text-xs font-medium transition-colors"
                  >
                    Clear All
                  </button>
                </div>
                
                {items.some(i => i.price > 0) && (
                  <div className="flex items-center justify-between py-2 border-t border-slate-100 mb-2">
                    <span className="font-semibold text-navy-900">Estimated Total:</span>
                    <span className="text-lg font-bold text-red-600">
                      KES {items.reduce((total, i) => total + (i.price * i.quantity), 0).toLocaleString()}
                    </span>
                  </div>
                )}
                
                <button
                  onClick={() => setIsCheckout(true)}
                  className="flex items-center justify-center gap-2 w-full bg-navy-900 hover:bg-navy-800 text-white font-semibold py-3.5 rounded-xl transition-colors"
                >
                  Checkout
                  <ArrowRight size={16} />
                </button>
                <button
                  onClick={handleClose}
                  className="w-full border border-slate-200 hover:border-slate-300 text-slate-600 font-medium py-3 rounded-xl transition-colors text-sm"
                >
                  Continue Browsing
                </button>
              </>
            )}
          </div>
        )}
      </div>
    </>
  )
}

