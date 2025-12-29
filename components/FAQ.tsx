import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { FaqItem } from '../types';

const faqData: FaqItem[] = [
  {
    question: "Vocês trabalham com quais marcas?",
    answer: "Trabalhamos com as principais marcas do mercado nacional e importado, como John Deere, Massey Ferguson, Valtra, Scania, Volvo, Bosch, Makita, entre outras. Consulte nosso time para disponibilidade específica."
  },
  {
    question: "Fazem envio para outras regiões?",
    answer: "Sim! Despachamos para todo o Brasil via transportadora ou Correios. Possuímos parcerias logísticas para garantir fretes competitivos e agilidade na entrega."
  },
  {
    question: "Como solicitar um orçamento?",
    answer: "Você pode solicitar um orçamento através do nosso formulário de contato nesta página, pelo botão de WhatsApp ou ligando diretamente para nossa central de vendas."
  },
  {
    question: "Vocês oferecem garantia nas peças?",
    answer: "Sim, todas as nossas peças possuem garantia contra defeitos de fabricação, respeitando os prazos legais e as políticas de cada fabricante."
  }
];

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-20 bg-white">
      <div className="container mx-auto px-4 max-w-3xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-brand-gray mb-4">
            Perguntas Frequentes
          </h2>
          <p className="text-gray-600">Tire suas dúvidas sobre nossos produtos e serviços.</p>
        </div>

        <div className="space-y-4">
          {faqData.map((item, index) => (
            <div key={index} className="border border-gray-200 rounded-lg overflow-hidden">
              <button
                className="w-full flex justify-between items-center p-5 bg-brand-light hover:bg-gray-200 transition-colors text-left"
                onClick={() => toggleAccordion(index)}
              >
                <span className="font-bold text-brand-gray text-lg pr-4">{item.question}</span>
                {openIndex === index ? (
                  <ChevronUp className="text-brand-blue shrink-0" />
                ) : (
                  <ChevronDown className="text-brand-blue shrink-0" />
                )}
              </button>
              
              <div 
                className={`transition-all duration-300 ease-in-out overflow-hidden ${
                  openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="p-5 text-gray-600 bg-white border-t border-gray-100 leading-relaxed">
                  {item.answer}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;