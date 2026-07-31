import { useLayoutEffect, useRef, useState } from "react";
import { FaCalendarAlt, FaPlay } from "react-icons/fa";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Container from "../../components/ui/Container";
import SectionTitle from "../../components/ui/SectionTitle";
import TrailerModal from "../../components/ui/TrailerModal";
import apexPoster from "../../assets/images/apex-poster.png";
import echoPoster from "../../assets/images/echo-room-poster.jpg";

gsap.registerPlugin(ScrollTrigger);

const upcomingMovies = [
  {
    title: "APEX: Beyond Horizon",
    language: "English / Hindi 3D",
    releaseDate: "August 15, 2026",
    genre: "Sci-Fi / Action",
    poster: apexPoster,
    videoId: "zSWdZVtXT7E",
  },
  {
    title: "Echo Room: Legacy",
    language: "Assamese 2D",
    releaseDate: "August 28, 2026",
    genre: "Thriller / Mystery",
    poster: echoPoster,
    videoId: "YoHD9XEInc0",
  },
];

export default function ComingSoon() {
  const sectionRef = useRef(null);
  const [selectedTrailer, setSelectedTrailer] = useState(null);

  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    const context = gsap.context(() => {
      gsap.set("[data-coming-reveal]", { autoAlpha: 0, y: 35 });
      gsap.to("[data-coming-reveal]", {
        autoAlpha: 1,
        y: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 78%",
          once: true,
        },
      });
    }, sectionRef);

    return () => context.revert();
  }, []);

  return (
    <>
      <section ref={sectionRef} id="coming-soon" className="bg-[#090909] py-20 md:py-28">
        <Container>
          <div data-coming-reveal>
            <SectionTitle eyebrow="Upcoming Releases" title="Coming Soon to Eleye" />
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-2">
            {upcomingMovies.map((movie) => (
              <article
                data-coming-reveal
                key={movie.title}
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-[#171717] transition-all duration-500 hover:border-[#F4DB25]/40 hover:shadow-2xl md:flex"
              >
                <div className="relative aspect-[2/3] w-full overflow-hidden md:w-5/12">
                  <img
                    src={movie.poster}
                    alt={movie.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#171717] via-transparent to-transparent md:hidden" />
                </div>

                <div className="flex flex-col justify-between p-6 md:w-7/12 md:p-8">
                  <div>
                    <span className="inline-flex items-center gap-2 rounded-full border border-[#F4DB25]/30 bg-[#F4DB25]/10 px-3 py-1 text-[11px] font-semibold tracking-wider text-[#F4DB25]">
                      <FaCalendarAlt /> Releasing {movie.releaseDate}
                    </span>

                    <h3 className="font-['Bebas_Neue'] text-3xl tracking-wide text-white mt-4 md:text-4xl">
                      {movie.title}
                    </h3>

                    <p className="mt-2 text-xs uppercase tracking-[2px] text-zinc-400">
                      {movie.genre} • {movie.language}
                    </p>

                    <p className="mt-4 text-sm leading-6 text-zinc-400">
                      Experience the spectacle on the big screen with Eleye&apos;s signature surround acoustics.
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-white/10">
                    <button
                      type="button"
                      onClick={() => setSelectedTrailer(movie)}
                      className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/5 px-5 py-2.5 text-xs font-semibold uppercase tracking-[2px] text-white transition hover:border-[#F4DB25] hover:bg-[#F4DB25] hover:text-black"
                    >
                      <FaPlay className="text-[10px]" />
                      Watch Teaser Trailer
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {selectedTrailer && (
        <TrailerModal
          isOpen={!!selectedTrailer}
          onClose={() => setSelectedTrailer(null)}
          title={selectedTrailer.title}
          videoId={selectedTrailer.videoId}
        />
      )}
    </>
  );
}
