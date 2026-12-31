import { ArrowUpRight, Fish, Heart, Sparkles } from "lucide-react";

const About = () => {
  return (
    <section id="about" className="bg-[#F0F0E7] px-5 py-20 md:px-12 lg:px-20">
      <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2 md:gap-16">
        {/* Image */}
        <div className="relative">
          <div className="aspect-[4/5] overflow-hidden bg-[#DCE2D8]">
            <img
              src="/images/about-farm.jpg"
              alt="Midhula Farm Hut aquarium and ornamental fish"
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </div>

          <div className="absolute -bottom-5 -right-3 bg-[#10231E] px-6 py-5 text-[#F0F0E7] md:-right-6">
            <Fish size={25} strokeWidth={1.4} />
            <p className="mt-2 text-sm font-medium">
              A world of aquatic beauty
            </p>
          </div>
        </div>

        {/* Content */}
        <div className="py-4">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#71836C]">
            Get to know us
          </p>

          <h2 className="text-3xl font-semibold leading-tight tracking-tight text-[#10231E] md:text-5xl">
            Bringing the beauty of aquatic life closer to you.
          </h2>

          <p className="mt-6 text-sm leading-8 text-[#68736B]">
            Welcome to Midhula Farm Hut, where you can explore the colourful
            world of ornamental fish and aquariums. Discover beautiful fish
            collections and aquarium essentials for your aquatic space.
          </p>

          <p className="mt-4 text-sm leading-8 text-[#68736B]">
            Whether you are starting your first aquarium or expanding your
            collection, explore our selection and get in touch with us.
          </p>

          <div className="mt-8 grid grid-cols-2 gap-5 border-y border-[#D7DCD1] py-6">
            <div className="flex items-start gap-3">
              <Heart className="mt-1 text-[#71836C]" size={20} />
              <div>
                <h3 className="text-sm font-semibold text-[#10231E]">
                  Passion for Fish
                </h3>
                <p className="mt-1 text-xs leading-5 text-[#7B867C]">
                  Celebrating aquatic life.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Sparkles className="mt-1 text-[#71836C]" size={20} />
              <div>
                <h3 className="text-sm font-semibold text-[#10231E]">
                  Explore More
                </h3>
                <p className="mt-1 text-xs leading-5 text-[#7B867C]">
                  Find your aquarium favourites.
                </p>
              </div>
            </div>
          </div>

          <a
            href="https://www.instagram.com/midhula_farm_hut/"
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-flex items-center gap-3 bg-[#10231E] px-6 py-4 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-[#263C32]"
          >
            Discover Our Story
            <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default About;
