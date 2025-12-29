import React from 'react';
import { ShieldCheck, Truck, CircleDollarSign, UserCog } from 'lucide-react';
import { FeatureProps } from '../types';

const features: FeatureProps[] = [
  {
    title: "Qualidade Garantida",
    description: "Trabalhamos apenas com peças originais e marcas certificadas pelo mercado.",
    icon: ShieldCheck
  },
  {
    title: "Agilidade na Entrega",
    description: "Logística otimizada para despachar seu pedido com rapidez para qualquer região.",
    icon: Truck
  },
  {
    title: "Preço Competitivo",
    description: "Negociação direta com fabricantes para garantir o melhor custo-benefício.",
    icon: CircleDollarSign
  },
  {
    title: "Suporte Técnico",
    description: "Equipe de especialistas pronta para tirar dúvidas e indicar a peça correta.",
    icon: UserCog
  }
];

const Features: React.FC = () => {
  return (
    <section id="features" className="py-20 bg-brand-gray text-white relative overflow-hidden">
      {/* Background Texture/Pattern */}
      <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between mb-12 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">
              Por que escolher a Comercial Navel?
            </h2>
            <p className="text-brand-light text-lg">
              Mais do que vender peças, entregamos confiança e produtividade para o seu negócio.
            </p>
          </div>
          <a 
            href="https://wa.me/5566996851126?text=Ol%C3%A1%2C+gostaria+de+falar+com+um+consultor." 
            target="_blank" 
            rel="noreferrer" 
            className="bg-brand-blue hover:bg-white hover:text-brand-blue text-white px-8 py-3 rounded font-bold transition-all shadow-lg whitespace-nowrap"
          >
            Fale com um Consultor
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
          {features.map((feature, index) => (
            <div key={index} className="flex flex-col items-start p-6 bg-white/5 rounded-lg border border-white/10 hover:bg-white/10 transition-colors">
              <feature.icon className="text-brand-blue mb-4" size={40} />
              <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
              <p className="text-gray-300 text-sm leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;