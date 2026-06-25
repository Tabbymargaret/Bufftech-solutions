import Header from "./components/Header";
import Hero from "./components/Hero";
import Services from "./components/Services";
import ValueProposition from "./components/ValueProposition";
import About from "./components/About";
import Testimonials from "./components/Testimonials";
import Footer from "./components/Footer";
import { useRevealOnScroll } from "./hooks/useRevealOnScroll";

export default function App() {
  useRevealOnScroll();

  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <ValueProposition />
        <About />
        <Testimonials />
      </main>
      <Footer />
    </>
  );
}
