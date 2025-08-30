import React from 'react';
import { MessageCircle, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="relative py-12 border-t border-green-500/20">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-t from-gray-950 to-black">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_100%,rgba(0,255,135,0.05)_0%,transparent_50%)]"></div>
      </div>
      
      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-8 items-center">
          {/* Brand/Name */}
          <div className="text-center md:text-left">
            <h3 className="text-xl font-bold font-orbitron text-transparent bg-clip-text bg-gradient-to-r from-white to-green-400">
              Gestor de Tráfego Pago
            </h3>
            <p className="text-gray-400 text-sm mt-2">
              Especialista em Vendas Locais
            </p>
          </div>
          
          {/* Contact */}
          <div className="text-center space-y-3">
            <h4 className="font-semibold text-white mb-4">Contato</h4>
            <a
              href="https://www.contate.me/5512992100312"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-green-400 hover:text-green-300 transition-colors duration-300"
              onClick={() => fbq && fbq('track', 'Contact')}
            >
              <MessageCircle className="w-4 h-4" />
              <span className="text-sm">WhatsApp</span>
            </a>
          </div>
          
          {/* Copyright */}
          <div className="text-center md:text-right">
            <p className="text-gray-500 text-sm">
              © 2025 Todos os direitos reservados
            </p>
            <p className="text-gray-600 text-xs mt-1">
              Desenvolvido com tecnologia avançada
            </p>
          </div>
        </div>
        
        {/* Bottom Line */}
        <div className="mt-8 pt-8 border-t border-green-500/10">
          <div className="text-center">
            <p className="text-gray-500 text-xs">
              Transformando investimento em anúncios em crescimento real para seu negócio
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;