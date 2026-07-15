import { useScrollReveal } from './hooks/useScrollReveal';
import Navbar      from './components/Navbar';
import Hero        from './components/Hero';
import About       from './components/About';
import Skills      from './components/Skills';
import Projects    from './components/Projects';
import Certificates from './components/Certificates';
import Contact     from './components/Contact';
import Footer      from './components/Footer';
import ScrollToTop from './components/ScrollToTop';

export default function App() {
  useScrollReveal();

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Certificates />
        <Contact />
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
}
