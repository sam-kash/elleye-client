import Button from "../../components/ui/Button";
import Container from "../../components/ui/Container";
import { FaArrowDown } from "react-icons/fa";

export default function Content({ onExploreMovies }) {
  return (
    <div
      data-hero-content
      className="relative z-20 flex h-full items-end pb-24 md:items-center md:pb-0 lg:pt-28"
    >
      <Container>
        <div className="max-w-4xl">
          <p
            data-hero-eyebrow
            className="mb-6 text-xs font-semibold uppercase tracking-[8px] text-[#F4DB25] sm:text-sm"
          >
            EXPERIENCE CINEMA
          </p>

          <h1 className="font-['Bebas_Neue'] text-5xl leading-[0.95] tracking-[3px] text-white sm:text-7xl md:text-8xl lg:text-9xl">
            <span data-hero-headline-line className="block">
              EVERY GREAT STORY
            </span>
            <span data-hero-headline-line className="block text-[#F4DB25]">
              DESERVES THE BIG SCREEN.
            </span>
          </h1>

          <p
            data-hero-description
            className="mt-8 max-w-xl text-base leading-7 text-zinc-300 sm:text-lg md:text-xl md:leading-8"
          >
            Step into Eleye Multiplex, Jorhat where stories come alive on the big screen with premier audio, comfortable seating, and rich acoustics.
          </p>

          <div data-hero-button className="mt-10">
            <Button type="button" onClick={onExploreMovies}>
              Explore Movies
              <FaArrowDown aria-hidden="true" className="text-xs transition-transform group-hover:translate-y-0.5" />
            </Button>
          </div>
        </div>
      </Container>
    </div>
  );
}
