import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Navbar } from "./components/sobia/Navbar";
import { Hero } from "./components/sobia/Hero";
import { Marquee } from "./components/sobia/Marquee";
import { About } from "./components/sobia/About";
import { Services } from "./components/sobia/Services";
import { Gallery } from "./components/sobia/Gallery";
import { WhyUs } from "./components/sobia/WhyUs";
import { Testimonials } from "./components/sobia/Testimonials";
import { Contact } from "./components/sobia/Contact";
import { Footer } from "./components/sobia/Footer";
import { FloatingCTAs } from "./components/sobia/FloatingCTAs";

const HomePage = () => (
  <main data-testid="home-page" className="bg-[var(--bg-base)] text-[var(--text-primary)] min-h-screen">
    <Navbar />
    <Hero />
    <Marquee />
    <About />
    <Services />
    <Gallery />
    <WhyUs />
    <Testimonials />
    <Contact />
    <Footer />
    <FloatingCTAs />
  </main>
);

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;