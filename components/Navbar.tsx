import React, { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { NavItem } from '../types';

const navItems: NavItem[] = [
  { label: 'Início', href: '#home' },
  { label: 'Sobre', href: '#about' },
  { label: 'Linhas', href: '#services' },
  { label: 'Diferenciais', href: '#features' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contato', href: '#contact' },
];

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);

    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);

    if (element) {
      const headerOffset = 100; // Ajuste para compensar a altura do Navbar fixo
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <header 
      className={`fixed w-full top-0 z-50 transition-all duration-300 border-b border-transparent ${
        scrolled ? 'bg-brand-gray shadow-xl border-white/10 py-3' : 'bg-brand-gray/90 lg:bg-transparent py-4 lg:py-5'
      }`}
    >
      <div className="container mx-auto px-4 md:px-8 flex justify-between items-center relative">
        {/* Logo */}
        <div className="flex-shrink-0 z-20">
          <a 
            href="#home" 
            onClick={(e) => handleNavClick(e, '#home')}
            className="block cursor-pointer"
          >
            <img 
              src="https://i.postimg.cc/JnWGL8wn/Gemini-Generated-Image-kh9jh9kh9jh9kh9j-removebg-preview.png" 
              alt="Comercial Navel" 
              className="h-10 md:h-14 w-auto object-contain"
            />
          </a>
        </div>

        {/* Desktop Menu - Centered */}
        <nav className="hidden lg:flex absolute left-0 right-0 justify-center items-center space-x-8 xl:space-x-10">
          {navItems.map((item) => (
            <a 
              key={item.label} 
              href={item.href}
              onClick={(e) => handleNavClick(e, item.href)}
              className="group relative text-white font-medium text-sm uppercase tracking-wider py-2 cursor-pointer"
            >
              <span className="relative z-10 transition-colors duration-300 group-hover:text-brand-blue">
                {item.label}
              </span>
              {/* Animated Underline */}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-brand-blue transition-all duration-300 ease-out group-hover:w-full"></span>
            </a>
          ))}
        </nav>

        {/* WhatsApp Button - Right Aligned */}
        <div className="hidden lg:block z-20">
          <a 
            href="https://wa.me/5566996851126" 
            target="_blank" 
            rel="noreferrer"
            className="flex items-center gap-2 bg-brand-blue text-white px-6 py-2.5 rounded-full font-bold text-sm uppercase tracking-wide transition-all duration-300 hover:bg-[#25D366] hover:shadow-[0_0_20px_rgba(37,211,102,0.4)] hover:-translate-y-1 transform"
          >
            <Phone size={18} fill="currentColor" />
            <span>WhatsApp</span>
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="lg:hidden text-white z-20"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="lg:hidden bg-brand-gray border-t border-white/10 absolute w-full left-0 top-full shadow-2xl animate-fade-in-down h-screen">
          <div className="flex flex-col p-6 space-y-6 items-center pt-10">
            {navItems.map((item) => (
              <a 
                key={item.label} 
                href={item.href}
                className="text-white hover:text-brand-blue font-bold text-xl transition-all cursor-pointer"
                onClick={(e) => handleNavClick(e, item.href)}
              >
                {item.label}
              </a>
            ))}
            <a 
              href="https://wa.me/5566996851126" 
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-2 bg-[#25D366] text-white px-6 py-4 rounded-full font-bold mt-8 shadow-lg uppercase tracking-wider w-full max-w-xs"
              onClick={() => setIsOpen(false)}
            >
              <Phone size={20} fill="currentColor" />
              Falar no WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;