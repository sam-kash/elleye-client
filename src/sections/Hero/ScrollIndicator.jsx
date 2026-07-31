import { FaChevronDown } from "react-icons/fa";

export default function ScrollIndicator() {
  return (
    <a
      data-scroll-indicator
      href="#featured-movie"
      aria-label="Scroll to movies"
      className="absolute bottom-8 left-1/2 z-20 hidden -translate-x-1/2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F4DB25] md:block"
    >
      <span className="flex flex-col items-center">
        <span className="mb-2 text-xs uppercase tracking-[4px] text-zinc-400">
          Scroll
        </span>
        <FaChevronDown className="animate-bounce text-zinc-300" />
      </span>
    </a>
  );
}
