import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Clients from './components/Clients';
import Portfolio from './components/Portfolio';
import Services from './components/Services';
import ImpactBanner from './components/ImpactBanner';
import Process from './components/Process';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="bg-[#050505] text-gray-200 min-h-screen font-sans selection:bg-gold-primary selection:text-black">
      {/* 1. Fixed Header (h-20) */}
      <Header />

      {/* Main layout container with centralized focus */}
      <div className="relative w-full flex flex-col pt-20">
        <main className="flex-1 w-full relative z-10 transition-all duration-300">
          {/* 2. Hero Section */}
          <Hero />

          {/* 3. Sobre Pablo */}
          <About />

          {/* 5. Clientes e marcas atendidas */}
          <Clients />

          {/* 4. Trabalhos em destaque */}
          <Portfolio />

          {/* 6. Serviços */}
          <Services />

          {/* 7. Seção de impacto */}
          <ImpactBanner />

          {/* 8. Processo de trabalho */}
          <Process />

          {/* 9. Depoimentos */}
          <Testimonials />

          {/* 10. Contato (Simulador de orçamento) */}
          <Contact />

          {/* 11. Footer */}
          <Footer />
        </main>
      </div>
    </div>
  );
}

