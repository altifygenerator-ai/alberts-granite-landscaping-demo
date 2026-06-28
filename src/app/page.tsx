import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Process from "@/components/Process";
import Reviews from "@/components/Reviews";
import ServiceAreas from "@/components/ServiceAreas";
import Services from "@/components/Services";
import TrustStrip from "@/components/TrustStrip";
import Work from "@/components/Work";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <TrustStrip />
        <Services />
        <Work />
        <Reviews />
        <Process />
        <ServiceAreas />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
