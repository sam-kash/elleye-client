import { useLayoutEffect, useRef } from "react";
import { FaVolumeHigh, FaChair, FaUtensils as FaFood, FaSquareParking, FaSnowflake as FaAC, FaFilm } from "react-icons/fa6";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Container from "../../components/ui/Container";
import SectionTitle from "../../components/ui/SectionTitle";

gsap.registerPlugin(ScrollTrigger);

const experiences = [
  {
    icon: FaVolumeHigh,
    title: "Cinema Sound & Surround",
    subtitle: "Digital Multi-Channel Sound",
    description: "Enjoy clear dialogue and dynamic soundscapes tuned for an engaging movie experience.",
  },
  {
    icon: FaChair,
    title: "Comfortable Seating",
    subtitle: "Ergonomic Multiplex Seating",
    description: "Designed for comfortable viewing with spacious rows and clear screen sightlines.",
  },
  {
    icon: FaFilm,
    title: "Big Screen Projection",
    subtitle: "Digital Clarity",
    description: "Crisp picture quality and rich color contrast on large format auditorium screens.",
  },
  {
    icon: FaFood,
    title: "Snacks & Refreshments",
    subtitle: "Concession Counter",
    description: "Fresh popcorn, cold beverages, and movie snacks available before and during screenings.",
  },
  {
    icon: FaAC,
    title: "Climate Control",
    subtitle: "Air-Conditioned Halls",
    description: "Fully air-conditioned auditoriums maintaining a clean, comfortable temperature throughout.",
  },
  {
    icon: FaSquareParking,
    title: "Central Location",
    subtitle: "A.T. Road, Jorhat",
    description: "Convenient access located right in the heart of Jorhat town with nearby parking facilities.",
  },
];

export default function Experience() {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    const context = gsap.context(() => {
      gsap.set("[data-exp-reveal]", { autoAlpha: 0, y: 35 });
      gsap.to("[data-exp-reveal]", {
        autoAlpha: 1,
        y: 0,
        duration: 0.75,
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

  return (
    <section ref={sectionRef} id="experience" className="bg-[#171717] py-20 md:py-28">
      <Container>
        <div data-exp-reveal>
          <SectionTitle eyebrow="THEATRE AMENITIES" title="The Eleye Experience" />
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {experiences.map(({ icon: Icon, title, subtitle, description }) => (
            <div
              data-exp-reveal
              key={title}
              className="group relative flex flex-col justify-between rounded-3xl border border-white/10 bg-[#090909] p-8 transition-all duration-500 hover:-translate-y-1.5 hover:border-[#F4DB25]/40 hover:shadow-2xl hover:shadow-[#F4DB25]/5"
            >
              <div>
                <div className="grid h-12 w-12 place-items-center rounded-2xl border border-[#F4DB25]/30 bg-[#F4DB25]/10 text-xl text-[#F4DB25] transition-transform duration-300 group-hover:scale-110">
                  <Icon aria-hidden="true" />
                </div>

                <h3 className="font-['Bebas_Neue'] text-3xl tracking-wider text-white mt-6 group-hover:text-[#F4DB25] transition-colors">
                  {title}
                </h3>
                <p className="text-xs font-semibold uppercase tracking-[2px] text-[#F4DB25]">
                  {subtitle}
                </p>

                <p className="mt-4 text-sm leading-6 text-zinc-400">
                  {description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
