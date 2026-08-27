import { useState, useEffect } from "react"
import { Link, useParams } from "react-router-dom"
import { FlaskConical, Microscope, Building2, Activity, GraduationCap, Heart, ArrowRight, Check, ChevronRight } from "lucide-react"
import { fetchIndustries, getImageUrl } from "../api"

const ICON_MAP: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  FlaskConical, Microscope, Building2, Activity, GraduationCap, Heart,
}

const INDUSTRY_DETAILS: Record<string, {
  description: string
  challenges: string[]
  equipment: string[]
  benefits: string[]
  image: string
}> = {
  hospitals: {
    description: "Hospitals require diverse, high-performance equipment across multiple departments. From central laboratory automation to rapid bedside diagnostics, Microvision supports hospital procurement teams with reliable equipment and comprehensive service.",
    challenges: ["High patient volumes requiring fast turnaround", "Multiple departments with different equipment needs", "Reliable service and minimal downtime requirements", "Budget management across departments"],
    equipment: ["Chemistry Analyzers", "Hematology Analyzers", "Immunofluorescence Analyzers", "Urine Analyzers", "Diagnostic Equipment"],
    benefits: ["Department-specific equipment recommendations", "High-throughput systems for busy hospitals", "Installation and commissioning support", "Staff training programs", "Technical service agreements"],
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=900&h=600&fit=crop&auto=format",
  },
  laboratories: {
    description: "Reference and standalone medical laboratories need reliable high-throughput analyzers that minimize manual processes, reduce turnaround times and maintain consistent quality. Microvision equips laboratories with comprehensive analyzer platforms and full workflow support.",
    challenges: ["High sample volumes requiring automation", "Wide test menu requirements", "Quality control and accreditation compliance", "Efficient reagent and consumable management"],
    equipment: ["Chemistry Analyzers", "Hematology Analyzers", "Coagulation Analyzers", "Urine Analyzers", "Electrolyte Analyzers"],
    benefits: ["Automated high-throughput workflows", "Comprehensive test menu coverage", "Quality control integration", "LIS connectivity support", "Staff training and competency support"],
    image: "https://images.unsplash.com/photo-1582719471384-894fbb16e074?w=900&h=600&fit=crop&auto=format",
  },
  clinics: {
    description: "Clinics and outpatient centers need compact, easy-to-operate diagnostic equipment that delivers reliable results without requiring a full laboratory infrastructure. Microvision provides appropriate solutions for outpatient and primary care settings.",
    challenges: ["Limited laboratory space", "Non-specialist operators", "Cost-effective equipment requirements", "Rapid result requirements for consultations"],
    equipment: ["Point-of-care Analyzers", "Hemoglobin Meters", "Blood Glucose Equipment", "Rapid Test Readers", "Compact Chemistry Analyzers"],
    benefits: ["Compact systems for limited space", "Simple operation for non-specialist staff", "Fast results for clinical consultations", "Affordable entry-level options", "Technical support"],
    image: "https://images.unsplash.com/photo-1504439468489-c8920d796a29?w=900&h=600&fit=crop&auto=format",
  },
  research: {
    description: "Research institutions require precision instruments capable of supporting advanced scientific studies, clinical trials and longitudinal research programs. Microvision supports research procurement teams with appropriate equipment and documentation.",
    challenges: ["Precision and reproducibility requirements", "Specialized test menus for research protocols", "Calibration and quality documentation needs", "Long-term supply continuity"],
    equipment: ["Microscopes", "Chemistry Analyzers", "Hematology Analyzers", "Immunofluorescence Analyzers", "Specialized Laboratory Equipment"],
    benefits: ["Research-grade precision instruments", "Technical documentation and calibration support", "Long-term supply partnerships", "Equipment suitable for research protocols", "Scientific technical support"],
    image: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=900&h=600&fit=crop&auto=format",
  },
  universities: {
    description: "Medical schools, nursing colleges and biomedical science programs need educational laboratory equipment that provides students with hands-on experience using professional-grade instruments in a structured training environment.",
    challenges: ["High-use educational environments", "Multiple concurrent users", "Training on professional equipment", "Budget constraints in educational institutions"],
    equipment: ["Microscopes", "Chemistry Analyzers", "Hematology Analyzers", "Educational Laboratory Equipment"],
    benefits: ["Educational-grade equipment with professional features", "Durable for high-use training environments", "Staff training and demonstration support", "Cost-effective educational options", "Curriculum-aligned equipment selection"],
    image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=900&h=600&fit=crop&auto=format",
  },
  ngos: {
    description: "NGOs and public health programs operating in resource-limited environments need portable, robust diagnostic equipment that delivers reliable results in the field. Microvision provides point-of-care solutions appropriate for outreach and community health programs.",
    challenges: ["Remote and resource-limited settings", "Non-specialist field operators", "Battery and power constraints", "Durability requirements for field conditions"],
    equipment: ["Portable Immunofluorescence Analyzers", "Hemoglobin Meters", "Blood Glucose Equipment", "Rapid Diagnostic Tests"],
    benefits: ["Portable and battery-operated options", "Simple operation for field workers", "Durable for field conditions", "Training and competency programs", "Competitive pricing for NGO budgets"],
    image: "https://images.unsplash.com/photo-1582560475093-ba66accbc095?w=900&h=600&fit=crop&auto=format",
  },
}

