import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import ProjectDetail from './components/ProjectDetail';
import Testimonials from './components/Testimonials';
import PlantGallery from './components/PlantGallery';
import Footer from './components/Footer';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  // Hello

  return null;
}

function App() {
  return (
    <div className="bg-[var(--color-stone)] min-h-screen flex flex-col text-stone-800 font-sans selection:bg-[var(--color-sage)] selection:text-white">
      <ScrollToTop />
      <Navbar />
      <main className="flex-grow pt-20">
        <Routes>
          <Route path="/" element={<Hero />} />
          <Route path="/services" element={<Services />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/portfolio/:projectName" element={<ProjectDetail />} />
          <Route path="/testimonials" element={<Testimonials />} />
          <Route path="/gallery" element={<PlantGallery />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
