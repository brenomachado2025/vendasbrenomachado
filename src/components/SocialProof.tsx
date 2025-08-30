import React from 'react';
import { Users, Award, TrendingUp, Target } from 'lucide-react';

const SocialProof: React.FC = () => {
  const stats = [
    {
      icon: Users,
      number: "+40",
      label: "Clientes Satisfeitos",
      description: "Empresas locais que confiam no meu trabalho"
    },
    {
      icon: Award,
      number: "2+",
      label: "Anos de Experiência",
      description: "Especialização em tráfego pago e vendas"
    },
    {
      icon: TrendingUp,
      number: "300%",
      label: "Aumento Médio",
      description: "Crescimento em vendas dos clientes"
    },
    {
      icon: Target,
      number: "100%",
      label: "Especialista em Vendas Locais",
      description: "Foco total em negócios regionais"
    }
  ];

  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-gray-950 via-black to-gray-950">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_40%,rgba(0,255,135,0.1)_0%,transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_60%,rgba(0,255,135,0.1)_0%,transparent_50%)]"></div>
      </div>
      
      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-black font-orbitron text-transparent bg-clip-text bg-gradient-to-r from-white to-green-400 mb-6">
            Resultados Comprovados
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Números que falam por si: transformando investimento em anúncios em crescimento real para negócios locais
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <div
                key={index}
                className="group relative bg-gradient-to-br from-gray-900 to-gray-800 p-6 rounded-xl border border-green-500/20 hover:border-green-500/40 transition-all duration-500 transform hover:scale-105 hover:-translate-y-2"
              >
                {/* Glow Effect on Hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 to-transparent rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                <div className="relative z-10 text-center space-y-4">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-green-500/20 rounded-full border border-green-500/30 group-hover:bg-green-500/30 transition-all duration-300">
                    <IconComponent className="w-8 h-8 text-green-400" />
                  </div>
                  
                  <div>
                    <div className="text-3xl font-black font-orbitron text-green-400 mb-2 group-hover:text-green-300 transition-colors duration-300">
                      {stat.number}
                    </div>
                    <h3 className="font-bold text-white mb-2 group-hover:text-green-100 transition-colors duration-300">
                      {stat.label}
                    </h3>
                    <p className="text-gray-400 text-sm leading-relaxed group-hover:text-gray-300 transition-colors duration-300">
                      {stat.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default SocialProof;