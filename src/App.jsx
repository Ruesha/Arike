import Header from "./components/Header";
import Hero from "./components/Hero";
import PatternBand from "./components/PatternBand";
import ProductSection from "./components/ProductSection";
import About from "./components/About";
import HowItWorks from "./components/HowItWorks";
import Testimonial from "./components/Testimonial";
import DeliveryFaqs from "./components/DeliveryFaqs";
import Footer from "./components/Footer";
import BackToTop from "./components/BackToTop";
import useSmoothScroll from "./hooks/useSmoothScroll";
import { BEST_SELLERS, FABRICS, CLOTHES } from "./config";

export default function App() {
  useSmoothScroll();
  return (
    <div className="ar" id="home">
      <Header />
      <Hero />
      <PatternBand />
      <ProductSection
        id="shop" tinted title="Best sellers" items={BEST_SELLERS}
        intro="The pieces women ask us about most. Each one is labelled so you always know whether you’re buying fabric or a made-to-order piece."
      />
      <ProductSection
        id="fabrics" title="Adire fabrics" items={FABRICS} columns={4}
        intro="Buy the fabric itself, for your own tailor or as a gift. Dispatched as available, with true colours and close-ups of the dye."
      />
      <ProductSection
        id="clothing" tinted title="Made-to-order clothing" items={CLOTHES}
        intro="Boubous, two-piece sets, dresses and statement pieces. You pay first, then your piece is cut and made for your measurements."
      />
      <About />
      <HowItWorks />
      <Testimonial />
      <DeliveryFaqs />
      <Footer />
      <BackToTop />
    </div>
  );
}
