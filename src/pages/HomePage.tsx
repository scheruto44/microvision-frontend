import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import { ArrowRight, ChevronRight, Shield, Award, Headphones, Users, MessageCircle, FlaskConical, Microscope, Building2, Activity, GraduationCap, Heart } from "lucide-react"
import { COMPANY } from "../data"
import { fetchCategories, fetchSolutions, fetchSettings, getImageUrl } from "../api"

const ICON_MAP: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  FlaskConical,
  Microscope,
  Building2,
  Activity,
  GraduationCap,
  Heart,
}

export default function HomePage() {
  const [categories, setCategories] = useState<any[]>([])
  const [solutions, setSolutions] = useState<any[]>([])
  const [settings, setSettings] = useState<Record<string, string>>({})

  useEffect(() => {
    fetchCategories().then(data => {
      setCategories(data.filter((c: any) => c.featured).slice(0, 8))
    }).catch(console.error)

    fetchSolutions().then(data => {
      setSolutions(data)
    }).catch(console.error)

    fetchSettings().then((data: any[]) => {
      const map: Record<string, string> = {}
      data.forEach((s: any) => { map[s.key] = s.value })
      setSettings(map)
    }).catch(console.error)
  }, [])

  const featuredCategories = categories

  return (
    <div className="pt-16">
      {/* HERO */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        {/* Background image with overlay */}
        <div className="absolute inset-0">
          <img
            src={getImageUrl(settings.hero_image) || "https://images.unsplash.com/photo-1576086213369-97a306d36557?w=1800&h=1000&fit=crop&auto=format"}
            alt="Medical laboratory"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-950/90 via-navy-900/80 to-navy-900/50" />
        </div>

        {/* Subtle grid overlay */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        <div className="relative w-full flex justify-center px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-2xl text-center">
            <p className="text-red-600/60 text-xs font-bold tracking-[0.2em] uppercase mb-6 animate-fade-in">
              Trusted Healthcare Technology Partner
            </p>
            <h1
              className="text-5xl sm:text-6xl font-bold text-white leading-tight mb-6 animate-fade-in"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              Advancing Healthcare Through Better Technology
            </h1>
            <p className="text-slate-300 text-lg leading-relaxed mb-4 animate-fade-in-delay">
              Medical, laboratory and diagnostic equipment trusted by healthcare professionals across Kenya.
            </p>
            <p className="text-slate-400 text-base leading-relaxed mb-10 animate-fade-in-delay">
              Microvision provides reliable healthcare technology, professional technical guidance and dependable support for modern medical and laboratory environments.
            </p>
            <div className="flex flex-wrap gap-4 justify-center animate-fade-in-delay-2">
              <Link
                to="/equipment"
                className="inline-flex items-center gap-2 bg-red-700 hover:bg-red-600 text-white font-semibold px-6 py-3.5 rounded-lg transition-colors"
              >
                Explore Equipment
                <ArrowRight size={18} />
              </Link>
              <Link
                to="/request-quote"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold px-6 py-3.5 rounded-lg transition-colors backdrop-blur-sm"
              >
                Request a Quote
              </Link>
            </div>
          </div>
        </div>

        {/* Scroll hint */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <div className="w-px h-12 bg-gradient-to-b from-transparent to-white/40" />
        </div>
      </section>

      {/* TRUST STATS */}
      <section className="bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-12">
          <div className="text-center mb-8">
            <p className="text-slate-500 text-sm font-medium tracking-widest uppercase">Technology for Modern Healthcare</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { value: "10+", label: "Years in Healthcare Technology" },
              { value: "40+", label: "Equipment Solutions" },
              { value: "Expert", label: "Technical Support" },
              { value: "Trusted", label: "By Healthcare Institutions" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl font-bold text-navy-900 mb-1" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  {stat.value}
                </div>
                <div className="text-slate-500 text-sm leading-tight">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EQUIPMENT CATEGORIES */}
      <section className="bg-slate-50 py-20">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-navy-600 text-xs font-semibold tracking-widest uppercase mb-2">Equipment Catalogue</p>
              <h2 className="text-3xl sm:text-4xl font-bold text-navy-900" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                Explore Our Equipment
              </h2>
              <p className="text-slate-500 mt-3 max-w-xl">
                Comprehensive medical and laboratory equipment for modern healthcare environments.
              </p>
            </div>
            <Link
              to="/equipment"
              className="inline-flex items-center gap-2 text-navy-900 font-semibold hover:text-navy-700 transition-colors shrink-0"
            >
              View All Equipment
              <ChevronRight size={18} />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {featuredCategories.map((cat) => (
              <Link
                key={cat.id}
                to={`/equipment/${cat.id}`}
                className="group bg-white rounded-xl border border-slate-100 overflow-hidden hover:shadow-md hover:border-slate-200 transition-all duration-300"
              >
                <div className="aspect-[4/3] bg-slate-100 overflow-hidden">
                  <img
                    src={getImageUrl(cat.image)}
                    alt={cat.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-navy-900 text-sm mb-1 group-hover:text-red-600 transition-colors" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                    {cat.name}
                  </h3>
                  <p className="text-slate-500 text-xs">{cat.productCount || Math.floor(Math.random() * 10) + 1} products</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SOLUTIONS */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="text-center mb-12">
            <p className="text-navy-600 text-xs font-semibold tracking-widest uppercase mb-2">What We Do</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-navy-900 mb-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              Healthcare Solutions Built Around Your Needs
            </h2>
            <p className="text-slate-500 max-w-2xl mx-auto">
              From laboratory automation to point-of-care diagnostics, we provide tailored equipment solutions for every healthcare environment.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {solutions.map((sol) => {
              const Icon = ICON_MAP[sol.icon] || FlaskConical
              return (
                <Link
                  key={sol.id}
                  to={`/solutions/${sol.id}`}
                  className="group relative bg-slate-50 hover:bg-navy-900 rounded-xl p-6 border border-slate-100 hover:border-navy-900 transition-all duration-300 overflow-hidden"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-red-600/8 group-hover:bg-red-600/12 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors">
                      <Icon size={20} className="text-red-600 group-hover:text-red-600 transition-colors" />
                    </div>
                    <div>
                      <h3 className="font-bold text-navy-900 group-hover:text-white text-base mb-2 transition-colors" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                        {sol.title}
                      </h3>
                      <p className="text-slate-500 group-hover:text-slate-300 text-sm leading-relaxed transition-colors">
                        {sol.description}
                      </p>
                    </div>
                  </div>
                  <div className="mt-4 flex items-center gap-1 text-red-600 group-hover:text-red-600 text-sm font-medium transition-colors">
                    Learn more <ArrowRight size={14} />
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* WHY MICROVISION */}
      <section className="bg-navy-900 py-20">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-red-600/60 text-xs font-semibold tracking-widest uppercase mb-3">Why Microvision</p>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                A Partner You Can Trust
              </h2>
              <p className="text-slate-300 leading-relaxed mb-8">
                We go beyond equipment supply. Microvision provides end-to-end support - from equipment selection and procurement to installation, commissioning, training and ongoing technical service.
              </p>
              <div className="space-y-4">
                {[
                  { icon: Shield, title: "Verified Quality Equipment", desc: "We supply equipment from established manufacturers, with verified specifications and reliable performance." },
                  { icon: Award, title: "Technical Expertise", desc: "Our team provides professional guidance to help you select the right equipment for your specific requirements." },
                  { icon: Headphones, title: "After-Sales Support", desc: "We provide installation, training and ongoing technical support to ensure your equipment performs reliably." },
                  { icon: Users, title: "Long-Term Partnership", desc: "We build lasting relationships with healthcare institutions and grow our service to meet your evolving needs." },
                ].map(({ icon: Icon, title, desc }) => (
                  <div key={title} className="flex gap-4">
                    <div className="w-9 h-9 bg-red-600/8 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Icon size={18} className="text-red-400" />
                    </div>
                    <div>
                      <h4 className="text-white font-semibold text-sm mb-1" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                        {title}
                      </h4>
                      <p className="text-slate-400 text-sm leading-relaxed">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <img
                src={getImageUrl(settings.why_us_image) || "https://images.unsplash.com/photo-1530026405186-ed1f139313f3?w=700&h=500&fit=crop&auto=format"}
                alt="Healthcare professional using laboratory equipment"
                className="rounded-xl w-full object-cover aspect-[4/3]"
              />
              <div className="absolute -bottom-6 -left-6 bg-red-700 text-white p-5 rounded-xl shadow-xl">
                <div className="text-2xl font-bold" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Kenya</div>
                <div className="text-red-100/80 text-sm">Based & Serving</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INDUSTRIES */}
      <section className="bg-slate-50 py-20">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="text-center mb-12">
            <p className="text-navy-600 text-xs font-semibold tracking-widest uppercase mb-2">Industries We Serve</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-navy-900 mb-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              Solutions for Every Healthcare Environment
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              { label: "Hospitals", icon: Building2, to: "/industries/hospitals" },
              { label: "Laboratories", icon: FlaskConical, to: "/industries/laboratories" },
              { label: "Clinics", icon: Activity, to: "/industries/clinics" },
              { label: "Research", icon: Microscope, to: "/industries/research" },
              { label: "Universities", icon: GraduationCap, to: "/industries/universities" },
              { label: "NGOs", icon: Heart, to: "/industries/ngos" },
            ].map(({ label, icon: Icon, to }) => (
              <Link
                key={label}
                to={to}
                className="group bg-white border border-slate-100 hover:border-red-300 hover:shadow-md rounded-xl p-5 text-center transition-all duration-300"
              >
                <div className="w-11 h-11 bg-slate-50 group-hover:bg-red-50 rounded-xl flex items-center justify-center mx-auto mb-3 transition-colors">
                  <Icon size={22} className="text-slate-500 group-hover:text-red-600 transition-colors" />
                </div>
                <p className="text-navy-900 font-semibold text-sm" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  {label}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="bg-red-600 py-16">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 text-center">
          <h2 className="text-3xl font-bold text-white mb-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            Ready to Equip Your Facility?
          </h2>
          <p className="text-red-100 mb-8 max-w-xl mx-auto">
            Contact our team to discuss your equipment requirements. We will help you find the right solution for your healthcare environment.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/request-quote"
              className="inline-flex items-center gap-2 bg-white text-red-700 font-semibold px-6 py-3.5 rounded-lg hover:bg-red-50 transition-colors"
            >
              Request a Quote
              <ArrowRight size={18} />
            </Link>
            <a
              href={`https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent("Hello Microvision, I would like to discuss my equipment requirements.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-white/40 hover:border-white/70 text-white font-semibold px-6 py-3.5 rounded-lg transition-colors"
            >
              <MessageCircle size={18} />
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
