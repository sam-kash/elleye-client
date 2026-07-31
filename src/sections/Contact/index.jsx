import { useLayoutEffect, useRef } from "react";
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaDirections } from "react-icons/fa";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Container from "../../components/ui/Container";
import SectionTitle from "../../components/ui/SectionTitle";
import { SITE } from "../../constants/site";

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    const context = gsap.context(() => {
      gsap.set("[data-loc-reveal]", { autoAlpha: 0, y: 35 });
      gsap.to("[data-loc-reveal]", {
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

  function openDirections() {
    window.open(SITE.googleMapsUrl, "_blank", "noopener,noreferrer");
  }

  return (
    <section ref={sectionRef} id="location" className="bg-[#171717] py-20 md:py-28">
      <Container>
        <div data-loc-reveal>
          <SectionTitle eyebrow="FIND US IN JORHAT" title="Location & Contact" />
        </div>

        <div
          data-loc-reveal
          className="mt-8 overflow-hidden rounded-[2rem] border border-white/10 bg-[#090909] p-8 md:p-14 shadow-2xl shadow-black/50"
        >
          <div className="grid gap-10 lg:grid-cols-3">
            {/* Address */}
            <div className="flex items-start gap-5">
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-[#F4DB25]/30 bg-[#F4DB25]/10 text-xl text-[#F4DB25]">
                <FaMapMarkerAlt />
              </div>
              <div>
                <h3 className="font-['Bebas_Neue'] text-2xl tracking-wide text-white">
                  Address
                </h3>
                <p className="mt-2 text-sm leading-6 text-zinc-300">
                  {SITE.address}
                </p>
              </div>
            </div>

            {/* Phone */}
            <div className="flex items-start gap-5">
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-[#F4DB25]/30 bg-[#F4DB25]/10 text-xl text-[#F4DB25]">
                <FaPhoneAlt />
              </div>
              <div>
                <h3 className="font-['Bebas_Neue'] text-2xl tracking-wide text-white">
                  Phone & Hotline
                </h3>
                <a
                  href={`tel:${SITE.phone}`}
                  className="mt-2 block text-sm leading-6 text-zinc-300 transition hover:text-[#F4DB25]"
                >
                  {SITE.phone}
                </a>
              </div>
            </div>

            {/* Email */}
            <div className="flex items-start gap-5">
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-[#F4DB25]/30 bg-[#F4DB25]/10 text-xl text-[#F4DB25]">
                <FaEnvelope />
              </div>
              <div>
                <h3 className="font-['Bebas_Neue'] text-2xl tracking-wide text-white">
                  Email & Inquiries
                </h3>
                <a
                  href={`mailto:${SITE.email}`}
                  className="mt-2 block text-sm leading-6 text-zinc-300 transition hover:text-[#F4DB25]"
                >
                  {SITE.email}
                </a>
              </div>
            </div>
          </div>

          {/* Action Row */}
          <div className="mt-10 flex flex-wrap items-center justify-between gap-6 border-t border-white/10 pt-8">
            <div>
              <p className="font-['Bebas_Neue'] text-xl tracking-wide text-white">
                PLAN YOUR VISIT TODAY
              </p>
              <p className="text-xs text-zinc-400">
                Located centrally on A.T. Road with direct Google Maps navigation.
              </p>
            </div>

            <button
              type="button"
              onClick={openDirections}
              className="inline-flex items-center gap-3 rounded-full bg-[#F4DB25] px-8 py-4 text-xs font-semibold uppercase tracking-[2px] text-black shadow-lg shadow-[#F4DB25]/20 transition-all duration-300 hover:bg-white hover:shadow-xl active:scale-95"
            >
              <FaDirections className="text-base" />
              Get Directions
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
}
