import { Link } from "react-router-dom"
import { Shield, Award, Users, Headphones, Target, Eye, Heart, ChevronRight } from "lucide-react"

export default function AboutPage() {
  return (
    <div className="pt-16 min-h-screen bg-white">
      {/* Hero */}
      <div className="relative bg-navy-900 py-24 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1504439468489-c8920d796a29?w=1600&h=800&fit=crop&auto=format"
            alt="Healthcare professionals"
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <nav className="flex items-center gap-2 text-slate-400 text-sm mb-8">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight size={14} />
            <span className="text-white">About</span>
          </nav>
          <div className="max-w-3xl">
            <p className="text-red-600/60 text-xs font-semibold tracking-widest uppercase mb-3">Our Company</p>
            <h1 className="text-5xl font-bold text-white mb-6" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              Building Better Healthcare Through Technology
            </h1>
            <p className="text-slate-300 text-lg leading-relaxed">
              Microvision Enterprises Ltd is a Kenyan healthcare technology company specializing in the supply and support of medical, laboratory and diagnostic equipment for healthcare institutions across Kenya and the wider East African region.
            </p>
          </div>
        </div>
      </div>

      {/* Who We Are */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-navy-600 text-xs font-semibold tracking-widest uppercase mb-3">Who We Are</p>
              <h2 className="text-3xl font-bold text-navy-900 mb-6" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                A Trusted Healthcare Technology Partner
              </h2>
              <div className="space-y-4 text-slate-600 leading-relaxed">
                <p>
                  Microvision Enterprises Ltd is dedicated to improving healthcare outcomes through the provision of reliable, high-quality medical and laboratory equipment. We work with hospitals, medical laboratories, clinics, research institutions, universities and public health programs.
                </p>
                <p>
                  Our approach goes beyond simple equipment supply. We serve as a technology partner - supporting our clients from initial equipment selection through procurement, installation, staff training and ongoing technical service.
                </p>
                <p>
                  We believe that access to the right diagnostic and laboratory technology is fundamental to quality healthcare. Our mission is to help healthcare institutions in Kenya and across Africa access this technology dependably.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <img
                src="https://images.unsplash.com/photo-1582719471384-894fbb16e074?w=500&h=400&fit=crop&auto=format"
                alt="Laboratory equipment"
                className="rounded-xl w-full h-48 object-cover"
              />
              <img
                src="https://images.unsplash.com/photo-1576086213369-97a306d36557?w=500&h=400&fit=crop&auto=format"
                alt="Medical laboratory"
                className="rounded-xl w-full h-48 object-cover mt-8"
              />
              <img
                src="https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=500&h=400&fit=crop&auto=format"
                alt="Healthcare technology"
                className="rounded-xl w-full h-48 object-cover"
              />
              <img
                src="https://images.unsplash.com/photo-1585823190741-80e2aa3cf33c?w=500&h=400&fit=crop&auto=format"
                alt="Laboratory analysis"
                className="rounded-xl w-full h-48 object-cover mt-8"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-slate-50 py-20">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl p-8 border border-slate-100">
              <div className="w-12 h-12 bg-navy-900 rounded-xl flex items-center justify-center mb-5">
                <Target size={22} className="text-red-400" />
              </div>
              <h3 className="text-xl font-bold text-navy-900 mb-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Our Mission</h3>
              <p className="text-slate-600 leading-relaxed">
                To provide healthcare institutions across Kenya and Africa with reliable, high-quality medical and laboratory equipment, supported by professional technical expertise and dependable after-sales service - enabling better diagnostic outcomes for patients.
              </p>
            </div>
            <div className="bg-navy-900 rounded-2xl p-8">
              <div className="w-12 h-12 bg-red-600/8 rounded-xl flex items-center justify-center mb-5">
                <Eye size={22} className="text-red-400" />
              </div>
              <h3 className="text-xl font-bold text-white mb-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Our Vision</h3>
              <p className="text-slate-300 leading-relaxed">
                To be the leading healthcare technology partner in East Africa - recognized for the quality of our equipment, the reliability of our service and our commitment to improving healthcare capabilities across the region.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="text-center mb-12">
            <p className="text-navy-600 text-xs font-semibold tracking-widest uppercase mb-2">What Drives Us</p>
            <h2 className="text-3xl font-bold text-navy-900" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Core Values</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Shield, title: "Integrity", desc: "We provide honest guidance, verified information and transparent service. We never compromise on the quality of the equipment we supply." },
              { icon: Award, title: "Quality", desc: "We supply equipment from established manufacturers and maintain high standards across our entire operation, from procurement to after-sales support." },
              { icon: Users, title: "Partnership", desc: "We build long-term relationships with our clients, growing our understanding of their needs and our service to meet them over time." },
              { icon: Heart, title: "Impact", desc: "We are motivated by the real-world impact of better diagnostics and laboratory capabilities on patient outcomes across Africa." },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="bg-slate-50 rounded-xl p-6 border border-slate-100">
                <div className="w-10 h-10 bg-red-600/8 rounded-lg flex items-center justify-center mb-4">
                  <Icon size={20} className="text-red-600" />
                </div>
                <h3 className="font-bold text-navy-900 mb-3" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Microvision */}
      <section className="bg-navy-900 py-20">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="text-center mb-12">
            <p className="text-red-600/60 text-xs font-semibold tracking-widest uppercase mb-2">Why Choose Us</p>
            <h2 className="text-3xl font-bold text-white" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              Why Microvision
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: Shield, title: "Verified Equipment", desc: "We supply equipment from established manufacturers with verifiable track records." },
              { icon: Award, title: "Technical Expertise", desc: "Our team provides professional guidance for equipment selection, tailored to your specific environment." },
              { icon: Headphones, title: "After-Sales Support", desc: "We provide installation, commissioning, staff training and ongoing technical maintenance support." },
              { icon: Users, title: "Local Presence", desc: "We are based in Nairobi with the ability to serve facilities across Kenya and the wider region." },
              { icon: Target, title: "Tailored Solutions", desc: "We do not apply a one-size-fits-all approach. We assess your needs and recommend appropriate equipment." },
              { icon: Heart, title: "Commitment", desc: "We are committed to long-term client relationships, not one-off transactions." },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="flex gap-4">
                <div className="w-9 h-9 bg-red-600/8 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Icon size={18} className="text-red-400" />
                </div>
                <div>
                  <h3 className="font-semibold text-white text-sm mb-1" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 text-center">
          <h2 className="text-2xl font-bold text-navy-900 mb-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            Ready to discuss your equipment requirements?
          </h2>
          <p className="text-slate-500 mb-8">Our team is ready to help you find the right solution.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/contact" className="bg-navy-900 text-white font-semibold px-6 py-3 rounded-lg hover:bg-navy-800 transition-colors">
              Contact Us
            </Link>
            <Link to="/request-quote" className="border border-slate-200 text-navy-900 font-semibold px-6 py-3 rounded-lg hover:border-slate-300 transition-colors">
              Request a Quote
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
