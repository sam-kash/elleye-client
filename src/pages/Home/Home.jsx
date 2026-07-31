import Hero from "../../sections/Hero";
import FeaturedMovie from "../../sections/FeaturedMovie";
import Movies from "../../sections/Movies";
import Schedule from "../../sections/Schedule";
import Experience from "../../sections/Experience";
import ComingSoon from "../../sections/ComingSoon";
import Gallery from "../../sections/Gallery";
import Contact from "../../sections/Contact";
import Footer from "../../sections/Footer";

export default function Home() {
  return (
    <>
      <Hero />
      <FeaturedMovie />
      <Movies />
      <Schedule />
      <Experience />
      <ComingSoon />
      <Gallery />
      <Contact />
      <Footer />
    </>
  );
}
