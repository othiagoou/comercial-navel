import React, { useState } from 'react';
import { Phone, Mail, MapPin, Send, MessageSquare, Map, Smartphone } from 'lucide-react';

interface ContactProps {
  onOpenPrivacy: () => void;
}

const Contact: React.FC<ContactProps> = ({ onOpenPrivacy }) => {
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success'>('idle');
  const [agreed, setAgreed] = useState(false);
  const [showError, setShowError] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!agreed) {
      setShowError(true);
      return;
    }

    setShowError(false);
    setFormStatus('submitting');
    
    // Simulate API call
    setTimeout(() => {
      setFormStatus('success');
      alert('Mensagem enviada com sucesso! Entraremos em contato em breve.');
      setFormStatus('idle');
      setAgreed(false);
      (e.target as HTMLFormElement).reset();
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 bg-brand-gray relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-white/5 skew-x-12 translate-x-1/4 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-blue/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col lg:flex-row rounded-3xl overflow-hidden shadow-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
          
          {/* Left Panel: Info & Vibe */}
          <div className="w-full lg:w-5/12 p-10 lg:p-14 bg-gradient-to-br from-brand-blue to-[#1e3a6e] text-white relative flex flex-col justify-between">
            <div className="relative z-10">
              <h3 className="text-3xl font-heading font-bold mb-2">Vamos fechar negócio?</h3>
              <p className="text-blue-100 text-lg mb-10">
                Nosso time de especialistas está pronto para identificar a peça exata que você precisa.
              </p>

              <div className="space-y-8">
                {/* WhatsApp Item */}
                <div className="flex items-start gap-5 group">
                  <div className="w-12 h-12 rounded-lg bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition-colors shrink-0">
                    <Smartphone className="text-white" size={24} />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider opacity-70 mb-1">WhatsApp / Vendas</p>
                    <a 
                      href="https://wa.me/5566996851126" 
                      target="_blank" 
                      rel="noreferrer" 
                      className="text-xl font-bold hover:underline"
                    >
                      (66) 99685-1126
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-5 group">
                  <div className="w-12 h-12 rounded-lg bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition-colors shrink-0">
                    <Mail className="text-white" size={24} />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider opacity-70 mb-1">Email Comercial</p>
                    <p className="text-lg">contato@comercialnavel.com.br</p>
                  </div>
                </div>

                <div className="flex items-start gap-5 group">
                  <div className="w-12 h-12 rounded-lg bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition-colors shrink-0">
                    <MapPin className="text-white" size={24} />
                  </div>
                  <div className="flex flex-col items-start">
                    <p className="text-xs font-bold uppercase tracking-wider opacity-70 mb-1">Visite a Loja</p>
                    <p className="text-lg leading-tight mb-3">Av. Perimetral Norte<br/>Feliz Natal - MT, 78885-000</p>
                    
                    <a 
                      href="https://share.google/ueMzvRrBwo1bbXbAV" 
                      target="_blank" 
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 bg-white/10 hover:bg-white hover:text-brand-blue text-white px-4 py-2 rounded-md text-sm font-bold transition-all border border-white/20"
                    >
                      <Map size={16} />
                      Abrir no Google Maps
                    </a>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Texture overlay */}
            <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] mix-blend-overlay"></div>
          </div>

          {/* Right Panel: Form */}
          <div className="w-full lg:w-7/12 p-10 lg:p-14 bg-white relative">
            <div className="flex items-center gap-3 mb-8">
               <MessageSquare className="text-brand-blue" />
               <h3 className="text-2xl font-bold text-brand-gray">Envie uma Mensagem</h3>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="group">
                  <label htmlFor="name" className="block text-xs font-bold text-gray-400 uppercase tracking-wide mb-2 group-focus-within:text-brand-blue transition-colors">Nome Completo</label>
                  <input 
                    type="text" 
                    id="name" 
                    required 
                    className="w-full px-0 py-3 bg-transparent border-b-2 border-gray-200 focus:border-brand-blue focus:outline-none transition-colors text-brand-gray font-medium placeholder-gray-300"
                    placeholder="Digite seu nome"
                  />
                </div>
                <div className="group">
                  <label htmlFor="phone" className="block text-xs font-bold text-gray-400 uppercase tracking-wide mb-2 group-focus-within:text-brand-blue transition-colors">WhatsApp / Telefone</label>
                  <input 
                    type="tel" 
                    id="phone" 
                    required 
                    className="w-full px-0 py-3 bg-transparent border-b-2 border-gray-200 focus:border-brand-blue focus:outline-none transition-colors text-brand-gray font-medium placeholder-gray-300"
                    placeholder="(00) 00000-0000"
                  />
                </div>
              </div>
              
              <div className="group">
                <label htmlFor="email" className="block text-xs font-bold text-gray-400 uppercase tracking-wide mb-2 group-focus-within:text-brand-blue transition-colors">Email Corporativo</label>
                <input 
                  type="email" 
                  id="email" 
                  required 
                  className="w-full px-0 py-3 bg-transparent border-b-2 border-gray-200 focus:border-brand-blue focus:outline-none transition-colors text-brand-gray font-medium placeholder-gray-300"
                  placeholder="exemplo@empresa.com"
                />
              </div>

              <div className="group">
                <label htmlFor="message" className="block text-xs font-bold text-gray-400 uppercase tracking-wide mb-2 group-focus-within:text-brand-blue transition-colors">Detalhes da Solicitação</label>
                <textarea 
                  id="message" 
                  rows={3} 
                  required 
                  className="w-full px-0 py-3 bg-transparent border-b-2 border-gray-200 focus:border-brand-blue focus:outline-none transition-colors text-brand-gray font-medium placeholder-gray-300 resize-none"
                  placeholder="Descreva a peça, modelo da máquina ou dúvida..."
                ></textarea>
              </div>

              {/* Privacy Checkbox */}
              <div>
                <div className="flex items-start gap-3">
                  <div className="relative flex items-center">
                    <input 
                      type="checkbox" 
                      id="privacy" 
                      checked={agreed}
                      onChange={(e) => {
                        setAgreed(e.target.checked);
                        if(e.target.checked) setShowError(false);
                      }}
                      className="w-5 h-5 rounded border-gray-300 text-brand-blue focus:ring-brand-blue cursor-pointer"
                    />
                  </div>
                  <label htmlFor="privacy" className="text-sm text-gray-600 cursor-pointer">
                    Li e concordo com os <button type="button" onClick={onOpenPrivacy} className="text-brand-blue font-bold hover:underline">termos de privacidade</button>.
                  </label>
                </div>
                {showError && (
                  <p className="text-red-500 text-xs mt-2 font-bold animate-pulse">
                    * Você precisa concordar com os termos para enviar.
                  </p>
                )}
              </div>

              <div className="pt-2">
                <button 
                  type="submit" 
                  disabled={formStatus === 'submitting'}
                  className="w-full bg-brand-gray hover:bg-brand-blue text-white font-bold py-4 px-8 rounded transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center gap-3 disabled:opacity-70 disabled:cursor-not-allowed group"
                >
                  {formStatus === 'submitting' ? 'Enviando...' : 'Enviar Solicitação Agora'}
                  {!formStatus && <Send size={18} className="group-hover:translate-x-1 transition-transform" />}
                </button>
              </div>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;