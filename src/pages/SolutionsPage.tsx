import { useState, useEffect } from "react"
import { Link, useParams } from "react-router-dom"
import { FlaskConical, Microscope, Building2, Activity, GraduationCap, ArrowRight, Check, ChevronRight } from "lucide-react"
import { fetchSolutions } from "../api"

const ICON_MAP: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  FlaskConical, Microscope, Building2, Activity, GraduationCap,
}

const SOLUTION_DETAILS: Record<string, {
  hero: string
  problem: string
  solutionDetail: string
  equipment: string[]
  benefits: string[]
  applications: string[]
  image: string
}> = {
  laboratory: {
    hero: "Complete laboratory equipment solutions for medical, clinical and research laboratories of all sizes.",
    problem: "Modern medical laboratories require reliable, high-throughput equipment that delivers accurate results consistently. Outdated manual processes and equipment failures directly impact patient care and laboratory efficiency.",
    solutionDetail: "Microvision provides end-to-end laboratory equipment solutions - from automated chemistry and hematology analyzers to complete urinalysis workstations - tailored to your laboratory volume and testing requirements.",
    equipment: ["Chemistry Analyzers", "Hematology Analyzers", "Urine Analyzers", "Coagulation Analyzers", "Electrolyte Analyzers"],
    benefits: ["Increased laboratory throughput", "Reduced manual processing time", "Consistent and reliable results", "Comprehensive test menu coverage", "Professional installation and training support"],
    applications: ["Clinical chemistry", "Complete blood count", "Urinalysis", "Hemostasis testing", "Electrolyte analysis"],
    image: "https://images.unsplash.com/photo-1582719471384-894fbb16e074?w=900&h=600&fit=crop&auto=format",
  },
  diagnostics: {
    hero: "Advanced diagnostic platforms enabling rapid and accurate testing for clinical and point-of-care settings.",
    problem: "Diagnostic accuracy and speed are critical to effective clinical decision-making. Healthcare facilities need diagnostic solutions that deliver quantitative, reliable results across a range of critical biomarkers.",
    solutionDetail: "Microvision supplies immunofluorescence analyzers, rapid diagnostic platforms and clinical chemistry systems that support accurate, fast diagnostic workflows in hospital departments, diagnostic centers and clinics.",
    equipment: ["Immunofluorescence Analyzers", "Chemistry Analyzers", "Hemoglobin Meters", "Blood Glucose Equipment"],
    benefits: ["Rapid turnaround for critical decisions", "Quantitative results", "Broad biomarker test menu", "Suitable for multiple care settings"],
    applications: ["Cardiac biomarkers", "Inflammatory markers", "Thyroid function", "Hormonal testing", "Sepsis screening"],
    image: "https://images.unsplash.com/photo-1576086213369-97a306d36557?w=900&h=600&fit=crop&auto=format",
  },
  hospitals: {
    hero: "Comprehensive medical and laboratory equipment for hospital departments, from emergency to wards.",
    problem: "Hospitals require diverse equipment across departments - from high-throughput central laboratory analyzers to rapid bedside diagnostic tools and specialized ward equipment.",
    solutionDetail: "Microvision works with hospital procurement teams and laboratory managers to provide tailored equipment solutions that meet departmental specifications, budget requirements and service expectations.",
    equipment: ["Chemistry Analyzers", "Hematology Analyzers", "Immunofluorescence Analyzers", "Diagnostic Equipment", "Ultrasound & Imaging"],
    benefits: ["Department-specific recommendations", "Scalable for hospital volumes", "Installation and commissioning support", "Staff training programs", "Technical service agreements"],
    applications: ["Central laboratory", "Emergency department", "Intensive care", "Outpatient wards", "Maternity and paediatrics"],
    image: "https://images.unsplash.com/photo-1504439468489-c8920d796a29?w=900&h=600&fit=crop&auto=format",
  },
  "point-of-care": {
    hero: "Portable and rapid diagnostic tools for bedside testing, primary care and remote health environments.",
    problem: "Not every healthcare setting has access to a full central laboratory. Primary care facilities, outreach programs and emergency settings need portable, easy-to-use diagnostic solutions that deliver reliable results at the point of care.",
    solutionDetail: "Microvision supplies compact, portable analyzers and rapid test platforms designed for point-of-care use - combining clinical-grade accuracy with operational simplicity for non-laboratory settings.",
    equipment: ["Immunofluorescence Analyzers (portable)", "Hemoglobin Meters", "Blood Glucose Equipment", "Rapid Test Readers"],
    benefits: ["Results at the point of care", "No central laboratory required", "Minimal sample preparation", "Battery-operated options for field use", "Simple operation for non-laboratory staff"],
    applications: ["Primary care", "Outreach programs", "Emergency triage", "Remote settings", "Community health screening"],
    image: "https://images.unsplash.com/photo-1585823190741-80e2aa3cf33c?w=900&h=600&fit=crop&auto=format",
  },
  research: {
    hero: "Precision laboratory instruments for research institutions, universities and scientific training programs.",
    problem: "Research institutions and academic programs need precision instruments capable of supporting advanced scientific work, clinical research and student training simultaneously.",
    solutionDetail: "Microvision provides laboratory instruments suitable for research environments - from precision analyzers to educational microscopes - supported by comprehensive technical service and calibration support.",
    equipment: ["Microscopes", "Chemistry Analyzers", "Hematology Analyzers", "Immunofluorescence Analyzers"],
    benefits: ["Research-grade precision", "Educational training support", "Service and calibration programs", "Technical documentation", "Long-term supply partnerships"],
    applications: ["Clinical research", "Biomedical science education", "Epidemiological studies", "Laboratory training", "Scientific research"],
    image: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=900&h=600&fit=crop&auto=format",
  },
}

