import { useState, useEffect } from "react";
import { FaBars, FaTimes, FaTicketAlt } from "react-icons/fa";
import { SITE } from "../../constants/site";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Now Showing", href: "#movies" },
    { name: "Showtimes", href: "#showtimes" },
    { name: "Experience", href: "#experience" },
    { name: "Coming Soon", href: "#coming-soon" },
    { name: "Gallery", href: "#gallery" },
    { name: "Location", href: "#location" },
  ];

  function openBooking() {
    window.open(SITE.bookingUrl, "_blank", "noopener,noreferrer");
  }

  return (
    <>
      <header
        className={`fixed top-0 left-0 z-50 w-full transition-all duration-500 ${
          scrolled
            ? "border-b border-white/5 bg-[#090909]/85 py-4 backdrop-blur-2xl shadow-xl shadow-black/50"
            : "border-b border-transparent bg-gradient-to-b from-black/90 via-black/40 to-transparent py-6 md:py-8"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 sm:px-10">
          {/* Logo */}
          <a href="#" className="group flex flex-col focus:outline-none">
            <span className="font-['Bebas_Neue'] text-3xl tracking-[4px] text-[#F4DB25] transition-transform duration-300 group-hover:scale-105 sm:text-4xl">
              ELEYE
            </span>
            <span className="-mt-1.5 text-[9px] font-medium uppercase tracking-[5px] text-zinc-400">
              Multiplex • Jorhat
            </span>
          </a>

          {/* Centered Nav Links */}
          <nav className="hidden lg:flex items-center gap-10 text-xs font-medium uppercase tracking-[3px] text-zinc-300">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="transition-colors duration-300 hover:text-[#F4DB25] focus:text-[#F4DB25] focus:outline-none"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* CTA Right (Desktop) */}
          <div className="hidden md:flex items-center">
            <button
              type="button"
              onClick={openBooking}
              className="inline-flex items-center gap-2.5 rounded-full border border-[#F4DB25]/40 bg-[#F4DB25]/10 px-6 py-2.5 text-xs font-semibold uppercase tracking-[2px] text-[#F4DB25] transition-all duration-300 hover:bg-[#F4DB25] hover:text-black hover:shadow-lg hover:shadow-[#F4DB25]/20 focus:outline-none"
            >
              <FaTicketAlt aria-hidden="true" />
              Book Tickets
            </button>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-zinc-900/80 text-white transition hover:border-[#F4DB25]/50 lg:hidden focus:outline-none"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <FaTimes size={18} /> : <FaBars size={18} />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      <div
        className={`fixed inset-0 z-40 bg-black/95 backdrop-blur-3xl transition-all duration-500 lg:hidden ${
          mobileMenuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex h-full flex-col justify-between px-8 py-28">
          <nav className="flex flex-col gap-7 text-center">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="font-['Bebas_Neue'] text-4xl tracking-[4px] text-zinc-200 transition hover:text-[#F4DB25]"
              >
                {link.name}
              </a>
            ))}
          </nav>

          <div className="flex flex-col gap-4 text-center">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                openBooking();
              }}
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#F4DB25] py-4 text-sm font-semibold uppercase tracking-[2px] text-black shadow-xl shadow-[#F4DB25]/20 active:scale-95"
            >
              <FaTicketAlt />
              Book Tickets on BookMyShow
            </button>
            <p className="text-xs text-zinc-500">
              Eleye Multiplex, A.T. Road, Jorhat
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
