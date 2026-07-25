import React from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import {
  Cpu, Wrench, ShieldCheck, RefreshCcw, Printer, Monitor,
  ArrowRight, CheckCircle, Phone
} from "lucide-react";
import service1 from "../assets/serviceimg/service1.jpg"
import service2 from "../assets/serviceimg/service2.jpg"
import service3 from "../assets/serviceimg/service3.jpg"
import service4 from "../assets/serviceimg/service4.jpg"
import service5 from "../assets/serviceimg/service5.jpg"
import service6 from "../assets/serviceimg/service6.jpg"

const SERVICES = [
  {
    id: "SRV-01",
    icon: Cpu,
    title: "Motherboard Repairing",
    desc: "Chip-level motherboard diagnosis using BGA stations. IC replacement, BIOS reprogramming, and dead board recovery with industrial precision tools.",
    specs: ["BGA Station", "Micro-Soldering", "Power IC Fix"],
    img: service1,
  },
  {
    id: "SRV-02",
    icon: Wrench,
    title: "Laptop Repairing",
    desc: "Complete laptop restoration — screen, keyboard, hinge, SSD upgrade, thermal service. We handle Dell, HP, Lenovo, Apple MacBook and more.",
    specs: ["All Brands", "Screen Fix", "SSD / RAM Upgrade"],
    img:service2,
  },
  {
    id: "SRV-03",
    icon: ShieldCheck,
    title: "AMC Contract",
    desc: "Annual Maintenance Contract for offices and schools. Quarterly audits, on-site visits, priority support, and network security updates.",
    specs: ["Quarterly Audit", "On-Site Visit", "Priority Queue"],
    img: service3
  },
  {
    id: "SRV-04",
    icon: RefreshCcw,
    title: "Old Sale & Purchase",
    desc: "Certified refurbished laptops and desktops. 40-point quality check, data sanitization, buy-back deals, and bulk corporate supply available.",
    specs: ["40-Point QC", "Data Wipe", "90-Day Warranty"],
    img: service4
  },
  {
    id: "SRV-05",
    icon: Printer,
    title: "Toner & Printer Repair",
    desc: "Laser printer servicing with high-density polymer toner refilling. Drum replacement, logic board repair, and smudge-free output calibration.",
    specs: ["Toner Refill", "Drum Repair", "Logic Fix"],
    img: service5
  },
  {
    id: "SRV-06",
    icon: Monitor,
    title: "Desktop Repair",
    desc: "Desktop troubleshooting — SMPS repair, motherboard fix, hard disk cloning, OS installation, virus removal, and custom PC assembly services.",
    specs: ["SMPS Fix", "Disk Cloning", "Custom Build"],
    img: service6
  }
];

