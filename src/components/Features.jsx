import {
  Cpu,
  ShieldCheck,
  Wrench,
  Headphones,
  ArrowRight,
} from "lucide-react";

export default function Features() {
  const features = [
    {
      icon: <Cpu size={24} />,
      title: "Custom PC Build",
      desc: "High-end gaming & workstation setups with premium performance.",
    },
    {
      icon: <Wrench size={24} />,
      title: "Repair Service",
      desc: "Quick repair and maintenance for laptops & computers.",
    },
    {
      icon: <ShieldCheck size={24} />,
      title: "CCTV Solutions",
      desc: "Modern security systems for home and business protection.",
    },
    {
      icon: <Headphones size={24} />,
      title: "24/7 Support",
      desc: "Friendly support team ready to help anytime you need.",
    },
  ];

  return (
    <section className="py-20 bg-[#f7f9fc] relative overflow-hidden">

      {/* TOP */}
      <div className="text-center mb-14 px-6">
        <p className="text-blue-600 font-semibold tracking-[3px] uppercase text-sm mb-3">
          What We Offer
        </p>

        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
          Premium IT Services
        </h2>
      </div>

      {/* CARDS */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-7">

          {features.map((item, index) => (
            <div
              key={index}
              className="group bg-white  p-7 border border-gray-200 hover:border-blue-100 hover:shadow-xl transition-all duration-500 relative overflow-hidden rounded-2xl"
            >

              {/* TOP ICON */}
              <div className="w-14 h-14  bg-blue-50 text-blue-600 flex items-center justify-center mb-6 group-hover:scale-105 transition rounded-xl">
                {item.icon}
              </div>

              {/* TITLE */}
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {item.title}
              </h3>

              {/* DESC */}
              <p className="text-gray-500 text-[15px] leading-7 mb-6">
                {item.desc}
              </p>

              {/* BUTTON */}
              <button
                onClick={() => window.location.href = "/services"}
                className="flex items-center gap-2 text-sm font-medium text-blue-600 group-hover:gap-3 transition-all"
              >
                Learn More
                <ArrowRight size={16} />
              </button>

              {/* HOVER EFFECT */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-cyan-400 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500" />
            </div>
          ))}
        </div>
      </div>

      {/* BG EFFECT */}
      <div className="absolute -top-16 -left-16 w-64 h-64 bg-blue-100 rounded-full blur-3xl opacity-30" />

      <div className="absolute bottom-0 right-0 w-72 h-72 bg-cyan-100 rounded-full blur-3xl opacity-30" />
    </section>
  );
}