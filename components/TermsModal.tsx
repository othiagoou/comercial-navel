import React from 'react';
import { X } from 'lucide-react';

interface TermsModalProps {
  isOpen: boolean;
  onClose: () => void;
  type: 'privacy' | 'terms';
}

const TermsModal: React.FC<TermsModalProps> = ({ isOpen, onClose, type }) => {
  if (!isOpen) return null;

  const title = type === 'privacy' ? 'Política de Privacidade' : 'Termos de Uso';
  
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/70 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      ></div>

      {/* Modal Content */}
      <div className="relative bg-white rounded-lg w-full max-w-2xl max-h-[80vh] flex flex-col shadow-2xl animate-fade-in-up">
        <div className="flex justify-between items-center p-6 border-b border-gray-100">
          <h3 className="text-2xl font-bold text-brand-gray">{title}</h3>
          <button 
            onClick={onClose}
            className="text-gray-400 hover:text-brand-blue transition-colors"
          >
            <X size={24} />
          </button>
        </div>
        
        <div className="p-6 overflow-y-auto text-gray-600 space-y-4 leading-relaxed">
          {type === 'privacy' ? (
            <>
              <p><strong>1. Coleta de Dados:</strong> Coletamos informações como nome, telefone e e-mail apenas para fins de contato comercial e resposta a solicitações de orçamento.</p>
              <p><strong>2. Uso das Informações:</strong> Seus dados não serão vendidos ou compartilhados com terceiros sem sua autorização expressa, exceto quando necessário para o cumprimento de obrigações legais ou logísticas (ex: transportadoras).</p>
              <p><strong>3. Segurança:</strong> Adotamos medidas técnicas para proteger seus dados contra acessos não autorizados.</p>
              <p><strong>4. Seus Direitos:</strong> Você pode solicitar a exclusão ou alteração dos seus dados a qualquer momento entrando em contato conosco.</p>
            </>
          ) : (
            <>
              <p><strong>1. Aceitação:</strong> Ao utilizar este site, você concorda com os termos aqui descritos.</p>
              <p><strong>2. Propriedade Intelectual:</strong> Todo o conteúdo (textos, imagens, logotipos) é de propriedade da Comercial Navel ou de seus parceiros.</p>
              <p><strong>3. Responsabilidades:</strong> As informações sobre produtos são referenciais. Recomendamos sempre consultar nosso suporte técnico para confirmar compatibilidade de peças.</p>
              <p><strong>4. Alterações:</strong> Reservamo-nos o direito de alterar estes termos a qualquer momento sem aviso prévio.</p>
            </>
          )}
        </div>

        <div className="p-6 border-t border-gray-100 bg-gray-50 rounded-b-lg flex justify-end">
          <button 
            onClick={onClose}
            className="bg-brand-blue hover:bg-brand-blueHover text-white font-bold py-2 px-6 rounded transition-colors"
          >
            Entendi
          </button>
        </div>
      </div>
    </div>
  );
};

export default TermsModal;