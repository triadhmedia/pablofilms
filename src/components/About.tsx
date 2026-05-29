import { motion } from 'motion/react';
import { Camera, Compass, Award, ShieldCheck, Heart } from 'lucide-react';

export default function About() {
  const stats = [
    { label: 'Projetos Entregues', value: '150+' },
    { label: 'Anos de Experiência', value: '6+' },
    { label: 'Marcas Atendidas', value: '45+' },
    { label: 'Clientes Satisfeitos', value: '100%' },
  ];

  return (
    <section id="sobre" className="py-24 relative overflow-hidden bg-zinc-950">
      {/* Background flare blur */}
      <div className="absolute top-1/2 right-0 w-[300px] h-[300px] bg-gold-primary/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-12 gap-16 items-center">
          {/* Portrait Column */}
          <div className="lg:col-span-5 relative flex justify-center">
            {/* Elegant framing design */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative w-full max-w-sm aspect-[3/4]"
            >
              <div className="absolute -top-3 -left-3 w-16 h-16 border-t-2 border-l-2 border-gold-primary"></div>
              <div className="absolute -bottom-3 -right-3 w-16 h-16 border-b-2 border-r-2 border-gold-primary"></div>
              
              {/* Backglow layer */}
              <div className="absolute inset-0 bg-gradient-to-br from-gold-primary/10 to-transparent rounded-sm transform translate-x-1.5 translate-y-1.5 -z-10"></div>
              
              <div className="w-full h-full bg-zinc-900 border border-white/10 rounded-sm overflow-hidden relative group">
                <img
                  src="https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?q=80&w=1200&auto=format&fit=crop"
                  alt="Pablo Filmmaker Close Profile"
                  className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                {/* Viewfinder overlay detail on the portrait */}
                <div className="absolute bottom-4 left-4 bg-black/80 px-3 py-1 border border-white/10 rounded font-mono text-[9px] text-gray-400">
                  DIR. PABLO
                </div>
              </div>
            </motion.div>
          </div>

          {/* Biography Column */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="font-mono text-xs uppercase tracking-[0.3em] text-gold-primary font-bold mb-3 block">
                O Profissional por Trás da Lente
              </span>
              <h2 className="font-display font-black text-3xl sm:text-4xl text-white uppercase tracking-tight mb-6">
                Histórias reais merecem <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-primary to-white">
                  estética cinematográfica.
                </span>
              </h2>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="space-y-6 text-gray-300 font-light text-base md:text-lg leading-relaxed"
            >
              <p>
                Pablo é filmmaker e videomaker em Curitiba, atuando na criação de vídeos com estética cinematográfica, ritmo moderno e olhar estratégico para marcas, eventos e projetos comerciais.
              </p>
              <p>
                Seu trabalho une captação técnica de ponta, direção de imagem engajadora, edição sincronizada e sensibilidade narrativa para transformar ideias em vídeos marcantes que comunicam de forma inovadora e fixam a mensagem na mente do espectador.
              </p>
            </motion.div>

            {/* Quality/Value bullet blocks */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="grid sm:grid-cols-2 gap-4 mt-8"
            >
              <div className="flex gap-3 bg-white/[0.02] border border-white/5 p-4 rounded-sm">
                <Camera className="text-gold-primary shrink-0" size={24} />
                <div>
                  <h4 className="font-display font-bold text-white text-sm uppercase">Equipamento de Cinema</h4>
                  <p className="text-xs text-gray-400 mt-1">Câmeras FX3/RED e lentes com alto rango dinâmico.</p>
                </div>
              </div>
              <div className="flex gap-3 bg-white/[0.02] border border-white/5 p-4 rounded-sm">
                <Compass className="text-gold-primary shrink-0" size={24} />
                <div>
                  <h4 className="font-display font-bold text-white text-sm uppercase">Roteiro & Decupagem</h4>
                  <p className="text-xs text-gray-400 mt-1">Sua mensagem planejada de forma sequencial e narrativa.</p>
                </div>
              </div>
            </motion.div>

            {/* Quick stats counter */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8 border-t border-white/10 pt-8"
            >
              {stats.map((stat, idx) => (
                <div key={idx} className="text-center sm:text-left">
                  <div className="font-display font-black text-2xl sm:text-3xl text-gold-primary leading-none">
                    {stat.value}
                  </div>
                  <div className="text-[10px] uppercase font-mono text-gray-400 tracking-wider mt-2">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
