import { Link } from "react-router-dom"
import { MessageCircle, Phone, Mail, MapPin, Clock } from "lucide-react"
import { COMPANY } from "../data"

export default function Footer() {
  return (
    <footer className="bg-navy-900 text-white">
      <div className="px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <img src="/image.png" alt="Microvision Enterprises" className="h-12 w-auto" />
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              A trusted healthcare technology partner providing medical, laboratory and diagnostic equipment to healthcare institutions across Kenya.
            </p>
            <a
              href={`https://wa.me/${COMPANY.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-red-700 hover:bg-red-600 text-white text-sm font-medium px-4 py-2.5 rounded-lg transition-colors"
            >
              <MessageCircle size={15} />
              Chat on WhatsApp
            </a>
          </div>

          {/* Equipment */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4 tracking-wide">Equipment</h4>
            <ul className="space-y-2.5">
              {[
                ["Chemistry Analyzers", "/equipment/chemistry-analyzers"],
                ["Hematology Analyzers", "/equipment/hematology-analyzers"],
                ["Coagulation Analyzers", "/equipment/coagulation-analyzers"],
                ["Immunofluorescence", "/equipment/immunofluorescence"],
                ["Urine Analyzers", "/equipment/urine-analyzers"],
                ["Microscopes", "/equipment/microscopes"],
                ["All Equipment", "/equipment"],
              ].map(([label, to]) => (
                <li key={to}>
                  <Link to={to} className="text-slate-400 hover:text-white text-sm transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4 tracking-wide">Company</h4>
            <ul className="space-y-2.5">
              {[
                ["About Microvision", "/about"],
                ["Solutions", "/solutions"],
                ["Industries", "/industries"],
                ["Brands & Partners", "/brands"],

                ["Resources", "/resources"],
                ["Contact", "/contact"],
              ].map(([label, to]) => (
                <li key={to}>
                  <Link to={to} className="text-slate-400 hover:text-white text-sm transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4 tracking-wide">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <Phone size={14} className="text-red-600/50 mt-0.5 flex-shrink-0" />
                <a href={`tel:${COMPANY.phone}`} className="text-slate-400 hover:text-white text-sm transition-colors">
                  {COMPANY.phone}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={14} className="text-red-600/50 mt-0.5 flex-shrink-0" />
                <a href={`mailto:${COMPANY.email}`} className="text-slate-400 hover:text-white text-sm transition-colors">
                  {COMPANY.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={14} className="text-red-600/50 mt-0.5 flex-shrink-0" />
                <span className="text-slate-400 text-sm">{COMPANY.location}</span>
              </li>
              <li className="flex items-start gap-3">
                <Clock size={14} className="text-red-600/50 mt-0.5 flex-shrink-0" />
                <span className="text-slate-400 text-sm">{COMPANY.hours}</span>
              </li>
            </ul>
            <div className="mt-6">
              <Link
                to="/request-quote"
                className="block w-full bg-navy-800 hover:bg-navy-700 border border-navy-700 text-white text-center text-sm font-medium py-2.5 rounded-lg transition-colors"
              >
                Request a Quote
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-navy-800">
        <div className="px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-slate-500 text-xs">
            © {new Date().getFullYear()} Microvision Enterprises Ltd. All rights reserved.
          </p>
          <p className="text-slate-600 text-xs">
            Nairobi, Kenya · Medical & Laboratory Equipment
          </p>
        </div>
      </div>
    </footer>
  )
}
