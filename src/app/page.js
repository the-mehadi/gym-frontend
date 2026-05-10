import Navbar from "../../components/Navbar";
import Hero from "../../components/Hero";
import Problems from "../../components/Problems";
import About from "../../components/About";
import Program from "../../components/Program";
import Nutrition from "../../components/Nutrition";
import Testimonials from "../../components/Testimonials";
import Pricing from "../../components/Pricing";
import Contact from "../../components/Contact";
import Footer from "../../components/Footer";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Problems />
        <About />
        <Program />
        <Nutrition />
        <Testimonials />
        <Pricing />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
