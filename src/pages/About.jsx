import {
  Cpu,
  ShieldCheck,
  Check,
  ArrowRight,
  Phone,
  Mail,
  MapPin,
  Target,
  Eye,
  Award,
} from "lucide-react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import owernimg from "../assets/cc/owernimg.jpeg";

export default function About() {
  const whyChoose = [
    "Premium Quality Computer Parts",
    "Fast Repair & Maintenance",
    "Professional CCTV Installation",
    "Experienced Technical Team",
  ];

  return (
    <section className="w-full bg-white overflow-hidden">
     <Helmet>
  <title>
    About Core Computer & CCTV | Best Computer Shop & CCTV Installation in Surat
  </title>

  <meta
    name="description"
    content="Learn about Core Computer & CCTV, Surat. We provide computer sales, laptop repair, gaming PC builds, CCTV installation, networking solutions, computer accessories and IT services in Surat, Gujarat."
  />

  <meta
    name="keywords"
    content="Core Computer Surat, Computer Shop Surat, CCTV Installation Surat, Laptop Repair Surat, Gaming PC Surat, Computer Accessories Surat, CCTV Camera Dealer Surat, Custom PC Builder Surat, IT Services Surat"
  />

  <meta name="author" content="Core Computer & CCTV" />
  <meta name="robots" content="index, follow" />
  <meta name="language" content="English" />

  <link
    rel="canonical"
    href="https://yourdomain.com/about"
  />

  {/* Open Graph */}
  <meta
    property="og:title"
    content="About Core Computer & CCTV | Trusted Computer Store in Surat"
  />
  <meta
    property="og:description"
    content="15+ years of experience in computer sales, laptop repair, gaming PCs, CCTV installation and IT solutions in Surat."
  />
  <meta
    property="og:image"
    content="https://yourdomain.com/og-about.jpg"
  />
  <meta
    property="og:url"
    content="https://yourdomain.com/about"
  />
  <meta property="og:type" content="website" />

  {/* Twitter */}
  <meta name="twitter:card" content="summary_large_image" />
  <meta
    name="twitter:title"
    content="About Core Computer & CCTV"
  />
  <meta
    name="twitter:description"
    content="Trusted Computer Shop & CCTV Installation Services in Surat."
  />
  <meta
    name="twitter:image"
    content="https://yourdomain.com/og-about.jpg"
  />

  {/* Geo SEO */}
  <meta name="geo.region" content="IN-GJ" />
  <meta name="geo.placename" content="Surat" />
  <meta name="geo.position" content="21.1702;72.8311" />
  <meta name="ICBM" content="21.1702,72.8311" />
</Helmet>
      {/* ================= HERO ================= */}
       
      <div className="relative bg-gradient-to-br from-sky-50 via-white to-blue-50 overflow-hidden">
        {/* grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(#0ea5e9 1px, transparent 1px), linear-gradient(90deg, #0ea5e9 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
        {/* glows */}
        <div className="absolute -top-32 -left-32 w-[30rem] h-[30rem] bg-sky-300/30 blur-[120px]" />
        <div className="absolute -bottom-32 -right-32 w-[30rem] h-[30rem] bg-blue-300/20 blur-[120px]" />

        {/* diagonal accent */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-sky-100/60 to-transparent skew-x-12" />

        <div className="relative max-w-7xl mx-auto px-6 lg:px-10 py-28 md:py-36 text-center">
          <span className="inline-flex items-center gap-2 bg-white border border-sky-200 text-sky-600 text-[11px] uppercase tracking-[5px] font-bold px-5 py-2 shadow-sm">
            <ShieldCheck size={14} /> About Core Computer
          </span>

          <h1 className="mt-8 text-4xl md:text-6xl lg:text-7xl font-black text-gray-900 leading-[1.05]">
            Powering Surat With <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-500 to-blue-600">
              Technology & Security
            </span>
          </h1>

          <p className="mt-7 text-gray-500 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            15+ years of trust in custom PC builds, computer repair, premium
            accessories and professional CCTV security solutions.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              to="/products"
              className="inline-flex items-center gap-3 px-8 py-4 bg-sky-500 text-white text-xs font-bold uppercase tracking-widest hover:bg-sky-600 transition shadow-lg shadow-sky-200"
            >
              Explore Products <ArrowRight size={16} />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-3 px-8 py-4 border border-sky-300 text-sky-700 text-xs font-bold uppercase tracking-widest hover:bg-sky-500 hover:text-white hover:border-sky-500 transition"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>

      {/* ================= OWNER SECTION ================= */}
      <div className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
            {/* IMAGE */}
            <div className="relative">
              <div className="absolute -top-5 -left-5 w-full h-full border-2 border-sky-500 z-0 hidden md:block" />
              <div className="relative overflow-hidden border border-gray-200 shadow-2xl h-[520px] z-10">
                <img
                  src={owernimg}
                  alt="owner"
                  className="w-full h-full object-cover hover:scale-105 duration-700"
                />
                <div className="absolute bottom-0 left-0 bg-sky-500 text-white px-8 py-5">
                  <p className="text-[10px] uppercase tracking-[3px] text-sky-100">
                    Founder & CEO
                  </p>
                  <p className="text-lg font-black">Heteshanh Pinjari</p>
                </div>
              </div>
            </div>

            {/* CONTENT */}
            <div>
              <p className="text-[11px] uppercase tracking-[5px] text-sky-600 font-bold">
                Owner Information
              </p>
              <h2 className="text-4xl md:text-5xl font-black text-black mt-5 leading-tight">
                Heteshanh Pinjari
              </h2>
              <p className="text-sky-600 text-lg mt-3 font-semibold">
                Founder of Core Computer & CCTV
              </p>
              <p className="text-sm text-gray-500 leading-relaxed mt-7">
                Heteshanh Pinjari started Core Computer & CCTV in 2010 with a
                vision to provide high-quality computer solutions and trusted
                CCTV security services — specializing in custom PC builds, gaming
                setups, editing workstations, repair and professional CCTV
                installation.
              </p>

              {/* INFO */}
              <div className="space-y-5 mt-9">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-sky-500 text-white flex items-center justify-center shrink-0">
                    <Phone size={18} />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 uppercase tracking-widest">
                      Mobile Number
                    </p>
                    <h4 className="text-sm font-bold text-black">
                      +91 8320534740
                    </h4>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-sky-500 text-white flex items-center justify-center shrink-0">
                    <Mail size={18} />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 uppercase tracking-widest">
                      Email Address
                    </p>
                    <h4 className="text-sm font-bold text-black">
                      Corecomputer117@gmail.com
                    </h4>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-sky-500 text-white flex items-center justify-center shrink-0">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 uppercase tracking-widest">
                      Business Address
                    </p>
                    <h4 className="text-sm font-bold text-black leading-relaxed">
                      117 Vaibhav Lakshmi Shopping, Sangam Chokdi, <br />
                      Bhestan, Surat, Gujarat
                    </h4>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ================= VISION / MISSION ================= */}
      <section className="py-24 bg-[#f8f9fc]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="text-center mb-16">
            <p className="text-[11px] tracking-[5px] uppercase text-sky-600 font-bold">
              What Drives Us
            </p>
            <h2 className="text-3xl md:text-5xl font-black text-black mt-5">
              Our Vision & Mission
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Vision */}
            <div className="group relative bg-white border border-gray-200 p-10 hover:bg-sky-500 duration-500 overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-sky-500 group-hover:bg-white duration-500" />
              <div className="w-16 h-16 bg-sky-500 text-white flex items-center justify-center group-hover:bg-white group-hover:text-sky-500 duration-500">
                <Eye size={30} />
              </div>
              <h3 className="mt-7 text-2xl font-black text-black group-hover:text-white duration-500">
                Our Vision
              </h3>
              <p className="mt-4 text-sm text-gray-500 leading-relaxed group-hover:text-sky-50 duration-500">
                To become Surat's most trusted name in computer sales, custom
                builds and CCTV security — delivering quality technology that
                people can rely on for years.
              </p>
            </div>

            {/* Mission */}
            <div className="group relative bg-white border border-gray-200 p-10 hover:bg-sky-500 duration-500 overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-sky-500 group-hover:bg-white duration-500" />
              <div className="w-16 h-16 bg-sky-500 text-white flex items-center justify-center group-hover:bg-white group-hover:text-sky-500 duration-500">
                <Target size={30} />
              </div>
              <h3 className="mt-7 text-2xl font-black text-black group-hover:text-white duration-500">
                Our Mission
              </h3>
              <p className="mt-4 text-sm text-gray-500 leading-relaxed group-hover:text-sky-50 duration-500">
                To deliver reliable, high-performance computer & security
                solutions with genuine products, fair pricing and expert service
                that empowers every customer.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= WHY CHOOSE US ================= */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-[11px] tracking-[5px] uppercase text-sky-600 font-bold">
                Why Choose Us
              </p>
              <h2 className="text-3xl md:text-5xl font-black text-black mt-5 leading-tight">
                Trusted Computer & CCTV Service
              </h2>
              <p className="mt-6 text-gray-500 text-sm leading-relaxed">
                15+ saal ke experience ke saath, hum har customer ko genuine
                products, honest pricing aur expert service dete hain — gaming PC
                se lekar office CCTV setup tak.
              </p>

              <div className="mt-10 flex items-center gap-8">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-sky-500 text-white flex items-center justify-center">
                    <Award size={22} />
                  </div>
                  <div>
                    <p className="text-2xl font-black text-black">100%</p>
                    <p className="text-[10px] uppercase tracking-widest text-gray-400">
                      Genuine Parts
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-sky-500 text-white flex items-center justify-center">
                    <Cpu size={22} />
                  </div>
                  <div>
                    <p className="text-2xl font-black text-black">1000+</p>
                    <p className="text-[10px] uppercase tracking-widest text-gray-400">
                      PC Builds
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid gap-4">
              {whyChoose.map((item, i) => (
                <div
                  key={i}
                  className="group border border-gray-200 bg-[#f8f9fc] px-8 py-6 flex items-center justify-between hover:bg-sky-500 duration-300"
                >
                  <div className="flex items-center gap-5">
                    <span className="text-xl font-black text-sky-600 group-hover:text-white duration-300">
                      0{i + 1}
                    </span>
                    <h3 className="text-base font-semibold text-black group-hover:text-white duration-300">
                      {item}
                    </h3>
                  </div>
                  <span className="w-8 h-8 bg-white text-sky-500 flex items-center justify-center group-hover:bg-sky-600 group-hover:text-white duration-300">
                    <Check size={16} />
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="relative overflow-hidden bg-gradient-to-r from-sky-500 to-blue-600 py-20">
        <div className="absolute -left-16 -top-16 w-72 h-72 bg-white/10 blur-[80px]" />
        <div className="absolute -right-16 -bottom-16 w-72 h-72 bg-sky-300/20 blur-[80px]" />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-10 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h2 className="text-3xl md:text-4xl font-black text-white leading-tight">
              Ready to Build or Secure <br /> Your Setup?
            </h2>
            <p className="mt-4 text-white/80 max-w-md">
              Free consultation lo — hum aapke budget aur zaroorat ke hisaab se
              best solution suggest karenge.
            </p>
          </div>
          <a
            href="https://wa.me/918320534740"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-10 py-5 bg-white text-sky-600 text-xs font-bold uppercase tracking-widest hover:bg-gray-100 transition whitespace-nowrap"
          >
            Get Free Quote <ArrowRight size={18} />
          </a>
        </div>
      </section>
    </section>
  );
}