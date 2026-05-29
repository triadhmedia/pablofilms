import { motion } from 'motion/react';
import { clientLogos } from '../data';
import { Award, Film, PlayCircle, Users } from 'lucide-react';

export default function Clients() {
  return (
    <section className="py-20 bg-black border-y border-white/5 relative">
      <div className="max-w-5xl mx-auto px-6">
        <p className="text-center text-gray-500 uppercase tracking-[0.4em] text-[10px] mb-12 font-mono font-bold">
          Marcas Cobertas & Parceiros Estratégicos
        </p>

        {/* Minimalist Grid of luxury brand logs */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 md:gap-8 items-center justify-items-center">
          {clientLogos.map((client, idx) => (
            <motion.div
              key={client.name}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              whileHover={{ scale: 1.05, filter: 'grayscale(0%)' }}
              className="group w-full max-w-[150px] aspect-[5/2] bg-zinc-950 border border-white/5 flex flex-col items-center justify-center p-3 rounded-sm filter grayscale opacity-40 hover:opacity-100 hover:border-gold-primary/20 transition-all duration-300"
            >
              {/* Premium custom modern typographic logo glyph */}
              <span className="font-display font-black text-white text-base tracking-widest uppercase flex items-center gap-1 group-hover:text-gold-primary transition-colors">
                <span className="text-gold-primary text-xs font-mono">⚡</span>
                {client.initials}
              </span>
              <span className="text-[8px] font-mono tracking-widest uppercase text-gray-500 mt-1">
                {client.name}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
