import { motion } from 'motion/react';
import { Play, MessageCircle } from 'lucide-react';

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-[90vh] flex flex-col items-center justify-center pt-20 pb-16 overflow-hidden bg-black text-center"
    >
      {/* Cinematic ambient background glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[350px] bg-gold-primary/15 rounded-full blur-[140px] pointer-events-none animate-pulse-slow"></div>
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-amber-500/5 rounded-full blur-[160px] pointer-events-none"></div>

      {/* Grid Pattern overlay for tech precision feel */}
      <div className="absolute inset-0 bg-[radial-gradient(#111111_1px,transparent_1px)] [background-size:24px_24px] opacity-40 pointer-events-none"></div>

      <div className="max-w-4xl mx-auto px-6 w-full relative z-10 flex flex-col items-center">
        {/* Availability Badge */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/[0.03] border border-white/10 rounded-full mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-gold-primary animate-ping"></span>
          <span className="font-mono text-[9px] tracking-widest uppercase text-gold-primary font-bold">
            Disponível para projetos • Curitiba & Nacional
          </span>
        </motion.div>

        {/* Cinematic Main Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-display font-black text-4xl sm:text-5xl md:text-6xl text-white tracking-tight uppercase leading-[1.1] mb-6 max-w-3xl"
        >
          Transformando histórias em imagens <br />
          <span className="relative text-transparent bg-clip-text bg-gradient-to-r from-gold-primary via-gold-light to-white italic">
            que ficam.
          </span>
        </motion.h1>

        {/* Minimal Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-gray-400 text-sm sm:text-base md:text-lg leading-relaxed mb-10 max-w-xl font-light"
        >
          Filmmaker e videomaker em Curitiba, especializado em captação técnica premium, edição sincronizada e direção de vídeos para marcas, eventos e lifestyle.
        </motion.p>

        {/* High focus Action CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto justify-center mb-16"
        >
          <a
            href="#trabalhos"
            className="inline-flex items-center justify-center gap-2.5 bg-white text-black font-sans font-black text-xs uppercase tracking-widest px-8 py-4 rounded-sm transition-all duration-300 hover:bg-gold-primary shadow-lg hover:shadow-gold-primary/20 hover:scale-[1.01]"
          >
            <Play size={14} fill="black" className="text-black" />
            <span>Ver Portfólio</span>
          </a>
          <a
            href="#contato"
            className="inline-flex items-center justify-center gap-2.5 bg-transparent text-white border border-white/20 font-sans font-bold text-xs uppercase tracking-widest px-8 py-4 rounded-sm transition-all duration-300 hover:bg-white hover:text-black hover:border-white hover:scale-[1.01]"
          >
            <MessageCircle size={14} className="text-current" />
            <span>Falar com Pablo</span>
          </a>
        </motion.div>

        {/* Centered Camera Viewfinder / Video Mockup */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98, y: 35 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="w-full max-w-2xl relative"
        >
          {/* Framed Viewfinder Box */}
          <div className="relative w-full aspect-video rounded-lg border border-white/10 bg-zinc-950/80 p-1.5 shadow-[0_25px_60px_rgba(0,0,0,0.9)] overflow-hidden group">
            {/* Camera Viewfinder Corners HUD */}
            <div className="absolute inset-4 border border-transparent z-20 pointer-events-none font-mono text-left">
              {/* Top Left */}
              <div className="absolute top-0 left-0 w-6 h-6 border-t border-l border-white/40"></div>
              {/* Top Right */}
              <div className="absolute top-0 right-0 w-6 h-6 border-t border-r border-white/40"></div>
              {/* Bottom Left */}
              <div className="absolute bottom-0 left-0 w-6 h-6 border-b border-l border-white/40"></div>
              {/* Bottom Right */}
              <div className="absolute bottom-0 right-0 w-6 h-6 border-b border-r border-white/40"></div>

              {/* REC Dot indicator */}
              <div className="absolute top-3 left-3 flex items-center gap-1.5 px-2 py-0.5 bg-black/40 rounded">
                <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse"></span>
                <span className="text-[8px] text-white tracking-widest font-bold">REC</span>
              </div>

              {/* Timecode */}
              <div className="absolute top-3 right-3 bg-black/40 px-2 py-0.5 rounded text-[8px] text-gray-300 tracking-wider">
                00:04:12:09
              </div>

              {/* Exposure meter / Shutter details & battery */}
              <div className="absolute bottom-3 left-3 flex flex-col gap-1 text-[8px] text-gray-300/80 font-mono">
                <div className="flex gap-2">
                  <span className="bg-black/40 px-1 py-0.5 rounded">F/2.8</span>
                  <span className="bg-black/40 px-1 py-0.5 rounded">SS 1/50</span>
                  <span className="bg-black/40 px-1 py-0.5 rounded">ISO 800</span>
                </div>
                <div className="flex gap-2">
                  <span className="text-gold-primary font-bold">S-LOG3</span>
                  <span className="text-gray-400">RAW 10-BIT</span>
                </div>
              </div>

              {/* Resolution specs / Battery */}
              <div className="absolute bottom-3 right-3 flex flex-col items-end gap-1 text-[8px] text-gray-300/80 font-mono">
                <span className="bg-black/40 px-1 py-0.5 rounded">4K DCI 24p</span>
                <span className="text-emerald-500 font-bold flex items-center gap-1">
                  🔋 98%
                </span>
              </div>

              {/* Grid guide */}
              <div className="absolute inset-0 border border-white/[0.03] flex items-center justify-center opacity-60">
                <div className="absolute w-full h-[1px] bg-white/[0.03] top-1/3"></div>
                <div className="absolute w-full h-[1px] bg-white/[0.03] top-2/3"></div>
                <div className="absolute h-full w-[1px] bg-white/[0.03] left-1/3"></div>
                <div className="absolute h-full w-[1px] bg-white/[0.03] left-2/3"></div>
              </div>
            </div>

            {/* Inner visual content */}
            <div className="relative w-full h-full rounded-[4px] overflow-hidden bg-black/50">
              <img
                src="https://images.unsplash.com/photo-1542382257-201b72a2143e?q=80&w=1200&auto=format&fit=crop"
                alt="Filmmaker in action"
                className="w-full h-full object-cover opacity-80 group-hover:scale-[1.03] transition-transform duration-[4000s] ease-linear"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/35 pointer-events-none"></div>

              {/* Cinematic Flare effect */}
              <div className="absolute top-1/3 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent blur-[1px] opacity-60 pointer-events-none"></div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Animated scroll down visual */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex flex-col items-center pointer-events-none mt-8">
        <span className="text-[9px] text-gray-600 uppercase tracking-[0.25em] mb-2 font-mono">
          Rolar para Explorar
        </span>
        <div className="w-4 h-7 rounded-full border border-white/10 p-0.5">
          <motion.div
            animate={{
              y: [0, 8, 0],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="w-1 h-1 bg-gold-primary rounded-full mx-auto"
          />
        </div>
      </div>
    </section>
  );
}
