import React from 'react';
import { Instagram, Facebook } from 'lucide-react';

interface FooterProps {
  onOpenPrivacy: () => void;
  onOpenTerms: () => void;
}

const Footer: React.FC<FooterProps> = ({ onOpenPrivacy, onOpenTerms }) => {
  
  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);

    if (element) {
      // O headerOffset deve ser igual ao usado no Navbar (100px) para consistência visual
      const headerOffset = 100;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const footerLinks = [
    { label: 'Início', href: '#home' },
    { label: 'Sobre', href: '#about' },
    { label: 'Linhas', href: '#services' },
    { label: 'Diferenciais', href: '#features' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Contato', href: '#contact' },
  ];

  return (
    <footer className="bg-brand-gray text-white py-12 border-t border-white/10 relative">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center mb-10">
          <div className="mb-6 md:mb-0 text-center md:text-left">
            <a 
              href="#home" 
              onClick={(e) => handleScroll(e, '#home')}
              className="block cursor-pointer hover:opacity-90 transition-opacity mb-4"
            >
               <img 
                src="https://i.postimg.cc/JnWGL8wn/Gemini-Generated-Image-kh9jh9kh9jh9kh9j-removebg-preview.png" 
                alt="Comercial Navel" 
                className="h-12 md:h-16 w-auto object-contain mx-auto md:mx-0"
              />
            </a>
            <p className="text-gray-400 text-sm mt-3 max-w-xs leading-relaxed mx-auto md:mx-0">
              Soluções completas para o campo e a estrada. Qualidade e confiança que movem o seu negócio.
            </p>
          </div>

          <div className="flex flex-col items-center md:items-end gap-6">
            <nav className="flex flex-wrap justify-center gap-6 md:gap-8">
              {footerLinks.map((item) => (
                <a 
                  key={item.label} 
                  href={item.href}
                  onClick={(e) => handleScroll(e, item.href)}
                  className="text-gray-300 hover:text-brand-blue transition-colors text-sm uppercase font-bold tracking-wider cursor-pointer"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-4">
              <a 
                href="https://www.instagram.com/comercial_navel/" 
                target="_blank" 
                rel="noreferrer" 
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-blue hover:text-white transition-all transform hover:scale-110"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
              <a 
                href="https://web.facebook.com/p/Comercial-Navel-100063568871835/?_rdc=1&_rdr#" 
                target="_blank" 
                rel="noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-blue hover:text-white transition-all transform hover:scale-110"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <div className="text-center md:text-left space-y-1">
            <p>&copy; {new Date().getFullYear()} Comercial Navel. CNPJ: 07.316.197/0001-11.</p>
            <p>Todos os direitos reservados.</p>
          </div>
          <div className="flex space-x-6 mt-4 md:mt-0">
             <button onClick={onOpenPrivacy} className="hover:text-brand-blue transition-colors">Política de Privacidade</button>
             <button onClick={onOpenTerms} className="hover:text-brand-blue transition-colors">Termos de Uso</button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;