import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ArrowUpRight, Film } from 'lucide-react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { label: 'Início', href: '#inicio' },
    { label: 'Sobre', href: '#sobre' },
    { label: 'Trabalhos', href: '#trabalhos' },
    { label: 'Serviços', href: '#servicos' },
    { label: 'Processo', href: '#processo' },
    { label: 'Contato', href: '#contato' },
  ];

  return (
    <nav
      id="navbar"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-black/92 backdrop-blur-md shadow-lg border-b border-white/5 py-4'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Logo PF */}
        <a href="#inicio" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-sm bg-gradient-to-br from-gold-primary to-black border border-gold-primary/30 flex items-center justify-center transition-all duration-300 group-hover:border-gold-primary">
            <span className="font-display font-black text-white text-lg tracking-tighter">PF</span>
          </div>
          <div className="flex flex-col">
            <span className="font-display font-black text-white text-lg tracking-tight uppercase leading-none">
              Pablo<span className="text-gold-primary">Filmmaker</span>
            </span>
            <span className="text-[10px] text-gray-500 uppercase tracking-widest leading-none font-mono mt-1">
              Curitiba / PR
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-8">
          <ul className="flex items-center gap-8">
            {menuItems.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  className="font-sans text-sm font-semibold text-gray-300 hover:text-gold-primary tracking-wide uppercase transition-colors relative py-2 group"
                >
                  {item.label}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gold-primary transition-all duration-300 group-hover:w-full"></span>
                </a>
              </li>
            ))}
          </ul>

          <a
            href="#contato"
            className="group relative inline-flex items-center gap-2 overflow-hidden bg-gradient-to-r from-gold-primary to-gold-dark text-black px-6 py-2.5 rounded-sm font-sans font-extrabold text-xs uppercase tracking-widest transition-all duration-300 hover:shadow-[0_0_15px_rgba(197,160,89,0.4)]"
          >
            <span className="relative z-10">Solicitar Orçamento</span>
            <ArrowUpRight size={14} className="relative z-10 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            <div className="absolute inset-0 -translate-x-full group-hover:translate-x-0 bg-white transition-transform duration-300 ease-out z-0"></div>
          </a>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          id="mobile-menu-btn"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="lg:hidden p-2 text-gray-300 hover:text-gold-primary focus:outline-none"
          aria-label="Alternar Menu"
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden w-full bg-black/98 border-b border-white/10 overflow-hidden"
          >
            <div className="px-6 py-8 flex flex-col gap-6">
              <ul className="flex flex-col gap-5">
                {menuItems.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      onClick={() => setIsMenuOpen(false)}
                      className="block font-sans font-bold text-lg text-gray-300 hover:text-gold-primary uppercase tracking-wider py-1"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
              <hr className="border-white/10" />
              <a
                href="#contato"
                onClick={() => setIsMenuOpen(false)}
                className="w-full justify-center inline-flex items-center gap-2 bg-gold-primary text-black py-4 rounded-sm font-sans font-extrabold text-sm uppercase tracking-wider transition-all duration-300 hover:bg-white"
              >
                <span>Solicitar Orçamento</span>
                <ArrowUpRight size={16} />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
