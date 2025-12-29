import React from 'react';
import { Tractor, Car, Truck, Wrench } from 'lucide-react';
import { ServiceCardProps } from '../types';

const services: ServiceCardProps[] = [
  {
    title: "Linha Agrícola",
    description: "Peças de reposição, filtros e componentes hidráulicos para tratores, colheitadeiras e implementos.",
    icon: Tractor
  },
  {
    title: "Linha Automotiva",
    description: "Soluções completas para frota leve e utilitários. Suspensão, freios, motor e acessórios.",
    icon: Car
  },
  {
    title: "Linha Pesada",
    description: "Componentes robustos para caminhões, ônibus e máquinas de construção civil e industrial.",
    icon: Truck
  },
  {
    title: "Ferramentas de Casa",
    description: "Ferramentas elétricas e manuais de alto desempenho para oficina e uso profissional.",
    icon: Wrench
  }
];

const Services: React.FC = () => {
  return (
    <section id="services" className="py-20 bg-brand-light">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-brand-blue font-bold uppercase tracking-widest text-sm mb-2 block">
            Áreas de Atuação
          </span>
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-brand-gray">
            Soluções Completas em Um Só Lugar
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <div 
              key={index}
              className="bg-white p-8 rounded-lg shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group border-b-4 border-transparent hover:border-brand-blue"
            >
              <div className="w-16 h-16 bg-brand-light rounded-full flex items-center justify-center mb-6 group-hover:bg-brand-blue group-hover:text-white transition-colors text-brand-blue">
                <service.icon size={32} />
              </div>
              <h3 className="text-xl font-heading font-bold text-brand-gray mb-3">
                {service.title}
              </h3>
              <p className="text-gray-600 leading-relaxed text-sm">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;