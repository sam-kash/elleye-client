import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { FaClock, FaStar, FaTicketAlt, FaPlay } from "react-icons/fa";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Button from "../../components/ui/Button";
import Container from "../../components/ui/Container";
import SectionTitle from "../../components/ui/SectionTitle";
import TrailerModal from "../../components/ui/TrailerModal";
import { SITE } from "../../constants/site";
import { fetchLiveMovies } from "../../services/api";

gsap.registerPlugin(ScrollTrigger);

const INITIAL_FEATURED = {
  title: "Spider-Man: Brand New Day",
  language: "English / Hindi (3D)",
  duration: "2h 15m",
  certificate: "U/A 13+",
  rating: "8.6 IMDb",
  audioFormat: "3D • Dolby Atmos / 7.1",
  synopsis:
    "Peter Parker navigates a new era in New York City, confronting powerful new threats while balancing his identity and duty on the big screen.",
  poster: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=600&q=80",
  showtimes: ["09:15 AM", "12:10 PM", "03:05 PM", "06:00 PM", "08:55 PM"],
};

export default function FeaturedMovie() {
  const sectionRef = useRef(null);
  const [trailerOpen, setTrailerOpen] = useState(false);
  const [movieData, setMovieData] = useState(INITIAL_FEATURED);

  useEffect(() => {
    async function loadFeatured() {
      const liveData = await fetchLiveMovies();
      if (liveData && liveData.length > 0) {
        const top = liveData[0];
        setMovieData({
          title: top.title,
          language: top.language || "English / Hindi (3D)",
          duration: top.duration || "2h 15m",
          certificate: top.certificate || "U/A 13+",
          rating: top.imdbRating ? `${top.imdbRating} IMDb` : "8.6 IMDb",
          synopsis: top.synopsis || INITIAL_FEATURED.synopsis,
          poster: top.poster && !top.poster.includes("bmscdn.com") ? top.poster : INITIAL_FEATURED.poster,
          showtimes: Array.isArray(top.showtimes)
            ? top.showtimes.map((st) => (typeof st === "string" ? st : st.time))
            : INITIAL_FEATURED.showtimes,
        });
      }
    }
    loadFeatured();
  }, []);


  useLayoutEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReducedMotion) return undefined;

    const context = gsap.context(() => {
      const reveal = "[data-feature-reveal]";
      const posterImage = "[data-feature-poster]";
      const showtime = "[data-feature-showtime]";

      gsap.set(reveal, { autoAlpha: 0, y: 44 });
      gsap.set(posterImage, { scale: 1.1 });
      gsap.set(showtime, { autoAlpha: 0, y: 12 });

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 78%",
          once: true,
        },
        defaults: { ease: "power3.out" },
      });

      timeline
        .to(reveal, { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.12 })
        .to(posterImage, { scale: 1, duration: 1.25, ease: "power2.out" }, 0)
        .to(showtime, { autoAlpha: 1, y: 0, duration: 0.45, stagger: 0.08 }, 0.65);

      gsap.to(posterImage, {
        yPercent: 6,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    }, sectionRef);

    return () => context.revert();
  }, []);

  function openBooking() {
    window.open(SITE.bookingUrl, "_blank", "noopener,noreferrer");
  }

  return (
    <>
      <section
        ref={sectionRef}
        id="featured-movie"
        className="relative z-30 bg-[#090909] py-24 md:-mt-16 md:py-28 lg:mt-0"
      >
        <Container>
          <div data-feature-reveal>
            <SectionTitle eyebrow="Featured Screening" title="Playing Today at Eleye" />
          </div>

          <article
            data-feature-reveal
            className="overflow-hidden rounded-[2rem] border border-white/10 bg-[#171717] shadow-2xl shadow-black/60 md:grid md:grid-cols-[minmax(20rem,0.82fr)_1fr]"
          >
            <div className="relative aspect-[2/3] overflow-hidden md:aspect-auto md:min-h-[38rem]">
              <img
                data-feature-poster
                src={movieData.poster}
                alt={`${movieData.title} film poster`}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover will-change-transform"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = INITIAL_FEATURED.poster;
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:to-[#171717]/60" />
            </div>

            <div className="flex flex-col justify-center px-6 py-10 sm:px-10 md:px-14 md:py-14">
              <p data-feature-reveal className="mb-3 text-[11px] font-semibold uppercase tracking-[4px] text-[#F4DB25] sm:text-xs sm:tracking-[6px]">
                BookMyShow Live Screening
              </p>

              <h2 data-feature-reveal className="font-['Bebas_Neue'] text-4xl leading-none text-white sm:text-5xl md:text-7xl">
                {movieData.title}
              </h2>

              <div data-feature-reveal className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2.5 text-xs text-zinc-300 sm:mt-6 sm:text-sm">
                <span className="inline-flex items-center gap-2 font-medium">
                  <FaClock className="text-[#F4DB25]" /> {movieData.duration}
                </span>
                <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-xs">{movieData.language}</span>
                <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-xs">{movieData.certificate}</span>
                <span className="inline-flex items-center gap-2 font-semibold text-[#F4DB25]">
                  <FaStar /> {movieData.rating}
                </span>
              </div>

              <p data-feature-reveal className="mt-5 max-w-xl text-sm leading-6 text-zinc-300 sm:mt-7 sm:text-base sm:leading-7 md:text-lg md:leading-8">
                {movieData.synopsis}
              </p>

              <div data-feature-reveal className="mt-7 sm:mt-9">
                <p className="mb-3 text-[11px] font-medium uppercase tracking-[3px] text-zinc-500 sm:mb-4 sm:tracking-[4px]">
                  BookMyShow Available Showtimes
                </p>
                <div className="flex flex-wrap gap-2.5 sm:gap-3.5" aria-label="Today's showtimes">
                  {movieData.showtimes.map((time) => (
                    <button
                      data-feature-showtime
                      key={time}
                      onClick={openBooking}
                      className="inline-flex items-center justify-center whitespace-nowrap rounded-full border border-[#F4DB25]/45 bg-[#F4DB25]/10 px-4.5 py-2 text-xs font-semibold tracking-wide text-[#F4DB25] transition duration-300 hover:border-[#F4DB25] hover:bg-[#F4DB25] hover:text-black focus:outline-none sm:px-6 sm:py-3 sm:text-sm"
                    >
                      {time}
                    </button>
                  ))}
                </div>
              </div>

              <div data-feature-reveal className="mt-8 flex flex-col gap-3.5 sm:mt-10 sm:flex-row sm:items-center sm:gap-4">
                <Button type="button" onClick={openBooking} className="w-full sm:w-auto">
                  <FaTicketAlt aria-hidden="true" />
                  Book on BookMyShow
                </Button>

                <button
                  type="button"
                  onClick={() => setTrailerOpen(true)}
                  className="inline-flex w-full items-center justify-center whitespace-nowrap gap-3 rounded-full border border-white/20 bg-white/5 px-7 py-3.5 text-sm font-semibold tracking-wide text-zinc-200 transition duration-300 hover:border-white hover:bg-white/15 focus:outline-none sm:w-auto sm:px-8 sm:py-4 sm:text-base"
                >
                  <FaPlay className="text-[#F4DB25] text-xs" />
                  Watch Trailer
                </button>
              </div>
            </div>
          </article>
        </Container>
      </section>

      <TrailerModal
        isOpen={trailerOpen}
        onClose={() => setTrailerOpen(false)}
        title={movieData.title}
        videoId="JfVOs4VSpmA"
      />
    </>
  );
}
