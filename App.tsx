import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Clients from './components/Clients';
import About from './components/About';
import Services from './components/Services';
import Features from './components/Features';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import TermsModal from './components/TermsModal';

const App: React.FC = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState<'privacy' | 'terms'>('privacy');

  const openPrivacy = () => {
    setModalType('privacy');
    setModalOpen(true);
  };

  const openTerms = () => {
    setModalType('terms');
    setModalOpen(true);
  };

  return (
    <div className="font-sans text-brand-gray bg-brand-light">
      <Navbar />
      <main>
        <Hero />
        <Clients />
        <About />
        <Services />
        <Features />
        <FAQ />
        <Contact onOpenPrivacy={openPrivacy} />
      </main>
      <Footer onOpenPrivacy={openPrivacy} onOpenTerms={openTerms} />
      
      <TermsModal 
        isOpen={modalOpen} 
        onClose={() => setModalOpen(false)} 
        type={modalType} 
      />
    </div>
  );
};

export default App;