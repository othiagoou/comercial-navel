import React from 'react';
import { CheckCircle2 } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 md:py-28 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          
          {/* Image Side */}
          <div className="w-full lg:w-1/2 relative group">
            {/* Added a glow effect matching the sign's light and preserved aspect ratio */}
            <div className="relative rounded-lg overflow-hidden shadow-[0_20px_50px_rgba(55,94,169,0.2)] border-4 border-white ring-1 ring-gray-100">
              <img 
                src="https://i.postimg.cc/YCGCnv5P/Whats-App-Image-2022-09-23-at-13-34-24.png" 
                alt="Fachada da Comercial Navel ao entardecer" 
                className="w-full h-auto object-cover transform transition-transform duration-700 group-hover:scale-105"
              />
              {/* Badge positioned to not cover the main sign */}
              <div className="absolute bottom-0 left-0 bg-brand-blue/95 backdrop-blur-sm text-white p-6 md:p-8 max-w-[80%] rounded-tr-xl border-t border-r border-white/20 shadow-lg">
                <p className="font-heading font-bold text-3xl md:text-4xl">20+</p>
                <p className="font-medium text-sm uppercase tracking-wider">Anos de Experiência</p>
              </div>
            </div>
            
            {/* Decoration dot pattern - Adjusted position for the landscape image */}
            <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-brand-gray/10 rounded-full -z-10"></div>
            <div className="absolute -top-6 -left-6 w-32 h-32 border-4 border-brand-blue/30 rounded-lg -z-10"></div>
          </div>

          {/* Text Side */}
          <div className="w-full lg:w-1/2">
            <span className="text-brand-blue font-bold uppercase tracking-widest text-sm mb-2 block">
              Sobre a Comercial Navel
            </span>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-brand-gray mb-6">
              Força e Tradição no Fornecimento de Peças
            </h2>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Fundada para atender as demandas exigentes do agronegócio e do transporte rodoviário, 
              a Comercial Navel se tornou referência em disponibilidade e conhecimento técnico. 
              Entendemos que máquina parada é prejuízo, por isso trabalhamos com um estoque 
              estratégico das melhores marcas do mercado mundial.
            </p>
            
            <ul className="space-y-4 mb-8">
              {[
                'Atendimento técnico especializado em maquinário pesado',
                'Parceria com as principais fabricantes mundiais',
                'Logística eficiente para todo o território nacional'
              ].map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="text-brand-blue shrink-0 mt-1" size={20} />
                  <span className="text-brand-gray font-medium">{item}</span>
                </li>
              ))}
            </ul>

            <a 
              href="https://wa.me/5566996851126?text=Ol%C3%A1%2C+gostaria+de+falar+com+um+especialista." 
              target="_blank" 
              rel="noreferrer"
              className="inline-block text-brand-gray font-bold underline decoration-brand-blue decoration-2 underline-offset-4 hover:text-brand-blue transition-colors"
            >
              Fale com um Especialista &rarr;
            </a>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;