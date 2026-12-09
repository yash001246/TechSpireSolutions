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
import Process from './pages/Process.jsx';
import Contact from './pages/Contact.jsx';
import About from './pages/About.jsx';
import Testimonials from './pages/Testimonials.jsx';
import NotFound from './pages/NotFound.jsx';
import WhatsAppButton from './components/WhatsAppButton.jsx';
import ServiceDetail from './pages/ServiceDetail.jsx';
import WhyChooseUs from './pages/WhyChooseUs.jsx';

export default function App() {
  const { pathname } = useLocation();
  useScrollReveal();
  useFX();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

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
            <Route path="/process" element={<Process />} />
            <Route path="/about" element={<About />} />
            <Route path="/testimonials" element={<Testimonials />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/services/:slug" element={<ServiceDetail />} />
            <Route path="/why-choose-us" element={<WhyChooseUs />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}