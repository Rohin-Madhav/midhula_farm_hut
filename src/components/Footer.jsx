import { ArrowUpRight, ArrowUp } from "lucide-react";

const Footer = () => {
  const whatsappLink = "https://wa.me/918129120437";

  return (
    <footer className="bg-[#10231E] px-5 pb-8 pt-16 text-[#F0F0E7] md:px-12 lg:px-20">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 border-b border-white/10 pb-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-2">
            <a href="#home" className="inline-block">
              <h2 className="text-2xl font-semibold tracking-tight">
                MIDHULA<span className="text-[#A8B99D]">.</span>
              </h2>
              <p className="mt-1 text-[10px] uppercase tracking-[0.3em] text-[#A8B99D]">
                Farm Hut
              </p>
            </a>

            <p className="mt-6 max-w-sm text-sm leading-7 text-[#AEBBB0]">
              Explore the colourful world of ornamental fish and aquariums with
              Midhula Farm Hut.
            </p>

            <div className="mt-6 flex gap-3">
              <a
                href="https://www.instagram.com/midhula_farm_hut/"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center border border-white/20 transition hover:border-[#A8B99D] hover:text-[#A8B99D]"
              >
                <i
                  className="fa fa-instagram"
                  style={{ fontSize: "30px", lineHeight: 1 }}
                  aria-hidden="true"
                />
              </a>

              <a
                href={whatsappLink}
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
                className="flex h-10 w-10 items-center justify-center border border-white/20 transition hover:border-[#A8B99D] hover:text-[#A8B99D]"
              >
                <i
                  className="fa fa-whatsapp"
                  style={{ fontSize: "30px", lineHeight: 1 }}
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="mb-6 text-xs font-semibold uppercase tracking-[0.2em] text-[#A8B99D]">
              Explore
            </h3>

            <ul className="space-y-4 text-sm text-[#C5CEC4]">
              <li>
                <a href="#home" className="transition hover:text-white">
                  Home
                </a>
              </li>
              <li>
                <a href="#collections" className="transition hover:text-white">
                  Collections
                </a>
              </li>
            
              <li>
                <a href="#gallery" className="transition hover:text-white">
                  Gallery
                </a>
              </li>
              <li>
                <a href="#about" className="transition hover:text-white">
                  About Us
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-6 text-xs font-semibold uppercase tracking-[0.2em] text-[#A8B99D]">
              Get in Touch
            </h3>

            <p className="mb-5 text-sm leading-7 text-[#C5CEC4]">
              Have a question or looking for something special? Contact us
              directly.
            </p>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#F0F0E7] transition hover:text-[#A8B99D]"
            >
              Send an enquiry <ArrowUpRight size={16} />
            </a>
          </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-col items-start justify-between gap-5 pt-7 sm:flex-row sm:items-center">
          <p className="text-xs text-[#89978B]">
            © {new Date().getFullYear()} Midhula Farm Hut. All rights reserved.
          </p>

          <a
            href="#home"
            aria-label="Back to top"
            className="flex h-10 w-10 items-center justify-center border border-white/20 transition hover:border-[#A8B99D] hover:text-[#A8B99D]"
          >
            <ArrowUp size={17} />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
