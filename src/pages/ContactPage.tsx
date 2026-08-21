import { useState } from "react"
import { Link } from "react-router-dom"
import { Phone, Mail, MapPin, Clock, MessageCircle, ChevronRight, Send } from "lucide-react"
import { COMPANY } from "../data"

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", organization: "", email: "", phone: "", message: "" })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="pt-16 min-h-screen bg-white">
      <div className="bg-navy-900 py-20">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <nav className="flex items-center gap-2 text-slate-400 text-sm mb-6">
            <Link to="/" className="hover:text-white">Home</Link>
            <ChevronRight size={14} />
            <span className="text-white">Contact</span>
          </nav>
          <h1 className="text-5xl font-bold text-white mb-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            Get in Touch
          </h1>
          <p className="text-slate-300 text-lg max-w-2xl">
            Contact our team for equipment enquiries, quotation requests or technical support.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-16">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Info */}
          <div>
            <h2 className="text-2xl font-bold text-navy-900 mb-8" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              Contact Information
            </h2>
            <div className="space-y-6">
              <ContactItem icon={Phone} label="Phone">
                <a href={`tel:${COMPANY.phone}`} className="text-navy-900 font-medium hover:text-red-600 transition-colors">
                  {COMPANY.phone}
                </a>
              </ContactItem>
              <ContactItem icon={MessageCircle} label="WhatsApp">
                <a
                  href={`https://wa.me/${COMPANY.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-green-600 font-medium hover:text-green-700 transition-colors"
                >
                  Chat on WhatsApp
                </a>
              </ContactItem>
              <ContactItem icon={Mail} label="Email">
                <a href={`mailto:${COMPANY.email}`} className="text-navy-900 font-medium hover:text-red-600 transition-colors">
                  {COMPANY.email}
                </a>
              </ContactItem>
              <ContactItem icon={MapPin} label="Location">
                <span className="text-navy-900">{COMPANY.location}</span>
              </ContactItem>
              <ContactItem icon={Clock} label="Business Hours">
                <span className="text-navy-900">{COMPANY.hours}</span>
              </ContactItem>
            </div>

            <div className="mt-10 bg-navy-900 rounded-2xl p-8">
              <h3 className="text-white font-bold text-lg mb-3" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                Need a Quote?
              </h3>
              <p className="text-slate-400 text-sm mb-5">
                For formal quotation requests, use our dedicated quote request form to provide full details.
              </p>
              <Link
                to="/request-quote"
                className="block w-full bg-red-700 hover:bg-red-600 text-white font-semibold text-center py-3 rounded-xl transition-colors"
              >
                Request a Quote
              </Link>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <h2 className="text-2xl font-bold text-navy-900 mb-8" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              Send a Message
            </h2>

            {submitted ? (
              <div className="bg-red-50 border border-red-100 rounded-2xl p-10 text-center">
                <div className="text-5xl mb-4">✅</div>
                <h3 className="text-navy-900 font-bold text-xl mb-2" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Message Received</h3>
                <p className="text-slate-600 mb-6">Thank you for contacting Microvision. A member of our team will be in touch with you shortly.</p>
                <a
                  href={`https://wa.me/${COMPANY.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white font-medium px-5 py-3 rounded-xl transition-colors"
                >
                  <MessageCircle size={18} />
                  Also Chat on WhatsApp
                </a>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Full Name *</label>
                    <input
                      required
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Dr. Jane Mwangi"
                      className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-red-600/50 focus:ring-1 focus:ring-red-600/30"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Organization</label>
                    <input
                      type="text"
                      value={form.organization}
                      onChange={(e) => setForm({ ...form, organization: e.target.value })}
                      placeholder="Nairobi General Hospital"
                      className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-red-600/50 focus:ring-1 focus:ring-red-600/30"
                    />
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Email *</label>
                    <input
                      required
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="jane@hospital.co.ke"
                      className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-red-600/50 focus:ring-1 focus:ring-red-600/30"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Phone</label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+254 700 000 000"
                      className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-red-600/50 focus:ring-1 focus:ring-red-600/30"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Message *</label>
                  <textarea
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="How can we help you?"
                    className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-red-600/50 focus:ring-1 focus:ring-red-600/30 resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="flex items-center justify-center gap-2 w-full bg-navy-900 hover:bg-navy-800 text-white font-semibold py-3.5 rounded-xl transition-colors"
                >
                  <Send size={17} />
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

function ContactItem({ icon: Icon, label, children }: { icon: React.ComponentType<{ size?: number; className?: string }>; label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-start gap-4">
      <div className="w-10 h-10 bg-red-50/50 border border-red-100/60 rounded-xl flex items-center justify-center flex-shrink-0">
        <Icon size={18} className="text-red-600" />
      </div>
      <div>
        <p className="text-slate-500 text-xs font-medium mb-0.5">{label}</p>
        {children}
      </div>
    </div>
  )
}
