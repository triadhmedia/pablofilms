import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, X, SlidersHorizontal, Eye, Maximize2, ShieldAlert } from 'lucide-react';
import { projectsData } from '../data';
import { Project } from '../types';

export default function Portfolio() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeFilter, setActiveFilter] = useState<string>('all');

  const categories = [
    { key: 'all', label: 'Todos os Projetos' },
    { key: 'Captação de Vídeo', label: 'Captação de Vídeo' },
    { key: 'Filmmaker Residente', label: 'Filmmaker Residente' },
    { key: 'Cobertura Audiovisual', label: 'Cobertura Audiovisual' },
    { key: 'Reels e Campanhas Curtas', label: 'Social Media' },
  ];

  const filteredProjects = activeFilter === 'all' 
    ? projectsData 
    : projectsData.filter(p => p.category === activeFilter);

  return (
    <section id="trabalhos" className="py-24 bg-black relative">
      {/* Light spotlight background decoration */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-5xl h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>

      <div className="max-w-5xl mx-auto px-6">
        {/* Section Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="text-left">
            <span className="font-mono text-xs uppercase tracking-[0.3em] text-gold-primary font-bold mb-3 block">
              Direção de Imagem & Audiovisual
            </span>
            <h2 className="font-display font-black text-3xl sm:text-4xl text-white uppercase tracking-tight">
              Trabalhos em <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-primary to-white">Destaque</span>
            </h2>
          </div>
          
          {/* Subtle horizontal category filter for desktop */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat.key}
                onClick={() => setActiveFilter(cat.key)}
                className={`px-4 py-2 text-xs font-mono uppercase tracking-wider rounded-sm transition-all duration-300 ${
                  activeFilter === cat.key
                    ? 'bg-gold-primary text-black font-semibold'
                    : 'bg-zinc-900 text-gray-400 border border-white/5 hover:border-white/15 hover:text-white'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Portfolio Showcase Grid */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="group relative flex flex-col bg-zinc-950 rounded-sm border border-white/5 overflow-hidden shadow-2xl"
              >
                {/* Visual Thumbnail Frame */}
                <div className="relative aspect-video w-full overflow-hidden bg-zinc-900">
                  {/* Subtle hover zoom and contrast shift */}
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-[1200ms] group-hover:scale-[1.03] group-hover:opacity-100 opacity-80"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Outer gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-black/30 opacity-70 group-hover:opacity-40 transition-opacity duration-500"></div>

                  {/* SPECIFICATION MONITAR HUD ON CARD CORNERS */}
                  <div className="absolute top-4 left-4 z-10 flex gap-2">
                    <span className="font-mono text-[9px] bg-black/70 text-gray-300 px-2.5 py-1 rounded-sm border border-white/10 uppercase tracking-widest">
                      {project.year}
                    </span>
                    <span className="font-mono text-[9px] bg-black/70 text-gold-primary px-2.5 py-1 rounded-sm border border-gold-primary/20 uppercase tracking-widest font-bold">
                      {project.duration}
                    </span>
                  </div>

                  {/* Play circle trigger button in the center */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/40 backdrop-blur-[2px]">
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setSelectedProject(project)}
                      className="w-14 h-14 bg-gold-primary text-black rounded-full flex items-center justify-center shadow-lg shadow-gold-primary/30"
                      aria-label={`Reproduzir ${project.title}`}
                    >
                      <Play size={22} fill="black" className="ml-1" />
                    </motion.button>
                  </div>
                </div>

                {/* Card description details */}
                <div className="p-6 md:p-8 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-gold-primary font-mono text-[10px] tracking-widest uppercase font-bold">
                      {project.category}
                    </span>
                    <h3 className="font-display font-extrabold text-xl text-white uppercase mt-2 group-hover:text-gold-primary transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-sm text-gray-400 mt-3 mb-6 font-light leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  {/* Bottom mechanical camera/production details specs */}
                  <div className="flex items-center justify-between border-t border-white/5 pt-5 mt-auto">
                    <span className="font-mono text-[9px] text-gray-500 tracking-wider">
                      🎥 {project.specs}
                    </span>
                    <button
                      onClick={() => setSelectedProject(project)}
                      className="flex items-center gap-1.5 font-mono text-[10px] text-white uppercase tracking-widest font-bold hover:text-gold-primary transition-colors"
                    >
                      <span>Ver Projeto</span>
                      <Maximize2 size={12} className="text-gold-primary" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* FULLSCREEN CINEMA PLAYER MODAL OVERLAY */}
        <AnimatePresence>
          {selectedProject && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4 md:p-8 backdrop-blur-md"
            >
              {/* Close backdrop trigger */}
              <div 
                className="absolute inset-0 cursor-zoom-out" 
                onClick={() => setSelectedProject(null)}
              />

              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 15 }}
                transition={{ duration: 0.4 }}
                className="relative w-full max-w-5xl aspect-video bg-black rounded-lg border border-white/10 shadow-[0_0_80px_rgba(197,160,89,0.15)] overflow-hidden z-10"
              >
                {/* Header info in the modal */}
                <div className="absolute top-0 left-0 w-full bg-gradient-to-b from-black/80 to-transparent p-4 flex justify-between items-center z-10">
                  <div className="flex flex-col">
                    <span className="font-mono text-[10px] text-gold-primary uppercase tracking-widest font-bold">
                      Exibição Cinematográfica: {selectedProject.category}
                    </span>
                    <h3 className="font-display font-black text-white text-base md:text-xl uppercase">
                      {selectedProject.title}
                    </h3>
                  </div>
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="p-2 bg-black/50 hover:bg-gold-primary hover:text-black text-gray-300 rounded-full transition-colors focus:outline-none"
                    aria-label="Concluir Exibição"
                  >
                    <X size={20} />
                  </button>
                </div>

                {/* Embed loop or player simulation container */}
                <div className="w-full h-full">
                  {selectedProject.videoUrl ? (
                    <iframe
                      src={selectedProject.videoUrl}
                      title={`${selectedProject.title} Video Showcase`}
                      className="w-full h-full border-0 absolute inset-0"
                      allow="autoplay; fullscreen; picture-in-picture"
                      allowFullScreen
                      referrerPolicy="no-referrer"
                    ></iframe>
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-zinc-950 px-6 text-center">
                      <ShieldAlert className="text-gold-primary mb-4" size={48} />
                      <p className="text-white font-display font-bold uppercase text-lg mb-2">Simulação de Reprodutor</p>
                      <p className="text-gray-400 text-sm max-w-md">Seu portfólio de vídeo integrado em alta resolução. Este placeholder simula a reprodução offline do arquivo de Pablo Filmmaker.</p>
                    </div>
                  )}
                </div>

                {/* Footer specs in the modal */}
                <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/90 via-black/70 to-transparent p-4 flex flex-col md:flex-row md:justify-between md:items-center gap-2 z-10 font-mono text-[9px] text-gray-400">
                  <span>⚙️ FILMAÇÃO: {selectedProject.specs}</span>
                  <span>⏱️ DURAÇÃO: {selectedProject.duration} | FORMAT: 4K HIGH DEPTH</span>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
