import { ArrowUpRight } from "lucide-react";
import ornamentalfishimg from "../assets/Images/ornamental.webp";
import bettaimg from "../assets/Images/betta.webp";
import aquariumimg from "../assets/Images/aquarium.webp";
import accessoriesimg from "../assets/Images/accessories.webp";

const categories = [
  {
    name: "Ornamental Fish",
    image: ornamentalfishimg,
    link: "#products",
  },
  {
    name: "Betta Collection",
    image: bettaimg,
    link: "#products",
  },
  {
    name: "Aquariums",
    image: aquariumimg,
    link: "#products",
  },
  {
    name: "Accessories",
    image: accessoriesimg,
    link: "#products",
  },
];

const Categories = () => {
  return (
    <section
      id="collections"
      className="bg-[#F0F0E7] px-5 py-20 sm:px-8 lg:px-14 lg:py-28"
    >
      <div className="mx-auto max-w-[1500px]">
        {/* SECTION HEADER */}
        <div className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-serif text-4xl text-[#10231E] sm:text-5xl lg:text-6xl">
              Find your favourites
            </h2>

            <p className="mt-4 max-w-lg text-sm leading-7 text-[#647066]">
              From colourful ornamental fish to aquarium essentials, explore
              everything for your aquatic world.
            </p>
          </div>

          <a
            href="#products"
            className="group inline-flex items-center gap-3 self-start border-b border-[#10231E]/30 pb-2 text-xs font-semibold uppercase tracking-widest text-[#10231E] sm:self-auto"
          >
            Explore everything
            <ArrowUpRight
              size={16}
              className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </a>
        </div>

        {/* CATEGORY GRID */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => (
            <a key={category.number} href={category.link} className="group">
              {/* IMAGE */}
              <div className="relative aspect-[4/5] overflow-hidden bg-[#DCDDD2]">
                <img
                  src={category.image}
                  alt={category.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                {/* IMAGE OVERLAY */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#10231E]/75 via-transparent to-transparent" />

                {/* NUMBER */}
                <span className="absolute left-5 top-5 text-xs tracking-widest text-white/80">
                  {category.number}
                </span>

                {/* ARROW */}
                <div className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#10231E] transition-transform duration-300 group-hover:rotate-45">
                  <ArrowUpRight size={18} />
                </div>

                {/* CONTENT */}
                <div className="absolute bottom-0 left-0 p-5 text-white sm:p-6">
                  <h3 className="font-serif text-2xl sm:text-3xl">
                    {category.name}
                  </h3>

                  <p className="mt-2 text-xs leading-6 text-white/75">
                    {category.description}
                  </p>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
