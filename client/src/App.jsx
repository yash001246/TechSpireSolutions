import { useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import Cursor from './components/Cursor.jsx';
import useScrollReveal from './hooks/useScrollReveal.js';
import useFX from './hooks/useFX.js';
import BackgroundFX from './components/BackgroundFX.jsx';
import Preloader from './components/Preloader.jsx';
import Home from './pages/Home.jsx';
import Services from './pages/Services.jsx';
import Portfolio from './pages/Portfolio.jsx';
import Contact from './pages/Contact.jsx';
import About from './pages/About.jsx';
import TeamProfile from './pages/TeamProfile.jsx';
import Testimonials from './pages/Testimonials.jsx';
import NotFound from './pages/NotFound.jsx';
import WhatsAppButton from './components/WhatsAppButton.jsx';
import ServiceDetail from './pages/ServiceDetail.jsx';

export default function App() {
  const { pathname } = useLocation();
  useScrollReveal();
  useFX();

  const { hash } = useLocation();

  // New page: start at the top. A link like /#process: scroll to that section on the home page.
  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      return undefined;
    }
    const t = setTimeout(() => {
      const el = document.getElementById(hash.slice(1));
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 150);
    return () => clearTimeout(t);
  }, [pathname, hash]);

  return (
    <>
      <Preloader />
      <BackgroundFX />
      <Cursor />
      <Navbar />
      <main>
        <div key={pathname} className="page">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/work" element={<Navigate to="/portfolio" replace />} />
            <Route path="/services" element={<Services />} />
            <Route path="/portfolio" element={<Portfolio />} />
            {/* The Why choose us and How we work sections live on the Home page; old links still land there */}
            <Route path="/why-choose-us" element={<Navigate to="/#why-choose-us" replace />} />
            <Route path="/process" element={<Navigate to="/#process" replace />} />
            <Route path="/about" element={<About />} />
            <Route path="/testimonials" element={<Testimonials />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/team/:slug" element={<TeamProfile />} />
            <Route path="/services/:slug" element={<ServiceDetail />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}