export default function Services() {
  return (
    <>
      <Helmet>
  <title>
    Computer Repair Services in Surat | Laptop, Desktop, Printer & CCTV Repair | Core Computer
  </title>

  <meta
    name="description"
    content="Core Computer Surat provides professional laptop repair, desktop repair, motherboard repairing, printer repair, AMC contracts, CCTV services, old laptop buying & selling, and IT support in Surat."
  />

  <meta
    name="keywords"
    content="Computer Repair Surat, Laptop Repair Surat, Desktop Repair Surat, Motherboard Repair, Printer Repair, AMC Services, CCTV Installation Surat, IT Support Surat, Core Computer Surat"
  />

  <meta name="author" content="Core Computer & CCTV" />
  <meta name="robots" content="index, follow" />
  <meta name="language" content="English" />

  <link
    rel="canonical"
    href="https://yourdomain.com/services"
  />

  {/* Open Graph */}
  <meta property="og:type" content="website" />
  <meta
    property="og:title"
    content="Computer Repair Services in Surat | Core Computer"
  />
  <meta
    property="og:description"
    content="Expert laptop, desktop, motherboard, printer repair, AMC contracts and CCTV services in Surat."
  />
  <meta
    property="og:url"
    content="https://yourdomain.com/services"
  />
  <meta
    property="og:image"
    content="https://yourdomain.com/og-services.jpg"
  />
  <meta property="og:site_name" content="Core Computer & CCTV" />

  {/* Twitter */}
  <meta name="twitter:card" content="summary_large_image" />
  <meta
    name="twitter:title"
    content="Computer Repair Services in Surat | Core Computer"
  />
  <meta
    name="twitter:description"
    content="Professional laptop, desktop, printer and motherboard repair services in Surat."
  />
  <meta
    name="twitter:image"
    content="https://yourdomain.com/og-services.jpg"
  />
  <script type="application/ld+json">
{JSON.stringify({
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Computer Repair Services",
  provider: {
    "@type": "LocalBusiness",
    name: "Core Computer & CCTV"
  },
  areaServed: "Surat",
  serviceType: [
    "Laptop Repair",
    "Desktop Repair",
    "Motherboard Repair",
    "Printer Repair",
    "AMC Contract",
    "CCTV Installation"
  ]
})}
</script>
</Helmet>

      <main className="bg-white min-h-screen font-sans">

        {/* ===== HERO BANNER ===== */}
        <section className="relative h-[320px] md:h-[400px] flex items-center justify-center overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1400&q=80"
            alt="Workshop"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-blue-950/80 via-blue-900/70 to-blue-950/90" />

          <div className="relative z-10 text-center px-6">
            <nav className="text-xs md:text-sm text-sky-300 mb-4 tracking-wide font-medium">
              Home <span className="mx-2">/</span> Services
            </nav>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white tracking-tight leading-none">
              Services
            </h1>
            <div className="w-16 h-1 bg-sky-400 mx-auto mt-6" />
          </div>
        </section>

        {/* ===== INTRO ===== */}
        <section className="max-w-6xl mx-auto px-6 pt-16 pb-8 text-center">
          <h2 className="text-2xl md:text-3xl font-black text-gray-900 tracking-tight">
            Complete Repair & Service Solutions
          </h2>
          <p className="mt-4 text-gray-500 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
            From chip-level motherboard engineering to enterprise AMC contracts — 
            we provide industrial-grade repair services with quick turnaround.
          </p>
        </section>

        {/* ===== SERVICE CARDS (Icon Fully Visible Inside) ===== */}
        <section className="max-w-6xl mx-auto px-6 pb-20">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

            {SERVICES.map((service) => {
              const Icon = service.icon;

              return (
                <article
                  key={service.id}
                  className="group bg-white  shadow-[0_4px_25px_-8px_rgba(14,165,233,0.15)] border border-sky-50 overflow-hidden hover:shadow-[0_20px_50px_-12px_rgba(14,165,233,0.25)] hover:-translate-y-1.5 transition-all duration-300"
                >
                  {/* Image Area - Clean, no overlap */}
                  <div className="relative h-52 overflow-hidden">
                    <img
                      src={service.img}
                      alt={service.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                    
                    {/* Service Code Badge - Clean inside image */}
                    <div className="absolute top-4 left-4 bg-sky-600 text-white px-3 py-1 text-[10px] font-black tracking-wider shadow-md">
                      {service.id}
                    </div>
                  </div>

                  {/* Content Area - Icon fully visible inside */}
                  {/* Content Area */}
<div className=" pb-7 px-6 text-center relative">

  {/* Icon - Fully Visible, Slightly Up, No Overlap */}
  <div className="flex justify-center mb-5  relative z-10 -translate-y-4">
    <div className="w-14 h-14 bg-gradient-to-br from-sky-500 to-blue-700  flex items-center justify-center text-white shadow-xl shadow-sky-600/20 ring-[3px] ring-white group-hover:rotate-6 transition-transform duration-300">
      <Icon size={22} strokeWidth={2.5} />
    </div>
  </div>

  <h3 className="text-xl font-black text-gray-900 tracking-tight mb-2">
    {service.title}
  </h3>
                    <p className="text-[13px] text-gray-500 leading-relaxed mb-4">
                      {service.desc}
                    </p>

                    {/* Specs Tags */}
                    <div className="flex flex-wrap justify-center gap-2 mb-5">
                      {service.specs.map((spec) => (
                        <span key={spec} className="text-[10px] font-bold text-sky-700 bg-sky-50 px-2.5 py-1  border border-sky-100 tracking-wide">
                          {spec}
                        </span>
                      ))}
                    </div>

                    {/* Read More Button */}
                    <a
                      href="https://wa.me/918905120550"
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold  transition shadow-md shadow-sky-600/20 hover:shadow-lg hover:shadow-sky-600/30"
                    >
                      WhatsApp Now <ArrowRight size={13} />
                    </a>
                  </div>
                </article>
              );
            })}

          </div>
        </section>

        {/* ===== DETAILS / PROCESS BAR ===== */}
        <section className="bg-gradient-to-r from-sky-50 via-blue-50/50 to-sky-50 border-y border-sky-100">
          <div className="max-w-6xl mx-auto px-6 py-16">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-2xl font-black text-gray-900 tracking-tight mb-4">
                  Why Choose Our Service?
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed mb-6">
                  Every repair follows a strict 4-step quality protocol. We use original-grade spare parts and provide a 30-day service warranty on all repairs.
                </p>
                <ul className="space-y-3">
                  {[
                    "Chip-level diagnosis with BGA stations",
                    "30-day repair warranty included",
                    "Transparent pricing — no hidden charges",
                    "Same-day pickup available in Surat"
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm text-gray-600">
                      <CheckCircle size={16} className="text-sky-500 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white  p-8 shadow-lg shadow-sky-900/5 border border-sky-100">
                <h4 className="text-sm font-black text-sky-600 tracking-widest uppercase mb-6">How It Works</h4>
                <div className="space-y-5">
                  {[
                    { step: "01", title: "Diagnosis", desc: "Full hardware scan with professional tools" },
                    { step: "02", title: "Quote", desc: "Transparent pricing with zero hidden fees" },
                    { step: "03", title: "Repair", desc: "Certified technicians handle fixing" },
                    { step: "04", title: "Test", desc: "48-hour burn-in quality check" }
                  ].map((item) => (
                    <div key={item.step} className="flex gap-4">
                      <span className="text-xl font-black text-sky-200 leading-none">{item.step}</span>
                      <div>
                        <h5 className="font-bold text-gray-900 text-sm">{item.title}</h5>
                        <p className="text-xs text-gray-400 mt-0.5">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===== STATS ===== */}
        <section className="max-w-6xl mx-auto px-6 py-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { num: "10+", label: "Years Exp" },
              { num: "5000+", label: "Systems Fixed" },
              { num: "30", label: "Day Warranty" },
              { num: "4", label: "Step Process" }
            ].map((stat) => (
              <div key={stat.label} className="text-center bg-white  py-8 shadow-sm border border-sky-50">
                <h3 className="text-3xl font-black text-sky-600">{stat.num}</h3>
                <p className="text-xs font-bold text-gray-400 mt-2 tracking-wide uppercase">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ===== CTA ===== */}
        <section className="bg-gradient-to-br from-sky-600 to-blue-700 text-white">
          <div className="max-w-4xl mx-auto px-6 py-16 text-center">
            <h2 className="text-3xl md:text-4xl font-black tracking-tight mb-3">
              Need Immediate Repair?
            </h2>
            <p className="text-sky-100/80 text-sm md:text-base mb-8">
              Call or WhatsApp us for quick pickup service across Surat.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-3">
              <a href="https://wa.me/918905120550" className="px-8 py-3.5 bg-white text-blue-700 font-black text-sm  hover:bg-sky-50 transition shadow-lg">
                WhatsApp Now
              </a>
              <Link to="/contact" className="px-8 py-3.5 border border-white/30 text-white font-bold text-sm  hover:bg-white/10 transition">
                Contact Office
              </Link>
            </div>
            <div className="mt-10 flex justify-center gap-6 text-xs text-sky-200/70">
              <span>Surat, Gujarat</span>
              <span>Mon - Sat: 9AM - 8PM</span>
              <span>WhatsApp Available</span>
            </div>
          </div>
        </section>

      </main>
    </>
  );
}