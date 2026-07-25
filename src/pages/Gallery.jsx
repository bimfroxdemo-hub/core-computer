import { Helmet } from "react-helmet-async";

export default function Gallery() {

  const gallery = [
    {
      img: "https://i.pinimg.com/736x/b5/fa/b7/b5fab7af1ea043a207fa86edf68ee904.jpg",
      title: "Gaming PC Setup",
    },
    {
      img: "https://i.pinimg.com/736x/2c/2c/cf/2c2ccf2053dfb77283ac97109e368770.jpg",
      title: "CCTV Installation",
    },
    {
      img: "https://i.pinimg.com/1200x/33/14/bb/3314bb4f84c31fd8f51ba16188e64c48.jpg",
      title: "Computer Repair",
    },
    {
      img: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200&auto=format&fit=crop",
      title: "Office Setup",
    },
    {
      img: "https://images.unsplash.com/photo-1496171367470-9ed9a91ea931?q=80&w=1200&auto=format&fit=crop",
      title: "Workstation Build",
    },
    {
      img: "https://images.unsplash.com/photo-1527443154391-507e9dc6c5cc?q=80&w=1200&auto=format&fit=crop",
      title: "Laptop Service",
    },
  ];

  return (
    <>
      {/* ✅ SEO START */}
      <Helmet>
        <title>Gallery | Core Computer & CCTV - Projects & Work Showcase</title>

        <meta
          name="description"
          content="Explore Core Computer & CCTV gallery showcasing PC builds, CCTV installation, computer repair and IT service projects in Surat."
        />

        <meta
          name="keywords"
          content="Computer Gallery Surat, CCTV Projects, PC Build Showcase, IT Services Work, Core Computer Gallery"
        />

        <meta name="author" content="Core Computer & CCTV" />

        <meta property="og:title" content="Gallery - Core Computer & CCTV" />
        <meta
          property="og:description"
          content="See our completed PC builds, CCTV installations and IT service projects."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://yourdomain.com/gallery" />

        <link rel="canonical" href="https://yourdomain.com/gallery" />
      </Helmet>
      {/* ✅ SEO END */}

      <section className="w-full bg-[#f5f5f3] overflow-hidden">

        {/* ================= GALLERY HERO ================= */}
        <section className="relative w-full h-[60vh] overflow-hidden bg-black">

          <img
            src="https://i.pinimg.com/1200x/68/ce/bb/68cebb073ac28e39d98ba7a1ebe87111.jpg"
            alt=""
            className="absolute inset-0 w-full h-full object-cover"
          />

          <div className="absolute inset-0 bg-black/55"></div>

          <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 h-full flex items-center justify-center text-center">

            <div>

              <p className="text-[10px] uppercase tracking-[5px] text-blue-400 font-semibold">
                Core Computer & CCTV
              </p>

              <h1 className="text-5xl md:text-6xl font-semibold text-white leading-tight mt-5">
                Gallery
              </h1>

            </div>

          </div>

        </section>

        {/* ================= TOP GRID ================= */}
        <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-24">

          <div className="grid md:grid-cols-12 gap-5">

            <div className="md:col-span-8 relative overflow-hidden h-[420px] group">

              <img
                src={gallery[0].img}
                alt=""
                className="w-full h-full object-cover group-hover:scale-105 duration-700"
              />

              <div className="absolute inset-0 bg-black/30"></div>

              <div className="absolute bottom-10 left-10">

                <p className="text-white/70 uppercase tracking-[4px] text-xs">
                  Core Computer & CCTV
                </p>

                <h1 className="text-5xl font-semibold text-white mt-4 leading-tight">
                  Gallery
                </h1>

              </div>

            </div>

            <div className="md:col-span-4 flex flex-col gap-5">

              {[gallery[1], gallery[2]].map((item, i) => (
                <div key={i} className="relative overflow-hidden h-[197px] group">

                  <img
                    src={item.img}
                    alt=""
                    className="w-full h-full object-cover group-hover:scale-105 duration-700"
                  />

                  <div className="absolute inset-0 bg-black/40"></div>

                  <div className="absolute bottom-6 left-6">

                    <h2 className="text-2xl font-medium text-white">
                      {item.title}
                    </h2>

                  </div>

                </div>
              ))}

            </div>

          </div>

        </div>

        {/* ================= ABOUT BLOCK ================= */}
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16">

          <div className="grid lg:grid-cols-12 gap-5">

            <div className="lg:col-span-7 overflow-hidden h-[420px] group">

              <img
                src={gallery[3].img}
                alt=""
                className="w-full h-full object-cover group-hover:scale-105 duration-700"
              />

            </div>

            <div className="lg:col-span-5 bg-white p-12 flex flex-col justify-center">

              <p className="text-[10px] tracking-[5px] uppercase text-blue-600 font-semibold">
                About Us
              </p>

              <h2 className="text-4xl font-semibold text-black mt-5 leading-tight">
                Computer & CCTV <br />
                Solutions
              </h2>

              <p className="text-sm text-gray-500 leading-relaxed mt-6">
                We provide custom PC build,
                computer repair, CCTV installation
                and maintenance services with
                trusted support and premium quality.
              </p>

              <button className="mt-8 border border-black px-7 py-3 text-sm hover:bg-black hover:text-white duration-300 w-fit">
                Explore More
              </button>

            </div>

          </div>

        </div>

        {/* ================= BOTTOM MASONRY ================= */}
        <div className="max-w-7xl mx-auto px-6 lg:px-10 pb-24">

          <div className="flex items-center justify-between mb-10">

            <h2 className="text-3xl font-semibold text-black">
              Our Projects
            </h2>

            <p className="text-sm text-gray-500 uppercase tracking-[4px]">
              View All
            </p>

          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">

            <div className="space-y-5">

              <div className="overflow-hidden h-[320px] group">
                <img src={gallery[4].img} className="w-full h-full object-cover group-hover:scale-105 duration-700" />
              </div>

            </div>

            <div className="space-y-5">

              <div className="overflow-hidden h-[180px] group">
                <img src={gallery[1].img} className="w-full h-full object-cover group-hover:scale-105 duration-700" />
              </div>

              <div className="overflow-hidden h-[135px] group">
                <img src={gallery[2].img} className="w-full h-full object-cover group-hover:scale-105 duration-700" />
              </div>

            </div>

            <div className="space-y-5">

              <div className="overflow-hidden h-[320px] group">
                <img src={gallery[5].img} className="w-full h-full object-cover group-hover:scale-105 duration-700" />
              </div>

            </div>

            <div className="space-y-5">

              <div className="overflow-hidden h-[135px] group">
                <img src={gallery[0].img} className="w-full h-full object-cover group-hover:scale-105 duration-700" />
              </div>

              <div className="overflow-hidden h-[180px] group">
                <img src={gallery[3].img} className="w-full h-full object-cover group-hover:scale-105 duration-700" />
              </div>

            </div>

          </div>

        </div>

      </section>
    </>
  );
}