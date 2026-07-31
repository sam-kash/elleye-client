import { useLayoutEffect, useRef } from "react";
import { FaCloudSun, FaMoon, FaSun } from "react-icons/fa";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Container from "../../components/ui/Container";
import SectionTitle from "../../components/ui/SectionTitle";
import { SITE } from "../../constants/site";

gsap.registerPlugin(ScrollTrigger);

const schedule = [
  {
    label: "Morning",
    range: "Before 12 PM",
    icon: FaSun,
    shows: [
      { movie: "Spider-Man: Brand New Day (Hindi 3D)", time: "09:15 AM", audio: "Dolby Atmos" },
    ],
  },
  {
    label: "Afternoon",
    range: "12 PM — 4 PM",
    icon: FaCloudSun,
    shows: [
      { movie: "Spider-Man: Brand New Day (English 3D)", time: "12:10 PM", audio: "Dolby Atmos" },
      { movie: "Spider-Man: Brand New Day (English 3D)", time: "01:15 PM", audio: "Dolby 7.1" },
      { movie: "Spider-Man: Brand New Day (Hindi 3D)", time: "03:05 PM", audio: "Dolby Atmos" },
    ],
  },
  {
    label: "Evening",
    range: "4 PM — 7 PM",
    icon: FaCloudSun,
    shows: [
      { movie: "Koka Deuta Nati Aru Hati 2 (Assamese 2D)", time: "04:30 PM", audio: "Dolby 7.1" },
      { movie: "Spider-Man: Brand New Day (English 3D)", time: "06:00 PM", audio: "Dolby Atmos" },
    ],
  },
  {
    label: "Night",
    range: "After 7 PM",
    icon: FaMoon,
    shows: [
      { movie: "Spider-Man: Brand New Day (Hindi 3D)", time: "07:45 PM", audio: "Dolby 7.1" },
      { movie: "Spider-Man: Brand New Day (English 3D)", time: "08:55 PM", audio: "Dolby Atmos" },
    ],
  },
];

export default function Schedule() {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }

    const context = gsap.context(() => {
      gsap.set("[data-schedule-reveal]", { autoAlpha: 0, y: 32 });
      gsap.to("[data-schedule-reveal]", {
        autoAlpha: 1,
        y: 0,
        duration: 0.7,
        stagger: 0.1,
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

  function openBooking() {
    window.open(SITE.bookingUrl, "_blank", "noopener,noreferrer");
  }

  return (
    <section ref={sectionRef} id="showtimes" className="bg-[#171717] py-20 md:py-28">
      <Container>
        <div data-schedule-reveal>
          <SectionTitle eyebrow="BookMyShow Today's Schedule" title="Showtimes & Tickets" />
        </div>

        <div className="relative space-y-5 before:absolute before:bottom-7 before:left-6 before:top-7 before:w-px before:bg-white/10 md:grid md:grid-cols-2 md:gap-5 md:space-y-0 md:before:hidden">
          {schedule.map(({ label, range, icon: Icon, shows }) => (
            <article
              data-schedule-reveal
              key={label}
              className="relative rounded-3xl border border-white/10 bg-[#090909] p-6 pl-16 transition-colors duration-300 hover:border-white/20 md:pl-6"
            >
              <div className="absolute left-3 top-6 grid h-7 w-7 place-items-center rounded-full border border-[#F4DB25]/35 bg-[#171717] text-sm text-[#F4DB25] md:relative md:left-auto md:top-auto md:mb-7">
                <Icon aria-hidden="true" />
              </div>

              <div className="md:flex md:items-start md:justify-between">
                <div>
                  <h3 className="font-['Bebas_Neue'] text-3xl leading-none text-white">{label}</h3>
                  <p className="mt-1 text-xs uppercase tracking-[3px] text-zinc-500">{range}</p>
                </div>
              </div>

              <div className="mt-6 space-y-3">
                {shows.map((show, idx) => (
                  <div key={`${show.movie}-${show.time}-${idx}`} className="flex items-center justify-between gap-3 border-t border-white/10 pt-3 first:border-t-0 first:pt-0">
                    <div>
                      <span className="block text-sm text-zinc-200">{show.movie}</span>
                      <span className="text-[10px] uppercase tracking-wider text-zinc-500">{show.audio}</span>
                    </div>
                    <button
                      type="button"
                      onClick={openBooking}
                      className="rounded-full border border-[#F4DB25]/45 px-3.5 py-1.5 text-xs font-semibold text-[#F4DB25] transition hover:bg-[#F4DB25] hover:text-black focus:outline-none"
                    >
                      {show.time}
                    </button>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
