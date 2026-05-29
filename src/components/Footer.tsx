import { Film, Instagram, Mail, MessageCircle, ArrowUp } from 'lucide-react';

export default function Footer() {
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-black border-t border-white/5 py-16 relative">
      <div className="max-w-5xl mx-auto px-6">
        <div className="grid md:grid-cols-12 gap-12 mb-12 items-start">
          {/* Logo brand and subtitle column */}
          <div className="md:col-span-5 flex flex-col items-start">
            <a href="#inicio" className="flex items-center gap-3 group mb-4">
              <div className="w-9 h-9 rounded-sm bg-gold-primary flex items-center justify-center">
                <span className="font-display font-black text-black text-base tracking-tighter">PF</span>
              </div>
              <span className="font-display font-black text-white text-lg tracking-tight uppercase leading-none">
                Pablo<span className="text-gold-primary">Filmmaker</span>
              </span>
            </a>
            
            <p className="text-sm text-gray-500 font-light leading-relaxed max-w-sm">
              Pablo Filmmaker | Produção audiovisual em Curitiba. Estética cinematográfica refinada, narrativa estratégica e técnica premium para marcar sua história.
            </p>
          </div>

          {/* Quick links navigation columns */}
          <div className="md:col-span-4 flex flex-col md:items-center">
            <div className="flex flex-col gap-4">
              <h4 className="font-mono text-[10px] text-gold-primary uppercase tracking-widest font-black">
                Navegação Rápida
              </h4>
              <ul className="grid grid-cols-2 gap-y-2.5 gap-x-8 text-sm font-medium font-sans">
                <li>
                  <a href="#inicio" className="text-gray-400 hover:text-white transition-colors">Início</a>
                </li>
                <li>
                  <a href="#sobre" className="text-gray-400 hover:text-white transition-colors">Sobre Mim</a>
                </li>
                <li>
                  <a href="#trabalhos" className="text-gray-400 hover:text-white transition-colors">Portfólio</a>
                </li>
                <li>
                  <a href="#servicos" className="text-gray-400 hover:text-white transition-colors">Serviços</a>
                </li>
                <li>
                  <a href="#processo" className="text-gray-400 hover:text-white transition-colors">Processo</a>
                </li>
                <li>
                  <a href="#contato" className="text-gray-400 hover:text-white transition-colors">Contato</a>
                </li>
              </ul>
            </div>
          </div>

          {/* Social connections column */}
          <div className="md:col-span-3 flex flex-col md:items-end">
            <div className="flex flex-col gap-4 items-start md:items-end">
              <h4 className="font-mono text-[10px] text-gold-primary uppercase tracking-widest font-black">
                Canais de Conexão
              </h4>
              <div className="flex gap-4">
                <a
                  href="https://instagram.com/pablofilmmaker"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-zinc-950 border border-white/5 rounded-sm flex items-center justify-center text-gray-400 hover:text-gold-primary hover:border-gold-primary/30 transition-all"
                  aria-label="Instagram de Pablo"
                >
                  <Instagram size={18} />
                </a>
                <a
                  href="mailto:contato@pablofilmmaker.com.br"
                  className="w-10 h-10 bg-zinc-950 border border-white/5 rounded-sm flex items-center justify-center text-gray-400 hover:text-gold-primary hover:border-gold-primary/30 transition-all"
                  aria-label="Enviar Email Comercial"
                >
                  <Mail size={18} />
                </a>
                <a
                  href="https://api.whatsapp.com/send?phone=5541999999999"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-zinc-950 border border-white/5 rounded-sm flex items-center justify-center text-gray-400 hover:text-gold-primary hover:border-gold-primary/30 transition-all"
                  aria-label="Chamar no WhatsApp"
                >
                  <MessageCircle size={18} />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Lower row details */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-xs text-gray-600 font-mono">
          <span>
            © {new Date().getFullYear()} PABLO FILMMAKER. TODOS OS DIREITOS RESERVADOS.
          </span>
          <div className="flex gap-6">
            <span className="uppercase tracking-widest text-[9px]">CURITIBA / PR</span>
            <button
              onClick={handleScrollToTop}
              className="flex items-center gap-1 hover:text-gold-primary transition-colors text-[9px] uppercase tracking-widest font-bold"
            >
              <span>Voltar ao topo</span>
              <ArrowUp size={10} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