export default function IndustriesPage() {
  const { industryId } = useParams<{ industryId: string }>()
  const [industries, setIndustries] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchIndustries().then(i => {
      setIndustries(i)
      setLoading(false)
    }).catch(err => {
      console.error(err)
      setLoading(false)
    })
  }, [])

  if (loading) {
    return <div className="pt-16 min-h-screen flex items-center justify-center text-slate-500">Loading industries...</div>
  }

  const industry = industries.find((i) => i.id === industryId)
  const detail = industryId ? INDUSTRY_DETAILS[industryId] : null

  if (industry && detail) {
    const Icon = ICON_MAP[industry.icon] || Building2
    return (
      <div className="pt-16 min-h-screen bg-white">
        <div className="bg-navy-900 py-20">
          <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
            <nav className="flex items-center gap-2 text-slate-400 text-sm mb-6">
              <Link to="/" className="hover:text-white">Home</Link>
              <ChevronRight size={14} />
              <Link to="/industries" className="hover:text-white">Industries</Link>
              <ChevronRight size={14} />
              <span className="text-white">{industry.name}</span>
            </nav>
            <div className="flex items-start gap-5">
              <div className="w-14 h-14 bg-red-600/8 rounded-xl flex items-center justify-center flex-shrink-0">
                <Icon size={28} className="text-red-400" />
              </div>
              <div>
                <h1 className="text-4xl font-bold text-white mb-3" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{industry.name}</h1>
                <p className="text-slate-300 text-lg max-w-2xl">{detail.description}</p>
              </div>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-16 grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-10">
            <div>
              <h2 className="text-xl font-bold text-navy-900 mb-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Common Challenges</h2>
              <ul className="space-y-2.5">
                {detail.challenges.map((c) => (
                  <li key={c} className="flex items-start gap-3 text-slate-600 text-sm">
                    <div className="w-1.5 h-1.5 bg-navy-900 rounded-full mt-1.5 flex-shrink-0" />
                    {c}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-xl font-bold text-navy-900 mb-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>How We Help</h2>
              <ul className="space-y-2.5">
                {detail.benefits.map((b) => (
                  <li key={b} className="flex items-start gap-3">
                    <div className="w-5 h-5 bg-red-600/8 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check size={11} className="text-red-600" />
                    </div>
                    <span className="text-slate-600 text-sm">{b}</span>
                  </li>
                ))}
              </ul>
            </div>
            <img src={detail.image} alt={industry.name} className="rounded-xl w-full object-cover aspect-video" />
          </div>
          <div className="space-y-6">
            <div className="bg-slate-50 rounded-xl p-6 border border-slate-100">
              <h3 className="font-bold text-navy-900 mb-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Relevant Equipment</h3>
              <ul className="space-y-2">
                {detail.equipment.map((eq) => (
                  <li key={eq} className="flex items-center gap-2 text-sm text-slate-600">
                    <div className="w-1.5 h-1.5 bg-red-500 rounded-full" />
                    {eq}
                  </li>
                ))}
              </ul>
              <Link to="/equipment" className="mt-4 flex items-center gap-1.5 text-red-600 text-sm font-medium hover:text-navy-800">
                Browse Equipment <ArrowRight size={14} />
              </Link>
            </div>
            <div className="bg-navy-900 rounded-xl p-6">
              <h3 className="font-bold text-white mb-3" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Discuss Your Needs</h3>
              <p className="text-slate-400 text-sm mb-4">Contact our team to discuss the specific equipment requirements for your facility.</p>
              <Link to="/request-quote" className="block w-full bg-red-700 hover:bg-red-600 text-white font-semibold text-center py-3 rounded-lg transition-colors text-sm">
                Request a Quote
              </Link>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="pt-16 min-h-screen bg-white">
      <div className="bg-navy-900 py-20">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <nav className="flex items-center gap-2 text-slate-400 text-sm mb-6">
            <Link to="/" className="hover:text-white">Home</Link>
            <ChevronRight size={14} />
            <span className="text-white">Industries</span>
          </nav>
          <h1 className="text-5xl font-bold text-white mb-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            Solutions for Every Healthcare Environment
          </h1>
          <p className="text-slate-300 text-lg max-w-2xl">
            We serve a wide range of healthcare institutions - from hospitals and laboratories to NGOs and universities.
          </p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {industries.map((ind) => {
            const Icon = ICON_MAP[ind.icon] || Building2
            const detail = INDUSTRY_DETAILS[ind.id]
            return (
              <Link
                key={ind.id}
                to={`/industries/${ind.id}`}
                className="group relative overflow-hidden rounded-2xl border border-slate-100 hover:shadow-lg transition-all duration-300"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img src={getImageUrl(ind.image)} alt={ind.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-navy-950/20 to-transparent" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-8 h-8 bg-red-600/12 rounded-lg flex items-center justify-center">
                      <Icon size={16} className="text-red-400" />
                    </div>
                    <h3 className="font-bold text-white" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{ind.name}</h3>
                  </div>
                  <p className="text-slate-300 text-xs leading-relaxed line-clamp-2">{ind.description}</p>
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </div>
  )
}
