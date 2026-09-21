import HomeHero from "@/components/sections/HomeHero";
import FeaturedRooms from "@/components/sections/FeaturedRooms";
import VillaPromise from "@/components/sections/VillaPromise";
import HighlightsStrip from "@/components/sections/HighlightsStrip";
import Testimonials from "@/components/sections/Testimonials";
import Facilities from "@/components/sections/Facilities";
import ContactBand from "@/components/sections/ContactBand";

const Home = () => (
  <>
    <HomeHero />
    <FeaturedRooms />
    <VillaPromise />
    <HighlightsStrip />
    <Testimonials />
    <Facilities />
    <ContactBand />
  </>
);

export default Home;
