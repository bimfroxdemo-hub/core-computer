import {
  MapPin,
  Navigation,
  ShieldCheck,
  Laptop,
  Building2,
} from "lucide-react";

export default function ServiceAreas() {
 const areas = [
  "Surat",
  "Adajan",
  "Vesu",
  "Piplod",
  "Athwa",
  "City Light",
  "Althan",
  "Pal",
  "Katargam",
  "Varachha",
  "Yogi Chowk",
  "Mota Varachha",
  "Sarthana",
  "Udhna",
  "Bhatar",
  "Parvat Patiya",
  "Pandesara",
  "Sachin",
  "Dindoli",
  "Kamrej",
  "Olpad",
  "Bardoli",
  "Kosamba",
  "Hazira",
];
  return (
    <section className="relative py-24 overflow-hidden bg-gradient-to-b from-[#f8fbff] via-white to-[#f5f9ff]">
      
      {/* Background Effects */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-40" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-100 rounded-full blur-3xl opacity-40" />

      <div className="max-w-7xl mx-auto px-6 lg:px-10 relative z-10">

        {/* Heading */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100 text-blue-600 text-sm font-semibold mb-5">
            <Navigation size={16} />
            Service Coverage Area
          </div>

          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-5">
            We Serve Across
            <span className="text-blue-600"> Ahmedabad & Nearby Areas</span>
          </h2>

          <p className="max-w-3xl mx-auto text-gray-600 text-lg leading-relaxed">
            Professional Computer Repair, Laptop Service, CCTV Installation,
            Networking & IT Support available across Ahmedabad and surrounding
            locations.
          </p>
        </div>

        {/* Main Card */}
        <div className="bg-white rounded-[32px] shadow-xl border border-blue-100 overflow-hidden">

          <div className="grid lg:grid-cols-2">

            {/* Left Side */}
            <div className="bg-gradient-to-br from-blue-600 via-blue-700 to-cyan-600 text-white p-10 lg:p-14">

              <div className="w-16 h-16 rounded-2xl bg-white/15 flex items-center justify-center mb-8">
                <MapPin size={30} />
              </div>

              <h3 className="text-3xl font-bold mb-5">
                Fast On-Site Service
              </h3>

              <p className="text-blue-100 leading-relaxed mb-10">
                Our technicians provide quick response and professional support
                for homes, offices, schools, shops and industries throughout
                Ahmedabad.
              </p>

              <div className="space-y-5">

                <div className="flex items-center gap-4">
                  <ShieldCheck className="text-cyan-300" size={24} />
                  <span>Professional CCTV Installation</span>
                </div>

                <div className="flex items-center gap-4">
                  <Laptop className="text-cyan-300" size={24} />
                  <span>Computer & Laptop Repair</span>
                </div>

                <div className="flex items-center gap-4">
                  <Building2 className="text-cyan-300" size={24} />
                  <span>Office & Business IT Solutions</span>
                </div>

              </div>
            </div>

            {/* Right Side */}
            <div className="p-10 lg:p-14">

              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">

                {areas.map((area, index) => (
                  <div
                    key={index}
                    className="group bg-blue-50 hover:bg-blue-600 border border-blue-100 hover:border-blue-600 rounded-2xl p-4 transition-all duration-300 cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <MapPin
                        size={18}
                        className="text-blue-600 group-hover:text-white"
                      />
                      <span className="font-medium text-gray-700 group-hover:text-white">
                        {area}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Bottom CTA */}
              <div className="mt-10 bg-gradient-to-r from-blue-50 to-cyan-50 border border-blue-100 rounded-3xl p-6">

                <h4 className="text-xl font-bold text-gray-900 mb-2">
                  Need Immediate Assistance?
                </h4>

                <p className="text-gray-600 mb-5">
                  Contact our team for Computer Repair, CCTV Installation,
                  Networking and IT Support Services.
                </p>

                <button className="px-7 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold transition">
                  Request Service
                </button>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}