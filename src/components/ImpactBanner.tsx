import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';

export default function ImpactBanner() {
  return (
    <section className="py-28 relative overflow-hidden bg-black flex items-center justify-center">
      {/* Heavy Cinematic Background Layer with dark overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-black z-10"></div>
        <img
          src="https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?q=80&w=1500&auto=format&fit=crop"
          alt="Cinematic production look"
          className="w-full h-full object-cover opacity-30 select-none scale-105 pointer-events-none"
          referrerPolicy="no-referrer"
        />
      </div>

      <div className="max-w-4xl mx-auto px-6 relative z-20 text-center flex flex-col items-center">
        {/* Cinematic sound indicator glyph */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="w-12 h-12 bg-gold-primary/10 border border-gold-primary/20 rounded-full flex items-center justify-center mb-8 shrink-0 text-gold-primary"
        >
          <span className="text-sm font-mono tracking-widest uppercase font-bold animate-pulse">4K</span>
        </motion.div>

        {/* Dynamic quote heading */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="font-display font-black text-3xl sm:text-4xl md:text-5xl text-white uppercase leading-[1.12] mb-10 tracking-tight"
        >
          “Seu projeto merece mais do que um vídeo. <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-primary to-gold-light">
            Merece uma narrativa visual.”
          </span>
        </motion.h2>

        {/* CTA scroll target button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <a
            href="#contato"
            className="group relative inline-flex items-center gap-2 overflow-hidden bg-gradient-to-r from-gold-primary to-gold-dark text-black px-10 py-5 rounded-sm font-sans font-extrabold text-sm uppercase tracking-widest transition-all duration-300 hover:shadow-[0_0_30px_rgba(197,160,89,0.35)]"
          >
            <span className="relative z-10">Vamos Criar Juntos</span>
            <ArrowUpRight size={16} className="relative z-10 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            <div className="absolute inset-0 -translate-x-full group-hover:translate-x-0 bg-white transition-transform duration-300 ease-out z-0"></div>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
