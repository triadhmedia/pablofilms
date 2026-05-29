import React from 'react';
import { motion } from 'motion/react';
import { Video, Film, Smartphone, Users, Building2, Camera, HelpCircle } from 'lucide-react';
import { servicesData } from '../data';

// Custom Mapper of strings to Lucide Icons for robust static mapping
const IconMap: Record<string, React.ComponentType<{ className?: string; size?: number }>> = {
  Video: Video,
  Film: Film,
  Smartphone: Smartphone,
  Users: Users,
  Building2: Building2,
  Camera: Camera,
};

export default function Services() {
  return (
    <section id="servicos" className="py-24 bg-zinc-950 relative">
      {/* Decorative vertical golden borders */}
      <div className="absolute top-0 right-1/4 w-[1px] h-full bg-gradient-to-b from-transparent via-white/5 to-transparent"></div>

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        {/* Header Title */}
        <div className="text-center mb-16">
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-gold-primary font-bold mb-3 block">
            Soluções de Direção & Câmera
          </span>
          <h2 className="font-display font-black text-3xl sm:text-4xl text-white uppercase tracking-tight mb-4">
            Serviços <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-primary to-white">Especializados</span>
          </h2>
          <div className="w-12 h-1 bg-gold-primary mx-auto mb-6"></div>
          <p className="text-sm md:text-base text-gray-400 max-w-2xl mx-auto font-light leading-relaxed">
            Do primeiro rascunho de roteiro até a entrega final em altíssima definição: sua marca comunicada em formato cinematográfico com propósito estratégico.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {servicesData.map((service, idx) => {
            const CurrentIcon = IconMap[service.iconName] || HelpCircle;
            
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.08 }}
                whileHover={{ y: -6, borderColor: 'rgba(197, 160, 89, 0.3)' }}
                className="group p-8 rounded-sm bg-black border border-white/5 flex flex-col justify-between transition-all duration-300 hover:shadow-[0_10px_30px_rgba(0,0,0,0.6)]"
              >
                <div>
                  {/* Icon with glowing backdrop */}
                  <div className="w-12 h-12 rounded-sm bg-zinc-900 border border-white/10 flex items-center justify-center mb-6 group-hover:border-gold-primary/40 group-hover:bg-gold-primary/5 transition-all duration-300">
                    <CurrentIcon className="text-gray-300 group-hover:text-gold-primary transition-colors duration-300" size={22} />
                  </div>

                  <h3 className="font-display font-bold text-lg text-white uppercase tracking-wide mb-3 group-hover:text-gold-primary transition-colors">
                    {service.title}
                  </h3>
                  
                  <p className="text-sm text-gray-400 font-light leading-relaxed mb-6">
                    {service.description}
                  </p>
                </div>

                {/* Subtle specs detail to look professional */}
                <div className="mt-auto border-t border-white/5 pt-4 flex items-center justify-between text-[10px] font-mono text-gray-500 uppercase tracking-widest">
                  <span>PREV 24p & Vertical</span>
                  <span className="text-[#333] group-hover:text-gold-primary/50 transition-colors">PRO LEVEL</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
