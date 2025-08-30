import React from 'react';
import { ArrowDown } from 'lucide-react';

const Header: React.FC = () => {
  const scrollToStory = () => {
    const storySection = document.getElementById('my-story');
    if (storySection) {
      storySection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-black">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_50%,rgba(0,255,135,0.1)_0%,transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(0,255,135,0.05)_0%,transparent_50%)]"></div>
      </div>
      
      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,255,135,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,135,0.03)_1px,transparent_1px)] bg-[size:50px_50px]"></div>
      
      <div className="relative z-10 max-w-6xl mx-auto px-6 py-20 text-center">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Hero Content */}
          <div className="lg:text-left space-y-8 animate-fade-in-up">
            <div className="space-y-4">
              <div className="inline-block px-4 py-2 bg-green-500/10 border border-green-500/30 rounded-full text-green-400 text-sm font-medium tracking-wide uppercase">
                Especialista em Tráfego Pago
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-black leading-tight">
                <span className="font-orbitron text-white">Gestor de</span>
                <br />
                <span className="font-orbitron text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-green-500 glow-text">
                  Tráfego Pago
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-300 font-light leading-relaxed">
                Mais de 2 anos conectando negócios a clientes reais
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 lg:justify-start justify-center">
              <a
                href="https://www.contate.me/5512992100312"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-green-500 to-green-400 text-black font-bold rounded-lg hover:from-green-400 hover:to-green-300 transform hover:scale-105 transition-all duration-300 glow-button"
                onClick={() => fbq && fbq('track', 'Contact')}
              >
                Quero Resultados Agora
              </a>
              <button
                onClick={scrollToStory}
                className="inline-flex items-center justify-center px-8 py-4 border-2 border-green-500/50 text-green-400 font-semibold rounded-lg hover:border-green-400 hover:bg-green-500/10 transition-all duration-300"
              >
                Conhecer Minha História
              </button>
            </div>
          </div>
          
          {/* Hero Image */}
          <div className="relative lg:justify-self-end">
            <div className="relative w-80 h-80 lg:w-96 lg:h-96 mx-auto">
              <div className="absolute inset-0 bg-gradient-to-br from-green-500/20 to-transparent rounded-full blur-3xl animate-pulse"></div>
              <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-green-500/30 glow-border">
                <img
                  src="https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Gestor de Tráfego Pago - Especialista"
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                />
              </div>
            </div>
          </div>
        </div>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ArrowDown className="w-6 h-6 text-green-400" />
        </div>
      </div>
    </header>
  );
};

export default Header;