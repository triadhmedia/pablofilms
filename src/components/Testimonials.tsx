import { motion } from 'motion/react';
import { Quote, Star } from 'lucide-react';
import { testimonialsData } from '../data';

export default function Testimonials() {
  return (
    <section className="py-24 bg-zinc-950 relative overflow-hidden">
      {/* Decorative linear light bar */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/5 to-transparent"></div>

      <div className="max-w-5xl mx-auto px-6">
        {/* Title */}
        <div className="text-center mb-16">
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-gold-primary font-bold mb-3 block">
            Testemunhos Reais
          </span>
          <h2 className="font-display font-black text-3xl sm:text-4xl text-white uppercase tracking-tight mb-4">
            Opinião de <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-primary to-white">Quem Confia</span>
          </h2>
          <div className="w-12 h-1 bg-gold-primary mx-auto mb-6"></div>
          <p className="text-sm md:text-base text-gray-400 max-w-xl mx-auto font-light leading-relaxed">
            Parcerias sólidas baseadas em compromisso, pontualidade e excelência em direção de fotografia.
          </p>
        </div>

        {/* Testimonials grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonialsData.map((t, idx) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="p-8 bg-black rounded-sm border border-white/5 relative flex flex-col justify-between hover:border-gold-primary/20 transition-all duration-300"
            >
              {/* Top Row: quote mark and stars rating */}
              <div className="flex justify-between items-center mb-6">
                <Quote className="text-gold-primary/30" size={32} />
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={11} fill="#c5a059" className="text-gold-primary" />
                  ))}
                </div>
              </div>

              {/* Quote Comment */}
              <p className="text-gray-300 text-sm md:text-base italic font-light leading-relaxed mb-8 flex-1">
                "{t.comment}"
              </p>

              {/* Author Info */}
              <div className="flex items-center gap-4 mt-auto border-t border-white/5 pt-4">
                <div className="w-10 h-10 rounded-sm bg-zinc-900 border border-white/10 flex items-center justify-center font-display font-black text-xs text-gold-primary">
                  {t.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <h4 className="font-display font-bold text-white text-sm">
                    {t.name}
                  </h4>
                  <p className="text-[10px] uppercase font-mono text-gray-500 tracking-wider">
                    {t.role} • <span className="text-gold-primary/80">{t.company}</span>
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
