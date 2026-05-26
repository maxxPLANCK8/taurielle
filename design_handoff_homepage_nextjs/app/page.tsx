import Announce from "@/components/Announce";
import Hero from "@/components/Hero";
import Philosophy from "@/components/Philosophy";
import OurWorld from "@/components/OurWorld";
import FeaturedRow from "@/components/FeaturedRow";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <Announce />
      <Hero />
      <Philosophy />
      <OurWorld />
      <FeaturedRow />
      <Footer />
    </>
  );
}
