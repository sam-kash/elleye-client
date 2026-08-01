import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import MovieCard from "../../components/MovieCard/MovieCard";
import Container from "../../components/ui/Container";
import SectionTitle from "../../components/ui/SectionTitle";
import { SITE } from "../../constants/site";
import { fetchLiveMovies } from "../../services/api";

gsap.registerPlugin(ScrollTrigger);

const INITIAL_MOVIES = [
  {
    title: "Spider-Man: Brand New Day",
    language: "English (3D)",
    duration: "2h 15m",
    certificate: "U/A 13+",
    showtimes: ["12:10 PM", "01:15 PM", "06:00 PM", "08:55 PM"],
    poster: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=600&q=80",
  },
  {
    title: "Spider-Man: Brand New Day",
    language: "Hindi (3D)",
    duration: "2h 15m",
    certificate: "U/A 13+",
    showtimes: ["09:15 AM", "03:05 PM", "07:45 PM"],
    poster: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=600&q=80",
  },
  {
    title: "Koka Deuta Nati Aru Hati 2",
    language: "Assamese (2D)",
    duration: "2h 05m",
    certificate: "U/A 13+",
    showtimes: ["04:30 PM"],
    poster: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=600&q=80",
  },
];

export default function Movies() {
  const sectionRef = useRef(null);
  const [moviesList, setMoviesList] = useState(INITIAL_MOVIES);

  useEffect(() => {
    async function loadMovies() {
      const liveData = await fetchLiveMovies();
      if (liveData && liveData.length > 0) {
        setMoviesList(liveData);
      }
    }
    loadMovies();
  }, []);

  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }

    const context = gsap.context(() => {
      gsap.set("[data-movies-reveal]", { autoAlpha: 0, y: 40 });
      gsap.to("[data-movies-reveal]", {
        autoAlpha: 1,
        y: 0,
        duration: 0.75,
        stagger: 0.14,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 76%",
          once: true,
        },
      });
    }, sectionRef);

    return () => context.revert();
  }, [moviesList]);

  function openBooking() {
    window.open(SITE.bookingUrl, "_blank", "noopener,noreferrer");
  }

  return (
    <section ref={sectionRef} id="movies" className="bg-[#090909] py-20 md:py-28">
      <Container>
        <div data-movies-reveal>
          <SectionTitle eyebrow="Now Showing at Eleye" title="Current Screenings" />
        </div>

        <div className="-mx-7 flex snap-x snap-mandatory gap-5 overflow-x-auto px-7 pb-6 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0 md:pb-0">
          {moviesList.map((movie, idx) => (
            <div
              data-movies-reveal
              key={`${movie.title}-${movie.language}-${idx}`}
              className="w-[82vw] max-w-[340px] shrink-0 snap-center md:w-auto md:max-w-none md:shrink"
            >
              <MovieCard movie={movie} onBook={openBooking} />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

