import React from 'react';
import { Target, TrendingUp, Users } from 'lucide-react';

const MyStory: React.FC = () => {
  return (
    <section id="my-story" className="py-20 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-950 to-black">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,255,135,0.05)_0%,transparent_70%)]"></div>
      </div>
      
      <div className="relative z-10 max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-black font-orbitron text-transparent bg-clip-text bg-gradient-to-r from-white to-green-400 mb-6">
            Minha História
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-green-500 to-green-400 mx-auto rounded-full glow-line"></div>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <p className="text-lg leading-relaxed text-gray-300 font-light">
              Sou especialista em tráfego pago, com mais de 2 anos de experiência no mercado. 
              Já ajudei mais de <span className="text-green-400 font-semibold">40 clientes fidelizados e satisfeitos</span> a 
              alcançarem resultados extraordinários através da gestão estratégica de anúncios.
            </p>
            
            <p className="text-lg leading-relaxed text-gray-300 font-light">
              Minha missão é <span className="text-green-400 font-semibold">conectar negócios locais às pessoas certas</span>, 
              transformando anúncios em vendas reais e construindo relacionamentos duradouros com cada cliente.
            </p>
            
            <div className="pt-6">
              <div className="flex items-center gap-4 p-4 bg-gray-900/50 rounded-lg border border-green-500/20 hover:border-green-500/40 transition-all duration-300">
                <Target className="w-8 h-8 text-green-400 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-white">Foco em Resultados</h3>
                  <p className="text-gray-400 text-sm">Estratégias personalizadas para maximizar o ROI</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-6">
              <div className="bg-gradient-to-br from-gray-900 to-gray-800 p-6 rounded-xl border border-green-500/20 hover:border-green-500/40 transition-all duration-300 transform hover:scale-105">
                <TrendingUp className="w-8 h-8 text-green-400 mb-4" />
                <h3 className="font-bold text-white mb-2">Crescimento</h3>
                <p className="text-gray-400 text-sm">Aumento médio de 300% em vendas</p>
              </div>
              
              <div className="bg-gradient-to-br from-gray-900 to-gray-800 p-6 rounded-xl border border-green-500/20 hover:border-green-500/40 transition-all duration-300 transform hover:scale-105">
                <Users className="w-8 h-8 text-green-400 mb-4" />
                <h3 className="font-bold text-white mb-2">Relacionamento</h3>
                <p className="text-gray-400 text-sm">100% de satisfação dos clientes</p>
              </div>
            </div>
            
            <div className="pt-12">
              <div className="bg-gradient-to-br from-green-500/20 to-green-600/10 p-6 rounded-xl border border-green-500/30 glow-box">
                <div className="text-center">
                  <div className="text-3xl font-black font-orbitron text-green-400 mb-2">2+</div>
                  <p className="text-gray-300 text-sm font-medium">Anos de experiência</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MyStory;