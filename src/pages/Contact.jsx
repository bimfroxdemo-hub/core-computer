import PageHero from "../components/PageHero.jsx";
import {
  Phone,
  Mail,
  MapPin,
  Clock3,
  ArrowRight,
} from "lucide-react";

import { Helmet } from "react-helmet-async";

export default function Contact() {
  function handleSubmit(event) {
    event.preventDefault();

    const data = new FormData(event.currentTarget);
    const text = [
      "New enquiry from the website",
      `Name: ${data.get("name")}`,
      `Phone: ${data.get("phone")}`,
      data.get("email") ? `Email: ${data.get("email")}` : null,
      `Message: ${data.get("message")}`,
    ]
      .filter(Boolean)
      .join("\n");

    window.open(
      `https://wa.me/918905120550?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer"
    );
    event.currentTarget.reset();
  }

  return (
    <>
      {/* ================= SEO (ON PAGE SEO) ================= */}
     <Helmet>
  <title>
    Contact Core Computer & CCTV | Computer Repair & CCTV Installation Surat
  </title>

  <meta
    name="description"
    content="Contact Core Computer & CCTV in Surat..."
  />

  <meta
    name="keywords"
    content="Computer Repair Surat, CCTV Installation Surat..."
  />

  <meta name="author" content="Core Computer & CCTV" />

  <meta property="og:title" content="Contact Core Computer & CCTV Surat" />

  <meta
    property="og:description"
    content="Get professional computer repair..."
  />

  <meta property="og:type" content="website" />

  <meta
    property="og:url"
    content="https://www.corecomputercctv.in/contact"
  />

  <link
    rel="canonical"
    href="https://www.corecomputercctv.in/contact"
  />

  {/* Additional SEO tags */}
  <meta name="robots" content="index, follow" />
  <meta name="language" content="English" />
  <meta name="geo.region" content="IN-GJ" />
  <meta name="geo.placename" content="Surat" />

  {/* JSON-LD inside Helmet */}
  <script type="application/ld+json">
    {JSON.stringify({
      "@context": "https://schema.org",
      "@type": "ComputerStore",
      name: "Core Computer & CCTV",
      telephone: "+918320534740",
      email: "corecomputer117@gmail.com",
      url: "https://www.corecomputercctv.in"
    })}
  </script>

</Helmet>
      <PageHero
        crumb="Contact"
        eyebrow="We'd love to hear from you"
        title="Get in"
        highlight="Touch"
        subtitle="Computer repair, CCTV installation, laptop service or a custom PC build — tell us what you need."
        compact
      />

      {/* ================= PAGE ================= */}
      <section className="w-full bg-white overflow-hidden">

        <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-16 pb-20">

          <div className="grid lg:grid-cols-2 gap-16 items-start">

            {/* ================= LEFT ================= */}
            <div>

              <p className="text-[10px] tracking-[4px] uppercase text-blue-600 font-semibold">
                Contact Us
              </p>

              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 leading-tight mt-4">
                Contact Core Computer & CCTV Surat
              </h2>

              <p className="text-sm text-gray-500 leading-relaxed mt-5 max-w-md">
                Get in touch for computer repair, CCTV installation,
                laptop service, gaming PC build and IT support in Surat.
              </p>

              <div className="space-y-5 mt-10">

                {/* PHONE */}
                <div className="flex items-start gap-4 border border-gray-200 p-5 rounded-2xl">
                  <div className="w-12 h-12 bg-blue-600 text-white flex items-center justify-center rounded-xl">
                    <Phone size={18} />
                  </div>

                  <div>
                    <p className="text-[10px] uppercase tracking-[3px] text-gray-400">
                      Phone
                    </p>
                    <h3 className="text-base font-medium text-black mt-1">
                      +91 8320534740
                    </h3>
                    <p className="text-sm text-gray-500 mt-1">
                      WhatsApp: +91 8905120550
                    </p>
                  </div>
                </div>

                {/* EMAIL */}
                <div className="flex items-start gap-4 border border-gray-200 p-5 rounded-2xl">
                  <div className="w-12 h-12 bg-blue-600 text-white flex items-center justify-center rounded-xl">
                    <Mail size={18} />
                  </div>

                  <div>
                    <p className="text-[10px] uppercase tracking-[3px] text-gray-400">
                      Email
                    </p>
                    <h3 className="text-base font-medium text-black mt-1">
                      corecomputer117@gmail.com
                    </h3>
                  </div>
                </div>

                {/* ADDRESS */}
                <div className="flex items-start gap-4 border border-gray-200 p-5 rounded-2xl">
                  <div className="w-12 h-12 bg-blue-600 text-white flex items-center justify-center rounded-xl">
                    <MapPin size={18} />
                  </div>

                  <div>
                    <p className="text-[10px] uppercase tracking-[3px] text-gray-400">
                      Address
                    </p>
                    <h3 className="text-base font-medium text-black mt-1 leading-relaxed">
                      117 Vaibhav Lakshmi Shopping,<br />
                      Sangam Chokdi, Bhestan,<br />
                      Surat, Gujarat
                    </h3>
                  </div>
                </div>

                {/* TIME */}
                <div className="flex items-start gap-4 border border-gray-200 p-5 rounded-2xl">
                  <div className="w-12 h-12 bg-blue-600 text-white flex items-center justify-center rounded-xl">
                    <Clock3 size={18} />
                  </div>

                  <div>
                    <p className="text-[10px] uppercase tracking-[3px] text-gray-400">
                      Timing
                    </p>
                    <h3 className="text-base font-medium text-black mt-1">
                      9:00 AM - 9:00 PM
                    </h3>
                  </div>
                </div>

              </div>
            </div>

            {/* ================= FORM ================= */}
            <div className="border border-gray-200 p-10 bg-[#f8f9fc] mt-20 rounded-2xl">

              <p className="text-[10px] tracking-[4px] uppercase text-blue-600 font-semibold">
                Send Message
              </p>

              <h2 className="text-3xl font-semibold text-black mt-4">
                Request Service
              </h2>

              <form className="mt-8 space-y-5" onSubmit={handleSubmit}>

                <input
                  type="text"
                  placeholder="Your Name"
                  name="name"
                  required
                  className="w-full border border-gray-300 bg-white px-5 py-4 text-sm outline-none focus:border-blue-600 rounded-xl focus:ring-4 focus:ring-sky-100 transition"
                />

                <input
                  type="text"
                  placeholder="Phone Number"
                  name="phone"
                  required
                  className="w-full border border-gray-300 bg-white px-5 py-4 text-sm outline-none focus:border-blue-600 rounded-xl focus:ring-4 focus:ring-sky-100 transition"
                />

                <input
                  type="email"
                  placeholder="Email Address"
                  name="email"
                  className="w-full border border-gray-300 bg-white px-5 py-4 text-sm outline-none focus:border-blue-600 rounded-xl focus:ring-4 focus:ring-sky-100 transition"
                />

                <textarea
                  rows="5"
                  placeholder="Your Message"
                  name="message"
                  required
                  className="w-full border border-gray-300 bg-white px-5 py-4 text-sm outline-none resize-none focus:border-blue-600 rounded-xl focus:ring-4 focus:ring-sky-100 transition"
                />

                <button
                  type="submit"
                  className="inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 px-8 py-4 text-sm font-semibold text-white shadow-lg shadow-sky-500/30 transition hover:-translate-y-0.5 hover:shadow-xl"
                >
                  Send Message
                  <ArrowRight size={15} />
                </button>

              </form>

            </div>

          </div>

        </div>

      </section>

      {/* ================= MAP ================= */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">

          <div className="text-center mb-10">
            <p className="text-blue-600 uppercase tracking-[4px] text-sm font-semibold">
              Visit Us
            </p>
            <h2 className="text-4xl font-bold text-gray-900">
              Find Our Location
            </h2>
          </div>

          <div className="overflow-hidden shadow-2xl border border-gray-200 h-[450px] rounded-2xl">
            <iframe
              title="Core Computer & CCTV Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3721.7538227982577!2d72.84428807513255!3d21.12237858455684!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be0517d7b8e06f5%3A0x9d73aa92cf9c6135!2sCore%20Computers%20%26%20CCTV!5e0!3m2!1sen!2sin!4v1798192740646!5m2!1sen!2sin"
              className="w-full h-full border-0"
              loading="lazy"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>

        </div>
      </section>
    </>
  );
}