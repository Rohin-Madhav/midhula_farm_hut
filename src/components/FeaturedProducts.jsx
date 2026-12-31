import { ArrowRight } from "lucide-react";

const products = [
  {
    name: "Betta Fish",
    category: "Ornamental Fish",
    image: "/images/product-betta.jpg",
    tag: "Popular",
  },
  {
    name: "Goldfish",
    category: "Ornamental Fish",
    image: "/images/product-goldfish.jpg",
    tag: "Collection",
  },
  {
    name: "Flowerhorn",
    category: "Premium Fish",
    image: "/images/product-flowerhorn.jpg",
    tag: "Featured",
  },
  {
    name: "Aquarium Setup",
    category: "Aquarium",
    image: "/images/product-aquarium.jpg",
    tag: "Explore",
  },
];

const FeaturedProducts = () => {
  const whatsappLink = "https://wa.me/918129120437";

  return (
    <section
      id="products"
      className="bg-[#F0F0E7] px-5 py-20 md:px-12 lg:px-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#71836C]">
              Explore our selection
            </p>

            <h2 className="text-3xl font-semibold tracking-tight text-[#10231E] md:text-5xl">
              Featured Products<span className="text-[#91A58A]">.</span>
            </h2>

            <p className="mt-4 max-w-lg text-sm leading-7 text-[#68736B]">
              Discover our ornamental fish and aquarium collections. Find
              something special for your space.
            </p>
          </div>

          <a
            href="#collections"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#10231E] transition hover:gap-4"
          >
            Explore collections <ArrowRight size={17} />
          </a>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <article
              key={product.name}
              className="group overflow-hidden rounded-sm bg-white"
            >
              <div className="relative aspect-[4/4.5] overflow-hidden bg-[#DCE2D8]">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />

                <span className="absolute left-4 top-4 bg-[#10231E] px-3 py-1.5 text-[10px] font-medium uppercase tracking-wider text-white">
                  {product.tag}
                </span>
              </div>

              <div className="p-5">
                <p className="text-xs uppercase tracking-wider text-[#899589]">
                  {product.category}
                </p>

                <h3 className="mt-2 text-lg font-semibold text-[#10231E]">
                  {product.name}
                </h3>

                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 flex w-full items-center justify-center gap-2 border border-[#10231E] px-4 py-3 text-xs font-semibold text-[#10231E] transition hover:bg-[#10231E] hover:text-white"
                >
                  <i
                    className="fa fa-whatsapp"
                    style={{ fontSize: "30px", lineHeight: 1 }}
                    aria-hidden="true"
                  />
                  Enquire Now
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
