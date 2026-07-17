import About from "./components/About";
import BackgroundEffects from "./components/BackgroundEffects";
import Contact from "./components/Contact";
import Experience from "./components/Experience";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Projects from "./components/Projects";
import ScrollToTop from "./components/ScrollToTop";
import Skills from "./components/Skills";

function App() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-ink-950 text-slate-100">
      <BackgroundEffects />

      <Navbar />

      <main className="relative z-10">
        <Hero />

        <About />

        <Skills />

        <Projects />

        <Experience />

        <Contact />
      </main>

      <Footer />

      <ScrollToTop />
    </div>
  );
}

export default App;