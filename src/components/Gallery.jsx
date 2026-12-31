
import { ArrowUpRight, Play } from "lucide-react";
import plantsimg from "../assets/Images/plants.webp";
import fishbreedingimg from "../assets/Images/fish_breeding.webp";
import shrimpimg from "../assets/Images/shrimps_caryfish.webp";
import guppyvideo from "../assets/videos/guppy_fish.mp4";
import bettavideo from "../assets/videos/betta_fish.mp4";
import ornamnetalfishvideo from "../assets/videos/ornamental_fish.mp4";

const galleryItems = [
  {
    type: "video",
    src: guppyvideo,
    poster: "/images/gallery-guppies.jpg",
    category: "Guppy Collection",
    className: "md:col-span-2 md:row-span-2",
  },
  {
    type: "video",
    src: bettavideo,
    poster: "/images/gallery-betta.jpg",
    category: "Betta Collection",
    className: "",
  },
  {
    type: "image",
    src: shrimpimg,
    category: "Aquatic Invertebrates",
    className: "",
  },
//   {
//     type: "video",
//     src: "/videos/gallery-farm-pond.mp4",
//     poster: "/images/gallery-pond.jpg",
//     title: "Life at the Farm",
//     category: "Breeding Ponds",
//     className: "",
//   },
{
  type: "image",
  src: plantsimg,
  category: "Live Plants",
  className: "",
},
 {
    type: "video",
    src: ornamnetalfishvideo,
    poster: "/images/gallery-ornamental.jpg",
    category: "Ornamental Fish",
    className: "",
  },
  {
    type: "image",
    src: fishbreedingimg,
    category: "Fish Breeding",
    className: "",
  },
 
//   {
//     type: "image",
//     src: "/images/gallery-live-food.jpg",
//     title: "Live Fish Food",
//     category: "Live Moina & Feeds",
//     className: "",
//   },
];

const Gallery = () => {
  return (
    <section
      id="gallery"
      className="bg-[#10231E] px-5 py-20 md:px-12 lg:px-20"
    >
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#A8B99D]">
              A glimpse into our world
            </p>

            <h2 className="text-3xl font-semibold tracking-tight text-[#F0F0E7] md:text-5xl">
              Life in Colour
            </h2>

           
          </div>

          <a
            href="https://www.instagram.com/midhula_farm_hut/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#D5DDD1] transition hover:text-white"
          >
            Follow us on Instagram
            <ArrowUpRight size={17} />
          </a>
        </div>

        {/* Mixed Media Gallery */}
        <div className="grid auto-rows-[190px] grid-cols-1 gap-4 sm:grid-cols-2 md:auto-rows-[220px] md:grid-cols-3">

          {galleryItems.map((item, index) => (
            <div
              key={item.src}
              className={`group relative overflow-hidden bg-[#263C32] ${item.className}`}
            >
              {/* Image */}
              {item.type === "image" ? (
                <img
                  src={item.src}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
              ) : (
                /* Video */
                <>
                  <video
                    src={item.src}
                    poster={item.poster}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />

                  {/* Video indicator */}
                  <div className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-black/30 text-white backdrop-blur-sm">
                    <Play size={14} fill="white" />
                  </div>
                </>
              )}

              {/* Overlay */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/5 to-transparent" />

              {/* Content */}
              <div className="pointer-events-none absolute bottom-0 left-0 p-5">
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#C4D0BD]">
                  {item.category}
                </p>

                <h3 className="mt-1 text-lg font-medium text-white">
                  {item.title}
                </h3>
              </div>

              {/* Hover icon */}
              <div className="pointer-events-none absolute right-4 bottom-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white opacity-0 backdrop-blur-sm transition group-hover:opacity-100">
                <ArrowUpRight size={17} />
              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default Gallery;
