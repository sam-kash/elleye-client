import { FaInstagram, FaFacebookF, FaTicketAlt } from "react-icons/fa";
import Container from "../../components/ui/Container";
import { SITE } from "../../constants/site";

export default function Footer() {
  function openBooking() {
    window.open(SITE.bookingUrl, "_blank", "noopener,noreferrer");
  }

  return (
    <footer className="border-t border-white/10 bg-[#090909] py-16 text-zinc-400">
      <Container>
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
          {/* Logo */}
          <div className="flex flex-col items-center md:items-start">
            <span className="font-['Bebas_Neue'] text-4xl tracking-[4px] text-[#F4DB25]">
              ELEYE
            </span>
            <span className="-mt-2 text-[10px] uppercase tracking-[4px] text-zinc-500">
              Multiplex • Jorhat
            </span>
          </div>

          {/* Quick Nav Links */}
          <nav className="flex flex-wrap justify-center gap-6 text-xs uppercase tracking-[2px] text-zinc-400">
            <a href="#featured-movie" className="transition hover:text-[#F4DB25]">
              Featured
            </a>
            <a href="#movies" className="transition hover:text-[#F4DB25]">
              Now Showing
            </a>
            <a href="#showtimes" className="transition hover:text-[#F4DB25]">
              Showtimes
            </a>
            <a href="#experience" className="transition hover:text-[#F4DB25]">
              Experience
            </a>
            <a href="#coming-soon" className="transition hover:text-[#F4DB25]">
              Coming Soon
            </a>
            <a href="#location" className="transition hover:text-[#F4DB25]">
              Location
            </a>
          </nav>

          {/* Socials & BookMyShow Button */}
          <div className="flex items-center gap-4">
            <a
              href={SITE.instagram || "#"}
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/5 text-zinc-300 transition hover:border-[#F4DB25] hover:text-[#F4DB25]"
            >
              <FaInstagram size={16} />
            </a>
            <a
              href={SITE.facebook || "#"}
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/5 text-zinc-300 transition hover:border-[#F4DB25] hover:text-[#F4DB25]"
            >
              <FaFacebookF size={14} />
            </a>

            <button
              type="button"
              onClick={openBooking}
              className="inline-flex items-center gap-2 rounded-full border border-[#F4DB25]/40 bg-[#F4DB25]/10 px-5 py-2.5 text-xs font-semibold uppercase tracking-[2px] text-[#F4DB25] transition hover:bg-[#F4DB25] hover:text-black"
            >
              <FaTicketAlt />
              BookMyShow
            </button>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 border-t border-white/10 pt-8 text-center text-xs text-zinc-600">
          <p>© {new Date().getFullYear()} Eleye Multiplex, Jorhat. All Rights Reserved.</p>
        </div>
      </Container>
    </footer>
  );
}
