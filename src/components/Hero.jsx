import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Sparkles,
  Tag,
} from "lucide-react";
import specialofferimg from "../assets/Images/special.webp";
import rarefishimg from "../assets/Images/rare.webp";
import newfishimg from "../assets/Images/new.webp";

const slides = [
  {
    type: "SPECIAL OFFER",
    eyebrow: "LIMITED TIME OFFER",
    title: "Something special for your aquarium",
    button: "Explore offers",
    image: specialofferimg,
    color: "bg-[#D4A373]",
    number: "01",
    link: "#collections",
  },
  {
    type: "RARE ARRIVAL",
    eyebrow: "EXCLUSIVE COLLECTION",
    title: "Rare beauties Extraordinary colours",
    button: "Discover rare fish",
    image: rarefishimg,
    color: "bg-[#A8B99D]",
    number: "02",
    link: "#collections",
  },
  {
    type: "NEW ARRIVALS",
    eyebrow: "JUST ARRIVED",
    title: "Fresh arrivals for fish lovers",
    button: "View new arrivals",
    image: newfishimg,
    color: "bg-[#C58C70]",
    number: "03",
    link: "#collections",
  },
];

const Hero = () => {
  const [active, setActive] = useState(0);

  const current = slides[active];

  const nextSlide = () => {
    setActive((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setActive((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <section id="home" className="bg-[#F0F0E7] px-4 pb-12 pt-28 sm:px-8 lg:px-14">
      <div className="relative mx-auto max-w-[1500px] overflow-hidden rounded-2xl bg-[#10231E]">
        <div className="grid min-h-[570px] lg:grid-cols-2">
          {/* LEFT CONTENT */}
          <div
            key={current.number}
            className="flex flex-col justify-center px-7 py-14 sm:px-12 lg:px-16"
          >
            {/* Category label */}
            <div className="mb-8 flex items-center gap-3">
              <span className={`rounded-full p-2 ${current.color}`}>
                {active === 0 ? (
                  <Tag size={16} className="text-[#10231E]" />
                ) : (
                  <Sparkles size={16} className="text-[#10231E]" />
                )}
              </span>

              <div>
                <p className="text-[10px] tracking-[0.25em] text-[#A8B99D]">
                  {current.eyebrow}
                </p>
                <p className="mt-1 text-xs text-white/50">MIDHULA FARM HUT</p>
              </div>
            </div>

            {/* Heading */}
            <h1 className="max-w-xl font-serif text-5xl leading-[1.08] text-[#F0F0E7] sm:text-5xl lg:text-6xl">
              {current.title}
            </h1>

            {/* CTA */}
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href={current.link}
                className="group flex items-center gap-4 rounded-full bg-[#F0F0E7] px-6 py-4 text-xs font-semibold text-[#10231E] transition hover:bg-[#A8B99D]"
              >
                {current.button}
                <ArrowUpRight
                  size={17}
                  className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </a>

              <a
                href="https://wa.me/918129120437"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 text-xs text-white/70 transition hover:text-white"
              >
                <i
                  className="fa fa-whatsapp"
                  style={{ fontSize: "30px", lineHeight: 1 }}
                  aria-hidden="true"
                />
                Enquire now
              </a>
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="relative min-h-[350px] overflow-hidden lg:min-h-full">
            <img
              key={current.image}
              src={current.image}
              alt={current.type}
              className="absolute inset-0 h-full w-full object-cover animate-in fade-in duration-500"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#10231E]/50 via-transparent to-transparent" />

            {/* Slide number */}
            <div className="absolute bottom-7 right-7 font-serif text-5xl text-white">
              {current.number}
              <span className="ml-2 text-base text-white/50">/ 03</span>
            </div>
          </div>
        </div>

        {/* CAROUSEL CONTROLS */}
        <div className="flex items-center justify-between border-t border-white/10 px-7 py-5 sm:px-12 lg:px-16">
          {/* Indicators */}
          <div className="flex items-center gap-3">
            {slides.map((slide, index) => (
              <button
                key={slide.number}
                onClick={() => setActive(index)}
                aria-label={`Go to slide ${index + 1}`}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  active === index
                    ? "w-10 bg-[#A8B99D]"
                    : "w-5 bg-white/25 hover:bg-white/50"
                }`}
              />
            ))}
          </div>

          {/* Navigation */}
          <div className="flex gap-3">
            <button
              onClick={prevSlide}
              aria-label="Previous slide"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white transition hover:bg-white hover:text-[#10231E]"
            >
              <ArrowLeft size={18} />
            </button>

            <button
              onClick={nextSlide}
              aria-label="Next slide"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white transition hover:bg-white hover:text-[#10231E]"
            >
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
