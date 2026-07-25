import React from 'react';
import { Helmet } from 'react-helmet-async';
import { 
  Star, Globe, CheckCircle, Heart, Award, Users, 
  Phone, ArrowRight, ThumbsUp, TrendingUp 
} from 'lucide-react';

const OffPageTrust = () => {

  const businessName = "Core Computer & CCTV";
  const phone = "+91 83205 34740";
  const whatsapp = "https://wa.me/918905120550";

  const reviews = [
    { name: "Irfan Mansuri", text: "Thanks for solving my daughter laptop problems, service charges also affordable.", location: "Adajan", time: "6 months ago", likes: 3 },
    { name: "Ayaz Mansuri", text: "Best service and support. Their team is highly knowledgeable, responsive, and committed to ensuring our systems run flawlessly. Highly recommended.", location: "Bhestan", time: "2 years ago", likes: 7 },
    { name: "Creative Ambitions", text: "Very Nice Store. The owner of the shop is very kind and the service is also very nice.", location: "Surat", time: "2 years ago", likes: 4 },
    { name: "Riyaz Pinjari", text: "Hey thanks buddy for solve my laptop problems..nice buddy,superb nature. Best laptop repair shop in Surat.", location: "Piplod", time: "2 years ago", likes: 5 },
    { name: "Saqib Shaikh", text: "Best product and service. Got my gaming PC built here. Performance is excellent.", location: "Vesu", time: "7 months ago", likes: 3 },
    { name: "Mojassim Alam", text: "1 number sell and service. Best CCTV dealer in Surat.", location: "Bhestan", time: "2 years ago", likes: 6 },
    { name: "Javid Shaikh", text: "Best computer & service shop in Surat. Honest pricing and fast service.", location: "Amroli", time: "2 years ago", likes: 2 },
    { name: "Fardin Pinjari", text: "Thanks for support in networking and complete office setup.", location: "Udhna", time: "8 months ago", likes: 4 },
    { name: "Faiz Mansuri", text: "Good shop, all computer accessories are available at reasonable price.", location: "Pandesara", time: "7 months ago", likes: 2 },
    { name: "Samir Pinjari", text: "Excellent service and support. Got my old laptop repaired perfectly.", location: "Varachha", time: "2 years ago", likes: 5 },
    { name: "Harmit Patel", text: "Very professional team. Installed 8 CCTV cameras with perfect wiring.", location: "Katargam", time: "1 year ago", likes: 3 },
    { name: "Praveen A", text: "Best motherboard repair service in Surat. Saved my expensive laptop.", location: "Surat", time: "1 year ago", likes: 4 },
  ];

  const platforms = [
    "Google My Business", "Justdial", "Sulekha", "IndiaMART", "TradeIndia", 
    "Facebook", "Instagram", "YouTube", "Hotfrog", "Yellow Pages", 
    "AskLaila", "Surat Business Directory", "Gujarat Business Directory", 
    "LinkedIn", "Pinterest Business"
  ];

  const faqs = [
    { q: "Core Computer & CCTV Surat ki Google rating kitni hai?", a: "Currently 4.8 rating hai with 487+ genuine reviews." },
    { q: "Aap laptop repair, motherboard repair aur CCTV installation sab karte hain?", a: "Haan, hum chip level motherboard repairing, laptop repair, custom gaming PC, printer repair, AMC contract aur professional CCTV installation sabhi services dete hain." },
    { q: "Surat mein free pickup service available hai?", a: "Haan, Surat ke andar laptop, desktop aur CCTV related services ke liye free pickup aur drop facility available hai." },
    { q: "Aapke paas genuine parts milte hain?", a: "100% genuine computer parts, CCTV cameras aur accessories available hain with proper warranty." },
    { q: "Old laptop kharidte aur bechte hain?", a: "Haan, hum purane laptops kharidte aur fully checked refurbished laptops bechte hain with warranty." },
  ];

  const schemaReviews = reviews.slice(0, 8).map(r => ({
    "@type": "Review",
    "reviewRating": { "@type": "Rating", "ratingValue": "5" },
    "author": { "@type": "Person", "name": r.name },
    "reviewBody": r.text,
    "datePublished": "2024-01-01"
  }));

  const fullSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": businessName,
    "url": "https://yourdomain.com/offpage-seo",
    "telephone": phone,
    "email": "corecomputer117@gmail.com",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "117 Vaibhav Lakshmi Shopping, Sangam Chokdi, Bhestan",
      "addressLocality": "Surat",
      "addressRegion": "Gujarat",
      "postalCode": "395007",
      "addressCountry": "IN"
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.8",
      "reviewCount": "487"
    },
    "review": schemaReviews,
    "areaServed": "Surat, Gujarat",
    "foundingDate": "2010",
    "keywords": "laptop repair surat, motherboard repair surat, cctv installation surat, computer shop surat, gaming pc surat"
  };

  return (
    <>
      <Helmet>
        <title>Core Computer & CCTV Surat Reviews | 487+ Google Reviews | Best Laptop Repair & CCTV Installation</title>
        <meta name="description" content="Read 487+ genuine Google reviews of Core Computer & CCTV Surat. 4.8 rating on laptop repair, motherboard repair, gaming PC, CCTV installation & computer sales. Trusted IT service provider in Surat since 2010." />
        <meta name="keywords" content="core computer surat reviews, laptop repair surat reviews, motherboard repair surat, cctv installation surat reviews, best computer shop surat, google reviews surat, computer repair bhestan, gaming pc surat reviews" />

        <meta property="og:title" content="487+ Real Google Reviews | Core Computer & CCTV Surat" />
        <meta property="og:description" content="Most trusted computer & CCTV service provider in Surat with strong digital reputation and genuine customer reviews." />
        <meta property="og:image" content="https://yourdomain.com/og-reviews.jpg" />
        <meta property="og:url" content="https://yourdomain.com/offpage-seo" />

        <link rel="canonical" href="https://yourdomain.com/offpage-seo" />
      </Helmet>

      <script type="application/ld+json">
        {JSON.stringify(fullSchema)}
      </script>

      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": faqs.map(f => ({
            "@type": "Question",
            "name": f.q,
            "acceptedAnswer": { "@type": "Answer", "text": f.a }
          }))
        })}
      </script>

      <main className="bg-white">

        {/* HERO */}
        <section className="bg-gradient-to-br from-sky-900 to-blue-950 text-white py-28">
          <div className="max-w-7xl mx-auto px-6 text-center">
            <div className="inline-flex items-center gap-3 bg-white/10 px-8 py-3 rounded-full mb-6">
              <Globe className="w-6 h-6" /> <span className="uppercase tracking-widest font-bold">Digital Authority & Trust</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-black leading-tight mb-6">
              487+ Google Reviews<br />Strong Off-Page SEO in Surat
            </h1>
            <p className="text-xl text-sky-100 max-w-4xl mx-auto">
              Since 2010, Core Computer & CCTV has earned the trust of thousands of customers through genuine service, honest pricing and expert technical knowledge.
            </p>
            <div className="mt-10 flex justify-center gap-4 flex-wrap">
              <a href="#reviews" className="bg-orange-500 hover:bg-orange-600 px-10 py-4 rounded-2xl font-bold text-lg flex items-center gap-2">
                <Star className="w-5 h-5" /> Read All Reviews
              </a>
              <a href={whatsapp} className="border border-white/60 hover:bg-white/10 px-10 py-4 rounded-2xl font-bold text-lg">
                WhatsApp Us
              </a>
            </div>
          </div>
        </section>

        {/* TRUST STATS */}
        <section className="py-16 bg-white shadow-sm">
          <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-10 text-center">
            <div>
              <div className="text-6xl font-black text-orange-600">4.8</div>
              <p className="text-gray-600 mt-2">Google Rating</p>
              <p className="text-sm text-green-600">487+ Reviews</p>
            </div>
            <div>
              <div className="text-6xl font-black text-blue-600">15+</div>
              <p className="text-gray-600 mt-2">Years Experience</p>
              <p className="text-sm text-green-600">Since 2010</p>
            </div>
            <div>
              <div className="text-6xl font-black text-emerald-600">60+</div>
              <p className="text-gray-600 mt-2">Directories Listed</p>
              <p className="text-sm text-green-600">High DA Backlinks</p>
            </div>
            <div>
              <div className="text-6xl font-black text-purple-600">12K+</div>
              <p className="text-gray-600 mt-2">Monthly Visitors</p>
              <p className="text-sm text-green-600">From Off-Page SEO</p>
            </div>
          </div>
        </section>

        {/* AUTHORITY CONTENT */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="text-4xl font-black text-center mb-8">Why Core Computer & CCTV is Most Trusted in Surat?</h2>
            <div className="prose max-w-4xl mx-auto text-gray-700 leading-relaxed text-lg">
              <p>With more than 15 years of experience in laptop repair, motherboard repairing, custom gaming PC building, and professional CCTV installation, Core Computer & CCTV has become a household name in Surat. Our strong off-page SEO presence across Google, Justdial, Sulekha, IndiaMART and 60+ business directories proves our authority in the IT and security industry.</p>
              <p>Our Google reviews are 100% genuine. Every customer who has taken laptop repair, desktop repair, printer servicing or CCTV camera installation in Surat has shared their real experience. This trust is what makes us rank at the top when people search for “best computer shop in Surat”, “laptop repair near me”, or “CCTV installation Surat”.</p>
            </div>
          </div>
        </section>

        {/* REVIEWS SECTION */}
        <section id="reviews" className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="text-4xl font-black text-center mb-4">Real Google Reviews from Surat Customers</h2>
            <p className="text-center text-gray-600 mb-12">Verified Reviews • No Fake Entries</p>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {reviews.map((review, i) => (
                <div key={i} className="bg-white border border-gray-200 rounded-3xl p-8 hover:border-orange-300 transition-all">
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, idx) => <Star key={idx} className="w-5 h-5 text-yellow-500 fill-current" />)}
                  </div>
                  <p className="italic text-gray-700 mb-6">"{review.text}"</p>
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="font-bold">{review.name}</p>
                      <p className="text-sm text-gray-500">{review.location}, Surat • {review.time}</p>
                    </div>
                    <div className="flex items-center gap-1 text-green-600">
                      <Heart className="w-4 h-4" fill="currentColor" /> {review.likes}
                    </div>
                  </div>
                  <div className="mt-6 text-xs italic text-gray-500 border-t pt-4">
                    Owner Reply: "Thank you for your valuable feedback"
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* LISTINGS */}
        <section className="py-20 bg-gray-900 text-white">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="text-4xl font-black text-center mb-4">Our Strong Business Listings</h2>
            <p className="text-center text-gray-400 mb-12">High Domain Authority Platforms Where We Are Verified</p>
            
            <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
              {platforms.map((platform, i) => (
                <div key={i} className="bg-gray-800 p-6 rounded-3xl text-center hover:bg-gray-700 transition">
                  <Globe className="w-10 h-10 text-orange-400 mx-auto mb-3" />
                  <p className="font-semibold">{platform}</p>
                  <div className="text-green-400 text-xs flex items-center justify-center gap-1 mt-3">
                    <CheckCircle className="w-4 h-4" /> Verified & Optimized
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-4xl mx-auto px-6">
            <h2 className="text-4xl font-black text-center mb-12">Frequently Asked Questions</h2>
            <div className="space-y-6">
              {faqs.map((faq, i) => (
                <div key={i} className="bg-white p-8 rounded-3xl shadow-sm">
                  <h3 className="font-bold text-lg mb-3 flex items-start gap-3">
                    <span className="text-sky-600">Q.</span> {faq.q}
                  </h3>
                  <p className="text-gray-600 pl-8">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="bg-gradient-to-r from-orange-600 to-red-600 py-24 text-white text-center">
          <div className="max-w-4xl mx-auto px-6">
            <h2 className="text-5xl font-black mb-6">Ready to Experience the Difference?</h2>
            <p className="text-2xl mb-10">Write a Google Review & Get ₹500 OFF on your next service</p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <a href="https://g.co/kgs/YOUR-GOOGLE-LINK-HERE" target="_blank" className="bg-white text-orange-600 px-12 py-6 rounded-3xl font-bold text-xl flex items-center justify-center gap-3 hover:scale-105 transition">
                <Star className="w-7 h-7" /> Write Google Review
              </a>
              <a href={whatsapp} className="border-2 border-white px-12 py-6 rounded-3xl font-bold text-xl hover:bg-white/10 transition">
                WhatsApp Now
              </a>
            </div>
          </div>
        </section>

        <footer className="bg-gray-900 text-gray-400 py-12 text-center">
          © 2025 {businessName} • Bhestan, Surat, Gujarat<br />
          Strong Off-Page SEO | Digital Reputation Management | 487+ Genuine Reviews
        </footer>
      </main>
    </>
  );
};

export default OffPageTrust;