import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";

import Logo from "../assets/Logo/Midhula_Farm_Hut.png";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "Our Story", href: "#about" },
    { name: "Shop", href: "#collections" },
    { name: "Gallery", href: "#gallery" },
    { name: "Contact", href: "#contact" },
  ];

  const whatsappLink = "https://wa.me/918129120437";

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-[#10231E]">
      <nav className="mx-auto flex max-w-[1500px] items-center justify-between px-5 py-4 sm:px-8 lg:px-14">
        {/* LOGO */}
        <a href="#home" className="group flex items-center gap-3">
          <img
            src={Logo}
            alt="Midhula Farm Hut Logo"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[#A8B99D]/50 text-lg font-serif text-[#F0F0E7] transition group-hover:bg-[#A8B99D] group-hover:text-[#10231E]"
          />

          <div>
            <h1 className="font-serif text-xl leading-none tracking-wide text-[#F0F0E7]">
              Midhula
            </h1>

            <p className="mt-1.5 text-[9px] uppercase tracking-[0.35em] text-[#A8B99D]">
              Farm Hut
            </p>
          </div>
        </a>

        {/* DESKTOP NAVIGATION */}
        <div className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="relative text-[13px] text-white/65 transition-colors duration-300 hover:text-[#A8B99D]"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* WHATSAPP CTA */}
        <a
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden items-center gap-2 rounded-full bg-[#F0F0E7] px-5 py-3 text-xs font-semibold text-[#10231E] transition duration-300 hover:bg-[#A8B99D] lg:flex"
        >
          <i
            className="fa fa-whatsapp"
            style={{ fontSize: "30px", lineHeight: 1 }}
            aria-hidden="true"
          />
          WhatsApp Us
          <ArrowUpRight size={15} />
        </a>

        {/* MOBILE TOGGLE */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-[#F0F0E7] transition hover:bg-white/10 lg:hidden"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </nav>

      {/* MOBILE MENU */}
      <div
        className={`overflow-hidden border-t border-white/10 bg-[#10231E] transition-all duration-300 lg:hidden ${
          menuOpen
            ? "max-h-[450px] opacity-100"
            : "max-h-0 border-transparent opacity-0"
        }`}
      >
        <div className="px-6 py-7 sm:px-8">
          <div className="flex flex-col">
            {navLinks.map((link, index) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-between border-b border-white/10 py-4 text-sm text-[#F0F0E7]/80 transition hover:text-[#A8B99D]"
              >
                <span>{link.name}</span>
                <span className="text-xs text-white/30">0{index + 1}</span>
              </a>
            ))}
          </div>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 flex items-center justify-center gap-3 rounded-full bg-[#F0F0E7] px-5 py-4 text-sm font-semibold text-[#10231E]"
          >
            <i
              className="fa fa-whatsapp"
              style={{ fontSize: "30px", lineHeight: 1 }}
              aria-hidden="true"
            />
            Chat with us on WhatsApp
            <ArrowUpRight size={17} />
          </a>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
