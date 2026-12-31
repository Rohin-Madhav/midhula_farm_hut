import { ArrowUpRight } from "lucide-react";

const galleryImages = [
  {
    image: "/images/gallery-1.jpg",
    title: "Colourful Collections",
    category: "Ornamental Fish",
    className: "md:col-span-2 md:row-span-2",
  },
  {
    image: "/images/gallery-2.jpg",
    title: "Aquarium Life",
    category: "Aquariums",
    className: "",
  },
  {
    image: "/images/gallery-3.jpg",
    title: "Beautiful Betta",
    category: "Betta Collection",
    className: "",
  },
  {
    image: "/images/gallery-4.jpg",
    title: "Underwater World",
    category: "Fish Collection",
    className: "",
  },
  {
    image: "/images/gallery-5.jpg",
    title: "Aquarium Details",
    category: "Aquarium Setup",
    className: "",
  },
];

const Gallery = () => {
  return (
    <section id="gallery" className="bg-[#10231E] px-5 py-20 md:px-12 lg:px-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#A8B99D]">
              A glimpse into our world
            </p>

            <h2 className="text-3xl font-semibold tracking-tight text-[#F0F0E7] md:text-5xl">
              Life in Colour<span className="text-[#A8B99D]">.</span>
            </h2>
          </div>

          <a
            href="https://www.instagram.com/midhula_farm_hut/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#D5DDD1] transition hover:text-white"
          >
            Follow us on Instagram <ArrowUpRight size={17} />
          </a>
        </div>

        <div className="grid auto-rows-[190px] grid-cols-1 gap-4 sm:grid-cols-2 md:auto-rows-[220px] md:grid-cols-3">
          {galleryImages.map((item, index) => (
            <a
              href="https://www.instagram.com/midhula_farm_hut/"
              target="_blank"
              rel="noreferrer"
              key={item.image}
              className={`group relative overflow-hidden bg-[#263C32] ${item.className}`}
            >
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />

              <div className="absolute bottom-0 left-0 p-5">
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#C4D0BD]">
                  {item.category}
                </p>
                <h3 className="mt-1 text-lg font-medium text-white">
                  {item.title}
                </h3>
              </div>

              <div className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white opacity-0 backdrop-blur-sm transition group-hover:opacity-100">
                <ArrowUpRight size={17} />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
