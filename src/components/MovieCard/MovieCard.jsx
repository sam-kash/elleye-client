import { FaClock, FaTicketAlt } from "react-icons/fa";

const FALLBACK_POSTER =
  "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=600&q=80";

export default function MovieCard({ movie, onBook }) {
  const { title, language, duration, certificate, showtimes, poster } = movie;

  // 🧹 Sanitize Poster: Reject broken BookMyShow CDN links immediately
  const validPoster =
    poster &&
    typeof poster === "string" &&
    poster.startsWith("http") &&
    !poster.includes("bmscdn.com")
      ? poster
      : FALLBACK_POSTER;

  console.log(`[MovieCard] ${title} -> Using poster:`, validPoster);

  return (
    <article className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-[#171717] p-5 transition-all duration-500 hover:-translate-y-2 hover:rotate-[-0.5deg] hover:border-[#F4DB25]/40 hover:shadow-2xl hover:shadow-[#F4DB25]/10">
      <div>
        {/* Poster Image Container */}
        <div className="relative aspect-[2/3] w-full overflow-hidden rounded-2xl bg-zinc-900">
          <img
            src={validPoster}
            alt={`${title} movie poster`}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = FALLBACK_POSTER;
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-40" />

          {/* Certificate Badge */}
          {certificate && (
            <div className="absolute top-3 right-3 rounded-full border border-white/20 bg-black/60 px-3 py-1 text-[11px] font-semibold tracking-wider text-white backdrop-blur-md">
              {certificate}
            </div>
          )}
        </div>

        {/* Info */}
        <div className="mt-5 px-1">
          <p className="text-xs font-semibold uppercase tracking-[3px] text-[#F4DB25]">
            {language}
          </p>
          <h3 className="font-['Bebas_Neue'] text-3xl sm:text-4xl tracking-wider text-white mt-1 leading-none group-hover:text-[#F4DB25] transition-colors duration-300">
            {title}
          </h3>

          <div className="mt-3 flex items-center gap-3 text-xs text-zinc-400">
            <span className="flex items-center gap-1.5 font-medium">
              <FaClock className="text-[#F4DB25]" /> {duration}
            </span>
          </div>

          {/* Showtimes Pill List */}
          <div className="mt-5">
            <p className="text-[10px] uppercase tracking-[3px] text-zinc-500 mb-2.5 font-medium">
              Today&apos;s Shows
            </p>
            <div className="flex flex-wrap gap-2.5">
              {showtimes &&
                showtimes.map((st) => (
                  <span
                    key={typeof st === "string" ? st : st.time}
                    className="inline-flex items-center justify-center whitespace-nowrap rounded-full border border-[#F4DB25]/35 bg-[#F4DB25]/10 px-4 py-2 text-xs font-semibold tracking-wide text-[#F4DB25] transition hover:border-[#F4DB25] hover:bg-[#F4DB25] hover:text-black"
                  >
                    {typeof st === "string" ? st : st.time}
                  </span>
                ))}
            </div>
          </div>
        </div>
      </div>

      {/* CTA Button */}
      <div className="mt-7 px-1 pb-1">
        <button
          type="button"
          onClick={onBook}
          className="w-full inline-flex items-center justify-center gap-2.5 rounded-full border border-[#F4DB25]/40 bg-[#F4DB25]/10 py-3.5 px-6 text-xs sm:text-sm font-semibold uppercase tracking-[2px] text-[#F4DB25] transition-all duration-300 hover:bg-[#F4DB25] hover:text-black hover:shadow-lg hover:shadow-[#F4DB25]/20 focus:outline-none"
        >
          <FaTicketAlt />
          Book Tickets
        </button>
      </div>
    </article>
  );
}