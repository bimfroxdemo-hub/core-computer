import {
  Phone,
  Mail,
  MapPin,
  Clock3,
  ArrowRight,
} from "lucide-react";

import { Helmet } from "react-helmet-async";

export default function Contact() {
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
    content="https://yourdomain.com/contact"
  />

  <link
    rel="canonical"
    href="https://yourdomain.com/contact"
  />

  {/* 👇 Ye sab bhi yahi add karna hai */}
  <meta name="robots" content="index, follow" />
  <meta name="language" content="English" />
  <meta name="geo.region" content="IN-GJ" />
  <meta name="geo.placename" content="Surat" />

  {/* 👇 JSON-LD bhi Helmet ke andar */}
  <script type="application/ld+json">
    {JSON.stringify({
      "@context": "https://schema.org",
      "@type": "ComputerStore",
      name: "Core Computer & CCTV",
      telephone: "+918320534740",
      email: "corecomputer117@gmail.com",
      url: "https://yourdomain.com"
    })}
  </script>

</Helmet>
      {/* ================= PAGE ================= */}
      <section className="w-full bg-white overflow-hidden">

        <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-32 pb-20">

          <div className="grid lg:grid-cols-2 gap-16 items-start">

            {/* ================= LEFT ================= */}
            <div>

              <p className="text-[10px] tracking-[4px] uppercase text-blue-600 font-semibold">
                Contact Us
              </p>

              <h1 className="text-4xl md:text-5xl font-semibold text-black leading-tight mt-4">
                Contact Core Computer & CCTV Surat
              </h1>

              <p className="text-sm text-gray-500 leading-relaxed mt-5 max-w-md">
                Get in touch for computer repair, CCTV installation,
                laptop service, gaming PC build and IT support in Surat.
              </p>

              <div className="space-y-5 mt-10">

                {/* PHONE */}
                <div className="flex items-start gap-4 border border-gray-200 p-5">
                  <div className="w-12 h-12 bg-blue-600 text-white flex items-center justify-center">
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
                <div className="flex items-start gap-4 border border-gray-200 p-5">
                  <div className="w-12 h-12 bg-blue-600 text-white flex items-center justify-center">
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
                <div className="flex items-start gap-4 border border-gray-200 p-5">
                  <div className="w-12 h-12 bg-blue-600 text-white flex items-center justify-center">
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
                <div className="flex items-start gap-4 border border-gray-200 p-5">
                  <div className="w-12 h-12 bg-blue-600 text-white flex items-center justify-center">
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
            <div className="border border-gray-200 p-10 bg-[#f8f9fc] mt-20">

              <p className="text-[10px] tracking-[4px] uppercase text-blue-600 font-semibold">
                Send Message
              </p>

              <h2 className="text-3xl font-semibold text-black mt-4">
                Request Service
              </h2>

              <form className="mt-8 space-y-5">

                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full border border-gray-300 bg-white px-5 py-4 text-sm outline-none focus:border-blue-600"
                />

                <input
                  type="text"
                  placeholder="Phone Number"
                  className="w-full border border-gray-300 bg-white px-5 py-4 text-sm outline-none focus:border-blue-600"
                />

                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full border border-gray-300 bg-white px-5 py-4 text-sm outline-none focus:border-blue-600"
                />

                <textarea
                  rows="5"
                  placeholder="Your Message"
                  className="w-full border border-gray-300 bg-white px-5 py-4 text-sm outline-none resize-none focus:border-blue-600"
                />

                <button
                  type="submit"
                  className="px-7 py-4 bg-black text-white text-sm flex items-center gap-3 hover:bg-blue-600 duration-300"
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

          <div className="overflow-hidden  shadow-2xl border border-gray-200 h-[450px]">
            <iframe
              title="Core Computer & CCTV Location"
              src="https://www.google.com/maps?q=117+Vaibhav+Lakshmi+Shopping+Sangam+Chokdi+Bhestan+Surat+Gujarat&output=embed"
              className="w-full h-full"
              loading="lazy"
              allowFullScreen
            />
          </div>

        </div>
      </section>
    </>
  );
}