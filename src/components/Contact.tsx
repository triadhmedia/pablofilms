import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquareCode, Mail, Instagram, MessageCircle, Copy, CheckCircle, ArrowRight } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    nome: '',
    whatsapp: '',
    tipo: 'Institucional/Corporativo',
    mensagem: '',
  });

  const [copiedEmail, setCopiedEmail] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('contato@pablofilmmaker.com.br');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const phone = '5541999999999'; // Standard Curitiba phone with Brazil prefix
    const messageText = `Olá Pablo! Vim do seu portfólio e gostaria de bater um papo.\n\n*Nome:* ${formData.nome}\n*WhatsApp:* ${formData.whatsapp}\n*Projeto:* ${formData.tipo}\n*Mensagem:* ${formData.mensagem}`;
    
    const encodedText = encodeURIComponent(messageText);
    const whatsappUrl = `https://api.whatsapp.com/send?phone=${phone}&text=${encodedText}`;

    // Mark as submitted locally for UI feedback
    setFormSubmitted(true);
    
    // Open WhatsApp in a new tab safely
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="contato" className="py-24 bg-black relative">
      <div className="absolute top-[20%] left-1/2 w-[350px] h-[350px] bg-gold-primary/5 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-12 gap-16 items-start">
          {/* Left Column: Context Card */}
          <div className="lg:col-span-5">
            <span className="font-mono text-xs uppercase tracking-[0.3em] text-gold-primary font-bold mb-3 block">
              Vamos filmar o seu projeto?
            </span>
            <h2 className="font-display font-black text-3xl sm:text-4xl text-white uppercase tracking-tight mb-6">
              Pronto para tirar sua <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-primary to-white">
                ideia do papel?
              </span>
            </h2>
            <p className="text-gray-400 font-light leading-relaxed mb-10 text-base md:text-lg">
              Preencha os dados ao lado para estruturar sua proposta. O formulário gerará uma mensagem formatada diretamente para o WhatsApp do Pablo, agilizando seu orçamento.
            </p>

            {/* Core Contact List details */}
            <div className="space-y-6">
              {/* WhatsApp direct block */}
              <div className="flex items-center gap-4 bg-zinc-950 border border-white/5 p-4 rounded-sm hover:border-gold-primary/20 transition-all">
                <div className="w-12 h-12 bg-emerald-500/10 rounded-sm border border-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0">
                  <MessageCircle size={22} />
                </div>
                <div>
                  <span className="text-[10px] uppercase font-mono text-gray-500 tracking-wider">Conversa Direta</span>
                  <p className="text-white font-mono font-bold text-sm mt-0.5">(41) 99999-9999</p>
                </div>
              </div>

              {/* Email layout with copy action */}
              <div className="flex items-center justify-between gap-4 bg-zinc-950 border border-white/5 p-4 rounded-sm hover:border-gold-primary/20 transition-all group">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gold-primary/10 rounded-sm border border-gold-primary/20 flex items-center justify-center text-gold-primary shrink-0">
                    <Mail size={22} />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-mono text-gray-500 tracking-wider">E-mail Comercial</span>
                    <p className="text-white font-mono font-bold text-sm mt-0.5">contato@pablofilmmaker.com.br</p>
                  </div>
                </div>
                
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="p-2.5 rounded hover:bg-white/5 text-gray-400 hover:text-gold-primary transition-colors"
                  title="Copiar e-mail para a área de transferência"
                >
                  {copiedEmail ? <CheckCircle size={15} className="text-emerald-400" /> : <Copy size={15} />}
                </button>
              </div>

              {/* Instagram link block */}
              <a
                href="https://instagram.com/pablofilmmaker"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 bg-zinc-950 border border-white/5 p-4 rounded-sm hover:border-gold-primary/20 transition-all block group"
              >
                <div className="w-12 h-12 bg-pink-500/10 rounded-sm border border-pink-500/20 flex items-center justify-center text-pink-400 shrink-0">
                  <Instagram size={22} />
                </div>
                <div className="flex-1">
                  <span className="text-[10px] uppercase font-mono text-gray-500 tracking-wider">Portfólio diário</span>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <span className="text-white font-mono font-bold text-sm">@pablofilmmaker</span>
                    <ArrowRight size={11} className="text-gray-500 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </a>
            </div>
          </div>

          {/* Right Column: Dynamic Form Block */}
          <div className="lg:col-span-7">
            <div className="bg-zinc-950 border border-white/5 rounded-sm p-6 md:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.7)] relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1.5 h-full bg-gold-primary"></div>

              <h3 className="font-display font-bold text-xl text-white uppercase tracking-wide mb-2">
                Simulador de Proposta
              </h3>
              <p className="text-xs text-gray-500 font-mono tracking-widest uppercase mb-8">
                Fórmula de orçamento rápido
              </p>

              <form onSubmit={handleWhatsAppSubmit} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  {/* Nome */}
                  <div className="flex flex-col">
                    <label className="text-[10px] font-mono text-gray-400 uppercase tracking-widest mb-2 font-bold">
                      Seu Nome *
                    </label>
                    <input
                      required
                      type="text"
                      name="nome"
                      value={formData.nome}
                      onChange={handleInputChange}
                      placeholder="Ex: Amanda Silva"
                      className="w-full bg-black/50 border border-white/10 rounded-sm px-4 py-3.5 font-sans text-sm text-white placeholder-gray-600 focus:border-gold-primary focus:outline-none transition-colors"
                    />
                  </div>

                  {/* WhatsApp */}
                  <div className="flex flex-col">
                    <label className="text-[10px] font-mono text-gray-400 uppercase tracking-widest mb-2 font-bold">
                      Seu WhatsApp / Telefone *
                    </label>
                    <input
                      required
                      type="tel"
                      name="whatsapp"
                      value={formData.whatsapp}
                      onChange={handleInputChange}
                      placeholder="Ex: (41) 99999-9999"
                      className="w-full bg-black/50 border border-white/10 rounded-sm px-4 py-3.5 font-sans text-sm text-white placeholder-gray-600 focus:border-gold-primary focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                {/* Tipo de projeto */}
                <div className="flex flex-col">
                  <label className="text-[10px] font-mono text-gray-400 uppercase tracking-widest mb-2 font-bold">
                    Categoria do Projeto
                  </label>
                  <select
                    name="tipo"
                    value={formData.tipo}
                    onChange={handleInputChange}
                    className="w-full bg-black/50 border border-white/10 rounded-sm px-4 py-3.5 font-sans text-sm text-gray-300 focus:border-gold-primary focus:outline-none transition-colors appearance-none"
                  >
                    <option value="Institucional/Corporativo">Institucional / Corporativo</option>
                    <option value="Social Media / Reels / Shorts">Conteúdo para Redes Sociais (Reels / Shorts)</option>
                    <option value="Cobertura de Evento Presencial">Cobertura de Eventos</option>
                    <option value="Gastronomia & Bares">Gastronomia / Restaurantes / Promoções</option>
                    <option value="Making Of & Bastidores">Making Of / Cobertura de Bastidores</option>
                    <option value="Outro Formato Exclusivo">Outros Projetos Autorais / Personalizado</option>
                  </select>
                </div>

                {/* Mensagem */}
                <div className="flex flex-col">
                  <label className="text-[10px] font-mono text-gray-400 uppercase tracking-widest mb-2 font-bold">
                    Descreva o seu projeto (Roteiro, ideia ou data se houver)
                  </label>
                  <textarea
                    rows={4}
                    name="mensagem"
                    value={formData.mensagem}
                    onChange={handleInputChange}
                    placeholder="Nos conte um pouco mais sobre o vídeo que deseja criar..."
                    className="w-full bg-black/50 border border-white/10 rounded-sm px-4 py-3.5 font-sans text-sm text-white placeholder-gray-600 focus:border-gold-primary focus:outline-none transition-colors resize-none"
                  ></textarea>
                </div>

                {/* Success local toast feedback */}
                <AnimatePresence>
                  {formSubmitted && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-sm text-emerald-400 text-xs flex items-center gap-2"
                    >
                      <CheckCircle size={16} />
                      <span>Mensagem enviada com sucesso! Uma aba do WhatsApp Web foi aberta para iniciar a conversa externa com o Pablo.</span>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Submit button layout */}
                <button
                  type="submit"
                  className="w-full justify-center inline-flex items-center gap-2.5 bg-gradient-to-r from-gold-primary to-gold-dark text-black font-sans font-black uppercase text-xs tracking-widest px-8 py-4.5 rounded-sm transition-all duration-300 hover:shadow-[0_0_20px_rgba(197,160,89,0.3)]"
                >
                  <MessageCircle size={16} fill="black" />
                  <span>Enviar via WhatsApp</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
