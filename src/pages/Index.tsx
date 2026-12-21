import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import HowIWork from "@/components/HowIWork";
import Gallery from "@/components/Gallery";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => (
  <div className="min-h-screen bg-background">
    <Header />
    <main>
      <Hero />
      <Projects />
      <Experience />
      <HowIWork />
      <Gallery />
      <About />
      <Contact />
    </main>
    <Footer />
  </div>
);
export default Index;
