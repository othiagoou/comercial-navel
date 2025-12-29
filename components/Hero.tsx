import React from 'react';
import { ArrowRight } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Fixed Background Image */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-fixed bg-no-repeat"
        style={{
          // Imagem de alta qualidade remetendo a campos verdes e agricultura (similar à solicitada)
          backgroundImage: "url('https://images.unsplash.com/photo-1500937386664-56d1dfef3854?q=80&w=2070&auto=format&fit=crop')"
        }}
      >
        {/* Overlays for legibility - Adjusted to show more of the image colors */}
        <div className="absolute inset-0 bg-brand-blue/60 mix-blend-multiply"></div>
        <div className="absolute inset-0 bg-black/20"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10 text-center lg:text-left pt-20">
        <div className="max-w-4xl">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-extrabold text-white leading-tight mb-6 animate-fade-in-up drop-shadow-lg">
            Peças e Soluções para <br className="hidden md:block"/>
            Quem Move o <span className="text-brand-light underline decoration-4 decoration-brand-blue underline-offset-4">Campo</span> e a <span className="text-brand-light underline decoration-4 decoration-brand-blue underline-offset-4">Estrada</span>
          </h1>
          
          <p className="text-lg md:text-xl text-brand-light mb-10 max-w-2xl font-medium drop-shadow-md">
            Especialistas em linha agrícola, pesada e ferramentas profissionais. 
            Qualidade original, durabilidade extrema e o suporte que você precisa para não parar nunca.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <a 
              href="https://wa.me/5566996851126?text=Ol%C3%A1%2C+vim+pelo+site+e+gostaria+de+solicitar+um+or%C3%A7amento." 
              target="_blank"
              rel="noreferrer"
              className="bg-white text-brand-blue hover:bg-brand-blue hover:text-white border-2 border-white px-10 py-4 rounded-full font-bold text-lg transition-all shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_30px_rgba(55,94,169,0.5)] transform hover:-translate-y-1 flex items-center justify-center gap-3"
            >
              Solicitar Orçamento
              <ArrowRight size={20} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;