export default function SolutionsPage() {
  const { solutionId } = useParams<{ solutionId: string }>()
  const [solutions, setSolutions] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchSolutions().then(s => {
      setSolutions(s)
      setLoading(false)
    }).catch(err => {
      console.error(err)
      setLoading(false)
    })
  }, [])

  if (loading) {
    return <div className="pt-16 min-h-screen flex items-center justify-center text-slate-500">Loading solutions...</div>
  }

  // If a specific solution is requested, show solution detail
  if (solutionId) {
    const solution = solutions.find((s) => s.id === solutionId)
    const detail = solutionId ? SOLUTION_DETAILS[solutionId] : null

    // Solution detail page
    if (solution && detail) {
      const Icon = ICON_MAP[solution.icon] || FlaskConical
      return (
        <div className="pt-16 min-h-screen bg-white">
          <div className="bg-navy-900 py-20">
            <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
              <nav className="flex items-center gap-2 text-slate-400 text-sm mb-6">
                <Link to="/" className="hover:text-white">Home</Link>
                <ChevronRight size={14} />
                <Link to="/solutions" className="hover:text-white">Solutions</Link>
                <ChevronRight size={14} />
                <span className="text-white">{solution.title}</span>
              </nav>
              <div className="flex items-start gap-5">
                <div className="w-14 h-14 bg-red-600/8 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Icon size={28} className="text-red-400" />
                </div>
                <div>
                  <h1 className="text-4xl font-bold text-white mb-3" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{solution.title}</h1>
                  <p className="text-slate-300 text-lg max-w-2xl">{detail.hero}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-16">
            <div className="grid lg:grid-cols-3 gap-12">
              <div className="lg:col-span-2 space-y-10">
                <div>
                  <h2 className="text-xl font-bold text-navy-900 mb-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>The Challenge</h2>
                  <p className="text-slate-600 leading-relaxed">{detail.problem}</p>
                </div>
                <div>
                  <h2 className="text-xl font-bold text-navy-900 mb-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Our Solution</h2>
                  <p className="text-slate-600 leading-relaxed">{detail.solutionDetail}</p>
                </div>
                <div>
                  <h2 className="text-xl font-bold text-navy-900 mb-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Key Benefits</h2>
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
                <img src={detail.image} alt={solution.title} className="rounded-xl w-full object-cover aspect-video" />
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
                  <h3 className="font-bold text-white mb-3" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Request Information</h3>
                  <p className="text-slate-400 text-sm mb-4">Talk to our team about this solution and how we can help your facility.</p>
                  <Link to="/request-quote" className="block w-full bg-red-700 hover:bg-red-600 text-white font-semibold text-center py-3 rounded-lg transition-colors text-sm">
                    Request a Quote
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      )
    }
  }

  // Solutions overview
  return (
    <div className="pt-16 min-h-screen bg-white">
      <div className="bg-navy-900 py-20">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <nav className="flex items-center gap-2 text-slate-400 text-sm mb-6">
            <Link to="/" className="hover:text-white">Home</Link>
            <ChevronRight size={14} />
            <span className="text-white">Solutions</span>
          </nav>
          <h1 className="text-5xl font-bold text-white mb-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            Healthcare Solutions Built Around Your Needs
          </h1>
          <p className="text-slate-300 text-lg max-w-2xl">
            From laboratory automation to point-of-care diagnostics, we provide tailored equipment solutions for every healthcare environment.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {solutions.map((sol) => {
            const Icon = ICON_MAP[sol.icon] || FlaskConical
            return (
              <Link
                key={sol.id}
                to={`/solutions/${sol.id}`}
                className="group bg-slate-50 hover:bg-navy-900 border border-slate-100 hover:border-navy-900 rounded-2xl p-8 transition-all duration-300"
              >
                <div className="w-12 h-12 bg-red-600/8 group-hover:bg-red-600/12 rounded-xl flex items-center justify-center mb-5 transition-colors">
                  <Icon size={24} className="text-red-600 group-hover:text-red-600 transition-colors" />
                </div>
                <h2 className="text-xl font-bold text-navy-900 group-hover:text-white mb-3 transition-colors" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  {sol.title}
                </h2>
                <p className="text-slate-500 group-hover:text-slate-300 text-sm leading-relaxed mb-5 transition-colors">{sol.description}</p>
                <div className="flex flex-wrap gap-2">
                  {sol.industries.map((ind) => (
                    <span key={ind} className="text-xs bg-white group-hover:bg-white/10 text-slate-600 group-hover:text-slate-300 px-2.5 py-1 rounded-full border border-slate-200 group-hover:border-white/10 transition-all">
                      {ind}
                    </span>
                  ))}
                </div>
                <div className="mt-5 flex items-center gap-1.5 text-red-600 group-hover:text-red-600 text-sm font-medium transition-colors">
                  Learn more <ArrowRight size={14} />
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </div>
  )
}
