import React from 'react';
import { MessageCircle, ArrowRight, Zap } from 'lucide-react';

const CallToAction: React.FC = () => {
  const handleWhatsAppClick = () => {
    // Track conversion event
    if (typeof fbq !== 'undefined') {
      fbq('track', 'Contact');
    }
    
    // Open WhatsApp
    window.open('https://www.contate.me/5512992100312', '_blank');
  };

  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-green-950/20 to-black">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,255,135,0.15)_0%,transparent_70%)]"></div>
      </div>
      
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-green-400 rounded-full animate-ping"></div>
        <div className="absolute top-3/4 right-1/4 w-1 h-1 bg-green-500 rounded-full animate-pulse"></div>
        <div className="absolute bottom-1/4 left-1/3 w-1.5 h-1.5 bg-green-300 rounded-full animate-ping animation-delay-1000"></div>
      </div>
      
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <div className="space-y-8">
          {/* Main CTA Content */}
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-500/20 border border-green-500/30 rounded-full text-green-400 text-sm font-medium tracking-wide uppercase">
              <Zap className="w-4 h-4" />
              Pronto para Decolar?
            </div>
            
            <h2 className="text-3xl md:text-5xl font-black font-orbitron text-transparent bg-clip-text bg-gradient-to-r from-white via-green-400 to-green-500">
              Vamos Conversar?
            </h2>
            
            <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
              Está pronto para transformar seu negócio e alcançar resultados extraordinários? 
              Entre em contato agora e vamos construir juntos a estratégia perfeita para sua empresa.
            </p>
          </div>
          
          {/* CTA Button */}
          <div className="pt-8">
            <button
              onClick={handleWhatsAppClick}
              className="group relative inline-flex items-center gap-4 px-10 py-6 bg-gradient-to-r from-green-500 to-green-400 text-black font-black text-lg rounded-xl hover:from-green-400 hover:to-green-300 transform hover:scale-105 transition-all duration-300 glow-button-large"
            >
              <MessageCircle className="w-6 h-6 group-hover:rotate-12 transition-transform duration-300" />
              <span>Fale Agora pelo WhatsApp</span>
              <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform duration-300" />
              
              {/* Button Glow Effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-green-500 to-green-400 rounded-xl blur-xl opacity-30 group-hover:opacity-50 transition-opacity duration-300 -z-10"></div>
            </button>
          </div>
          
          {/* Trust Indicators */}
          <div className="pt-12 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
            <div className="flex items-center justify-center gap-3 text-gray-400">
              <div className="w-2 h-2 bg-green-400 rounded-full"></div>
              <span className="text-sm">Resposta Rápida</span>
            </div>
            <div className="flex items-center justify-center gap-3 text-gray-400">
              <div className="w-2 h-2 bg-green-400 rounded-full"></div>
              <span className="text-sm">Consultoria Gratuita</span>
            </div>
            <div className="flex items-center justify-center gap-3 text-gray-400">
              <div className="w-2 h-2 bg-green-400 rounded-full"></div>
              <span className="text-sm">Sem Compromisso</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;