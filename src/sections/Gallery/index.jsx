import { useLayoutEffect, useRef, useState } from "react";
import { FaExpand, FaTimes } from "react-icons/fa";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Container from "../../components/ui/Container";
import SectionTitle from "../../components/ui/SectionTitle";

import lobbyImg from "../../assets/images/lobby.png";
import hallImg from "../../assets/images/hall.png";
import foodcourtImg from "../../assets/images/foodcourt.png";
import heroBgImg from "../../assets/images/hero-bg.jpg";

gsap.registerPlugin(ScrollTrigger);

const galleryImages = [
  {
    src: lobbyImg,
    title: "Grand Multiplex Lobby",
    category: "Lobby & Foyer",
    aspect: "aspect-[4/3]",
  },
  {
    src: hallImg,
    title: "Dolby Atmos Auditorium",
    category: "Screen & Seating",
    aspect: "aspect-[16/10]",
  },
  {
    src: foodcourtImg,
    title: "Gourmet Snack Lounge",
    category: "Food Court",
    aspect: "aspect-[4/3]",
  },
  {
    src: heroBgImg,
    title: "Premium VIP Cinema Seats",
    category: "Ergonomic Recliners",
    aspect: "aspect-[16/10]",
  },
];

export default function Gallery() {
  const sectionRef = useRef(null);
  const [activeImage, setActiveImage] = useState(null);

  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    const context = gsap.context(() => {
      gsap.set("[data-gallery-reveal]", { autoAlpha: 0, y: 35 });
      gsap.to("[data-gallery-reveal]", {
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
      <section ref={sectionRef} id="gallery" className="bg-[#090909] py-20 md:py-28">
        <Container>
          <div data-gallery-reveal>
            <SectionTitle eyebrow="THEATRE TOUR" title="Inside Eleye Multiplex" />
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {galleryImages.map((img) => (
              <div
                data-gallery-reveal
                key={img.title}
                onClick={() => setActiveImage(img)}
                className={`group relative cursor-pointer overflow-hidden rounded-3xl border border-white/10 bg-[#171717] ${img.aspect}`}
              >
                <img
                  src={img.src}
                  alt={img.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-90" />

                <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-8">
                  <span className="text-xs uppercase tracking-[3px] text-[#F4DB25]">
                    {img.category}
                  </span>
                  <h3 className="font-['Bebas_Neue'] text-3xl tracking-wider text-white mt-1 group-hover:text-[#F4DB25] transition-colors">
                    {img.title}
                  </h3>
                </div>

                <div className="absolute top-4 right-4 grid h-10 w-10 place-items-center rounded-full border border-white/20 bg-black/50 text-white backdrop-blur-md opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <FaExpand size={14} />
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Lightbox Modal */}
      {activeImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4 backdrop-blur-2xl animate-fade-in"
          onClick={() => setActiveImage(null)}
        >
          <div
            className="relative max-w-5xl overflow-hidden rounded-3xl border border-white/20 bg-[#171717]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveImage(null)}
              className="absolute top-4 right-4 z-10 grid h-10 w-10 place-items-center rounded-full border border-white/20 bg-black/60 text-white backdrop-blur-md transition hover:bg-[#D12B2B]"
            >
              <FaTimes />
            </button>
            <img
              src={activeImage.src}
              alt={activeImage.title}
              className="max-h-[80vh] w-full object-contain"
            />
            <div className="p-6 text-center border-t border-white/10 bg-[#090909]">
              <h4 className="font-['Bebas_Neue'] text-3xl tracking-wide text-[#F4DB25]">
                {activeImage.title}
              </h4>
              <p className="text-xs uppercase tracking-[3px] text-zinc-400 mt-1">
                {activeImage.category} — Eleye Multiplex, Jorhat
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
