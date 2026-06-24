import Header from "./components/Header";
import Hero from "./components/Hero";
import Services from "./components/Services";
import ValueProposition from "./components/ValueProposition";
import About from "./components/About";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <ValueProposition />
        <About />
      </main>
      <Footer />
    </>
  );
}
