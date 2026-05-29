import { motion } from 'motion/react';
import { processSteps } from '../data';
import { ArrowRight, Film } from 'lucide-react';

export default function Process() {
  return (
    <section id="processo" className="py-24 bg-black relative">
      <div className="max-w-5xl mx-auto px-6">
        {/* Section Title */}
        <div className="text-center mb-20">
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-gold-primary font-bold mb-3 block">
            Fluxo de Trabalho Narrativo
          </span>
          <h2 className="font-display font-black text-3xl sm:text-4xl text-white uppercase tracking-tight mb-4">
            Como Transformo <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-primary to-white">Sua Ideia</span>
          </h2>
          <div className="w-12 h-1 bg-gold-primary mx-auto mb-6"></div>
          <p className="text-sm md:text-base text-gray-400 max-w-xl mx-auto font-light leading-relaxed">
            Uma metodologia transparente com quatro etapas bem definidas para entregar máxima precisão técnica e impacto visual.
          </p>
        </div>

        {/* Process Flow Cards (Numbered Layout) */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
          {processSteps.map((step, idx) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.12 }}
              className="group relative flex flex-col justify-between p-6 bg-zinc-950 border border-white/5 rounded-sm overflow-hidden"
            >
              {/* Massive background number */}
              <div className="absolute top-2 right-4 font-display font-black text-7xl text-white/[0.02] group-hover:text-gold-primary/[0.04] transition-colors duration-500 select-none">
                {step.number}
              </div>

              <div>
                {/* Horizontal progress bar animation */}
                <div className="w-8 h-[2px] bg-gold-primary mb-6 transition-all duration-500 group-hover:w-full"></div>
                
                <span className="font-mono text-xs text-gold-primary font-bold uppercase tracking-widest block mb-2">
                  Etapa {step.number}
                </span>

                <h3 className="font-display font-black text-lg text-white uppercase tracking-wide mb-3 group-hover:text-gold-primary transition-colors">
                  {step.title}
                </h3>

                <p className="text-sm text-gray-400 font-light leading-relaxed mb-4">
                  {step.description}
                </p>
              </div>

              <div className="mt-4 pt-4 border-t border-white/5">
                <p className="text-[11px] text-gray-500 leading-normal font-light">
                  {step.details}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Background Connector Pipe for Desktop */}
        <div className="hidden lg:block absolute top-[43%] left-6 right-6 h-[1px] bg-white/[0.05] -z-10"></div>
      </div>
    </section>
  );
}
