import React from 'react';
import { 
  MapPin, 
  Utensils, 
  Stethoscope, 
  Car, 
  ShoppingBag, 
  Facebook, 
  Search,
  BarChart3
} from 'lucide-react';

const Services: React.FC = () => {
  const services = [
    {
      icon: MapPin,
      title: "Tráfego para Negócios Locais",
      description: "Especializado em conectar empresas locais aos seus clientes ideais através de anúncios estratégicos"
    },
    {
      icon: BarChart3,
      title: "Estratégias Personalizadas",
      description: "Cada cliente recebe uma estratégia única, desenvolvida especificamente para seu mercado e objetivos"
    },
    {
      icon: Facebook,
      title: "Meta Ads & Google Ads",
      description: "Gestão completa de campanhas nas principais plataformas de anúncios do mercado"
    }
  ];

  const businessTypes = [
    { icon: Utensils, name: "Restaurantes" },
    { icon: Stethoscope, name: "Clínicas" },
    { icon: Car, name: "Concessionárias" },
    { icon: ShoppingBag, name: "E-commerces" }
  ];

  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-950 to-black">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(0,255,135,0.08)_0%,transparent_50%)]"></div>
      </div>
      
      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-black font-orbitron text-transparent bg-clip-text bg-gradient-to-r from-white to-green-400 mb-6">
            Meus Serviços
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Soluções completas em tráfego pago para impulsionar seu negócio ao próximo nível
          </p>
        </div>
        
        {/* Main Services */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <div
                key={index}
                className="group relative bg-gradient-to-br from-gray-900 to-gray-800 p-8 rounded-xl border border-green-500/20 hover:border-green-500/40 transition-all duration-500 transform hover:scale-105"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 to-transparent rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                <div className="relative z-10 space-y-6">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-green-500/20 rounded-full border border-green-500/30 group-hover:bg-green-500/30 transition-all duration-300">
                    <IconComponent className="w-8 h-8 text-green-400" />
                  </div>
                  
                  <div>
                    <h3 className="text-xl font-bold text-white mb-3 group-hover:text-green-100 transition-colors duration-300">
                      {service.title}
                    </h3>
                    <p className="text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors duration-300">
                      {service.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        
        {/* Business Types */}
        <div className="text-center">
          <h3 className="text-2xl font-bold text-white mb-8">
            Especialista em diversos segmentos
          </h3>
          <div className="flex flex-wrap justify-center gap-6">
            {businessTypes.map((business, index) => {
              const IconComponent = business.icon;
              return (
                <div
                  key={index}
                  className="group flex items-center gap-3 px-6 py-3 bg-gray-900/50 rounded-full border border-green-500/20 hover:border-green-500/40 transition-all duration-300 hover:bg-green-500/10"
                >
                  <IconComponent className="w-5 h-5 text-green-400 group-hover:text-green-300 transition-colors duration-300" />
                  <span className="text-white font-medium group-hover:text-green-100 transition-colors duration-300">
                    {business.name}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;