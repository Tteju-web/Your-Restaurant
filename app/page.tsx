import Hero from "../components/Hero";
import About from "../components/About";
import WhyUs from "../components/WhyUs";
import MenuSection from "../components/MenuSection";
import Specials from "../components/Specials";
import Gallery from "../components/Gallery";
import Testimonials from "../components/Testimonials";
import ContactSection from "../components/ContactSection";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <WhyUs />
      <MenuSection />
      <Specials />
      <Gallery />
      <Testimonials />
      <ContactSection />
      <Footer />
    </>
  );
}
