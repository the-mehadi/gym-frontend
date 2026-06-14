import Navbar from "../../components/Navbar";
import Hero from "../../components/Hero";
import TrustBar from "../../components/TrustBar";
import Problems from "../../components/Problems";
import About from "../../components/About";
import Program from "../../components/Program";
import Nutrition from "../../components/Nutrition";
import Testimonials from "../../components/Testimonials";
import EmailLeadCapture from "../../components/EmailLeadCapture";
import Pricing from "../../components/Pricing";
import Contact from "../../components/Contact";
import MobileFloatingCTA from "../../components/MobileFloatingCTA";
import Footer from "../../components/Footer";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <TrustBar />
        <Problems />
        <About />
        <Program />
        <Nutrition />
        <Testimonials />
        <EmailLeadCapture />
        <Pricing />
        <Contact />
      </main>
      <Footer />
      {/* <MobileFloatingCTA /> */}
    </div>
  );
}
