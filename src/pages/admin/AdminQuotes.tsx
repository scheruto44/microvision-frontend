import { useState, useEffect } from "react"
import { MessageCircle, Phone, ChevronDown, User, X } from "lucide-react"
import AdminLayout from "../../components/AdminLayout"
import { fetchQuoteRequests, updateQuoteRequest } from "../../api"

const STATUSES = ["NEW", "CONTACTED", "QUOTATION SENT", "NEGOTIATION", "WON", "CLOSED"]

const STATUS_COLORS: Record<string, string> = {
  "NEW": "bg-blue-100 text-blue-700 border-blue-200",
  "CONTACTED": "bg-yellow-100 text-yellow-700 border-yellow-200",
  "QUOTATION SENT": "bg-purple-100 text-purple-700 border-purple-200",
  "NEGOTIATION": "bg-orange-100 text-orange-700 border-orange-200",
  "WON": "bg-green-100 text-green-700 border-green-200",
  "CLOSED": "bg-slate-100 text-slate-600 border-slate-200",
}

type Quote = any

export default function AdminQuotes() {
  const [quotes, setQuotes] = useState<Quote[]>([])
  const [selected, setSelected] = useState<Quote | null>(null)
  const [filterStatus, setFilterStatus] = useState("")
  const [loading, setLoading] = useState(true)
  const [soldModal, setSoldModal] = useState<{ id: string, items: any[] } | null>(null)

  const loadQuotes = () => {
    setLoading(true)
    fetchQuoteRequests().then(q => {
      setQuotes(q)
      setLoading(false)
    }).catch(err => {
      console.error(err)
      setLoading(false)
    })
  }

  useEffect(() => {
    loadQuotes()
  }, [])

  const filtered = quotes.filter((q) => !filterStatus || q.status === filterStatus)

  const handleStatusClick = (id: string, status: string) => {
    if (status === "WON") {
      const quote = quotes.find(q => q.id === id)
      if (quote?.cart_items) {
        try {
          const items = JSON.parse(quote.cart_items)
          setSoldModal({ id, items })
          return
        } catch (e) {
          console.error("Failed to parse cart items")
        }
      }
    }
    updateStatus(id, status)
  }

  const updateStatus = async (id: string, status: string, sold_items?: any[]) => {
    try {
      const payload: any = { status }
      if (sold_items) payload.sold_items = sold_items
      
      await updateQuoteRequest(id, payload)
      setQuotes(quotes.map((q) => q.id === id ? { ...q, status } : q))
      if (selected?.id === id) setSelected({ ...selected, status })
      setSoldModal(null)
    } catch (err) {
      alert("Error updating quote request status")
    }
  }

  return (
    <AdminLayout
      title="Quote Requests"
      breadcrumbs={[{ label: "Quote Requests" }]}
    >
      {/* Pipeline stats */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mb-6">
        {STATUSES.map((s) => {
          const count = quotes.filter((q) => q.status === s).length
          return (
            <button
              key={s}
              onClick={() => setFilterStatus(filterStatus === s ? "" : s)}
              className={`p-3 rounded-xl border text-left transition-all ${filterStatus === s ? "ring-2 ring-navy-900" : ""} ${STATUS_COLORS[s] || "bg-slate-100 text-slate-600 border-slate-200"}`}
            >
              <div className="text-2xl font-bold">{count}</div>
              <div className="text-xs font-semibold mt-0.5">{s}</div>
            </button>
          )
        })}
      </div>

      <div className="flex gap-6">
        {/* Table */}
        <div className={`flex-1 min-w-0 bg-white border border-slate-100 rounded-xl overflow-hidden ${selected ? "hidden lg:block" : ""}`}>
          <div className="flex items-center gap-3 p-4 border-b border-slate-100">
            <p className="text-sm font-medium text-slate-500">{filtered.length} requests</p>
            {filterStatus && (
              <button
                onClick={() => setFilterStatus("")}
                className="flex items-center gap-1 text-xs text-red-500 hover:text-navy-800"
              >
                <X size={12} />
                Clear filter
              </button>
            )}
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100">
                  <th className="text-left py-3 px-4 text-xs font-semibold text-slate-500 uppercase">Customer</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-slate-500 uppercase hidden md:table-cell">Product</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-slate-500 uppercase hidden sm:table-cell">Date</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-slate-500 uppercase">Status</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-slate-500 uppercase hidden lg:table-cell">Assigned</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {filtered.map((q) => (
                  <tr
                    key={q.id}
                    onClick={() => setSelected(q)}
                    className={`hover:bg-slate-50 cursor-pointer transition-colors ${selected?.id === q.id ? "bg-red-50" : ""}`}
                  >
                    <td className="py-3.5 px-4">
                      <p className="font-medium text-navy-900 text-sm">{q.name}</p>
                      <p className="text-slate-400 text-xs">{q.organization}</p>
                    </td>
                    <td className="py-3.5 px-4 hidden md:table-cell">
                      <p className="text-sm text-slate-700">{q.product}</p>
                      <p className="text-xs text-slate-400">Qty: {q.quantity}</p>
                    </td>
                    <td className="py-3.5 px-4 hidden sm:table-cell">
                      <p className="text-sm text-slate-600">{q.date}</p>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${STATUS_COLORS[q.status]}`}>
                        {q.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 hidden lg:table-cell">
                      <span className="text-sm text-slate-600">{q.assignedTo || "-"}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Detail panel */}
        {selected && (
          <div className="w-full lg:w-80 xl:w-96 bg-white border border-slate-100 rounded-xl flex-shrink-0 overflow-hidden">
            <div className="flex items-center justify-between p-5 border-b border-slate-100">
              <h2 className="font-bold text-navy-900 text-sm" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                {selected.id}
              </h2>
              <button onClick={() => setSelected(null)} className="p-1.5 text-slate-400 hover:text-navy-900 hover:bg-slate-100 rounded-lg">
                <X size={14} />
              </button>
            </div>
            <div className="p-5 space-y-5 overflow-y-auto max-h-[calc(100vh-220px)]">
              {/* Customer info */}
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-navy-900 rounded-full flex items-center justify-center">
                    <User size={16} className="text-red-400" />
                  </div>
                  <div>
                    <p className="font-semibold text-navy-900 text-sm">{selected.name}</p>
                    <p className="text-slate-400 text-xs">{selected.organization}</p>
                  </div>
                </div>
                <div className="space-y-1.5 text-sm">
                  <div className="flex gap-2 text-slate-600">
                    <span className="text-slate-400 w-16 flex-shrink-0">Email</span>
                    <a href={`mailto:${selected.email}`} className="text-red-600 hover:underline truncate">{selected.email}</a>
                  </div>
                  <div className="flex gap-2 text-slate-600">
                    <span className="text-slate-400 w-16 flex-shrink-0">Phone</span>
                    <a href={`tel:${selected.phone}`} className="hover:text-navy-900">{selected.phone}</a>
                  </div>
                  <div className="flex gap-2 text-slate-600">
                    <span className="text-slate-400 w-16 flex-shrink-0">Location</span>
                    <span>{selected.location}</span>
                  </div>
                </div>
              </div>

              {/* Quote info */}
              <div className="bg-slate-50 rounded-xl p-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-400">Product</span>
                  <span className="font-medium text-navy-900">{selected.product}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-400">Quantity</span>
                  <span className="font-medium text-navy-900">{selected.quantity}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-400">Date</span>
                  <span className="font-medium text-navy-900">{selected.date}</span>
                </div>
              </div>

              {/* Message */}
              {selected.message && (
                <div>
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-2">Message</p>
                  <p className="text-slate-600 text-sm leading-relaxed">{selected.message}</p>
                </div>
              )}

              {/* Notes */}
              {selected.notes.length > 0 && (
                <div>
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-2">Notes</p>
                  <div className="space-y-2">
                    {selected.notes.map((note, i) => (
                      <div key={i} className="bg-yellow-50 border border-yellow-100 rounded-lg p-3 text-sm text-slate-700">
                        {note}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Status update */}
              <div>
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-2">Update Status</p>
                <div className="grid grid-cols-2 gap-2">
                  {STATUSES.map((s) => (
                    <button
                      key={s}
                      onClick={() => handleStatusClick(selected.id, s)}
                      className={`text-xs font-semibold py-2 px-3 rounded-lg border transition-all ${
                        selected.status === s
                          ? STATUS_COLORS[s] + " ring-2 ring-offset-1 ring-navy-900"
                          : "border-slate-200 text-slate-500 hover:border-slate-300"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="space-y-2 pt-2 border-t border-slate-100">
                <a
                  href={`https://wa.me/${selected.phone.replace(/\D/g, "")}?text=${encodeURIComponent(`Hello ${selected.name}, Thank you for your enquiry about the ${selected.product}. We will prepare your quotation shortly. – Microvision Team`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full bg-green-500 hover:bg-green-600 text-white font-medium py-2.5 rounded-xl transition-colors text-sm"
                >
                  <MessageCircle size={15} />
                  Reply via WhatsApp
                </a>
                <a
                  href={`tel:${selected.phone}`}
                  className="flex items-center justify-center gap-2 w-full border border-slate-200 hover:border-slate-300 text-slate-600 font-medium py-2.5 rounded-xl transition-colors text-sm"
                >
                  <Phone size={15} />
                  Call Customer
                </a>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Sold Modal */}
      {soldModal && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md max-h-[90vh] flex flex-col">
            <div className="flex items-center justify-between p-5 border-b border-slate-100">
              <h2 className="font-bold text-navy-900 text-lg" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                Confirm Stock Deduction
              </h2>
              <button onClick={() => setSoldModal(null)} className="p-1.5 text-slate-400 hover:text-navy-900 hover:bg-slate-100 rounded-lg">
                <X size={20} />
              </button>
            </div>
            <div className="p-5 overflow-y-auto flex-1">
              <p className="text-sm text-slate-600 mb-4">
                Please confirm the number of items sold to deduct from inventory:
              </p>
              <div className="space-y-3">
                {soldModal.items.map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between p-3 border border-slate-200 rounded-lg">
                    <div>
                      <p className="font-medium text-navy-900 text-sm">Product ID: {item.product_id}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-slate-500">Qty:</span>
                      <input
                        type="number"
                        min="0"
                        value={item.quantity}
                        onChange={(e) => {
                          const newItems = [...soldModal.items];
                          newItems[idx].quantity = parseInt(e.target.value) || 0;
                          setSoldModal({ ...soldModal, items: newItems });
                        }}
                        className="w-16 border border-slate-200 rounded px-2 py-1 text-sm text-center"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="p-5 border-t border-slate-100 flex justify-end gap-3">
              <button
                onClick={() => setSoldModal(null)}
                className="px-4 py-2 border border-slate-200 text-slate-600 rounded-lg hover:bg-slate-50 transition-colors text-sm font-medium"
              >
                Cancel
              </button>
              <button
                onClick={() => updateStatus(soldModal.id, "WON", soldModal.items)}
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm font-medium"
              >
                Confirm & Mark as WON
              </button>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  )
}
