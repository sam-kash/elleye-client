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

        <div className="space-y-6 md:grid md:grid-cols-2 md:gap-6 md:space-y-0">
          {schedule.map(({ label, range, icon: Icon, shows }) => (
            <article
              data-schedule-reveal
              key={label}
              className="rounded-3xl border border-white/10 bg-[#141414] p-6 sm:p-8 transition-all duration-300 hover:border-white/20 hover:bg-[#181818]"
            >
              <div className="flex items-center gap-3.5 border-b border-white/10 pb-4 mb-5">
                <div className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl border border-[#F4DB25]/30 bg-[#F4DB25]/10 text-base text-[#F4DB25]">
                  <Icon aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-xl font-bold tracking-wide text-white">{label}</h3>
                  <p className="mt-0.5 text-xs font-medium text-zinc-400">{range}</p>
                </div>
              </div>

              <div className="space-y-4">
                {shows.map((show, idx) => (
                  <div
                    key={`${show.movie}-${show.time}-${idx}`}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-3.5 rounded-2xl border border-white/5 bg-white/[0.03] p-4 transition duration-300 hover:border-white/10 hover:bg-white/[0.06]"
                  >
                    <div className="space-y-1.5">
                      <h4 className="text-sm font-semibold leading-snug text-zinc-100 sm:text-base">
                        {show.movie}
                      </h4>
                      <div className="flex items-center gap-2">
                        <span className="inline-block rounded-md bg-white/10 px-2.5 py-0.5 text-[11px] font-medium text-zinc-300">
                          {show.audio}
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={openBooking}
                      className="inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-full bg-[#F4DB25] px-6 py-3 text-xs font-bold tracking-wide text-black transition-all duration-300 hover:bg-[#ffe94a] hover:scale-105 active:scale-95 shadow-md shadow-[#F4DB25]/20 focus:outline-none sm:text-sm"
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
