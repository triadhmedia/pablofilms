import { Project, Service, Testimonial, ProcessStep } from './types';

export const projectsData: Project[] = [
  {
    id: 'amazonas-plus',
    title: 'Amazonas+',
    category: 'Captação de Vídeo',
    description: 'Produção técnica de alta fidelidade e captação de imagens aéreas e terrestres, trazendo narrativas que destacam a sustentabilidade e a riqueza da região.',
    image: 'https://images.unsplash.com/photo-1542382257-201b72a2143e?q=80&w=1200&auto=format&fit=crop',
    videoUrl: 'https://player.vimeo.com/video/505229817?api=1&background=1&mute=1&loop=1', // Placeholder Vimeo loop
    year: '2025',
    duration: '2m 15s',
    specs: 'Sony FX3 | Master Anamorphic | 4K HDR'
  },
  {
    id: 'casa-grande',
    title: 'Casa Grande Curitiba',
    category: 'Filmmaker Residente',
    description: 'Filmmaker residente oficial da Casa Grande, cuidando do desenvolvimento contínuo de conteúdo de marca, bastidores, cobertura de eventos de música eletrônica, gastronomia e lifestyle urbano.',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1200&auto=format&fit=crop',
    videoUrl: 'https://player.vimeo.com/video/343852174?api=1&background=1&mute=1&loop=1',
    year: '2026',
    duration: '1m 00s',
    specs: 'Sony A7SIII | DJI RS3 Pro | S-Log3 10-bit'
  },
  {
    id: 'eventos-corporativos',
    title: 'Conexão Corporativa',
    category: 'Cobertura Audiovisual',
    description: 'Documentação premium de painéis de debate, conferências de grande escala e entrevistas com executivos de elite. Foco em dinamismo cinematográfico e áudio perfeitamente limpo.',
    image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=1200&auto=format&fit=crop',
    videoUrl: 'https://player.vimeo.com/video/90264102?api=1&background=1&mute=1&loop=1',
    year: '2025',
    duration: '3m 40s',
    specs: 'RED Komodo 6K | Sigma Cine Prime | Sachtler Flowtech'
  },
  {
    id: 'social-media-growth',
    title: 'Campanha Social Media',
    category: 'Reels e Campanhas Curtas',
    description: 'Série de micro-narrativas verticais e transições rítmicas com foco em engajamento. Criadas sob medida para prender a atenção nos primeiros 3 segundos e otimizar conversão social.',
    image: 'https://images.unsplash.com/photo-1622737133809-d95047b9e673?q=80&w=1200&auto=format&fit=crop',
    videoUrl: 'https://player.vimeo.com/video/511149721?api=1&background=1&mute=1&loop=1',
    year: '2026',
    duration: '0m 30s',
    specs: 'Sony FX3 | DJI Mavic 3 Pro | 9:16 Vertical Format'
  }
];

export const servicesData: Service[] = [
  {
    id: 'captacao',
    title: 'Captação de Vídeo',
    description: 'Gravações em 4K e 6K com câmeras de padrão cinematográfico (Sony FX3 / RED) e iluminação profissional de bastidor, garantindo textura de cinema para qualquer projeto.',
    iconName: 'Video'
  },
  {
    id: 'edicao',
    title: 'Edição & Color Grading',
    description: 'Montagem rítmica, sound design robusto e correção de cor profissional (Color Grading em DaVinci Resolve) para conferir identidade estética marcante aos vídeos.',
    iconName: 'Film'
  },
  {
    id: 'social-media',
    title: 'Conteúdo para Redes Sociais',
    description: 'Produção rápida e estratégica de Reels, Shorts e TikToks verticais, unindo ganchos de atenção refinados, ritmo ágil e alta qualidade de imagem.',
    iconName: 'Smartphone'
  },
  {
    id: 'eventos',
    title: 'Cobertura de Eventos',
    description: 'Registro dinâmico de conferências comerciais, casamentos memoráveis, concertos e festivais de grande escala, capturando a energia real de cada momento.',
    iconName: 'Users'
  },
  {
    id: 'institucionais',
    title: 'Vídeos Institucionais',
    description: 'Tradução do propósito, cultura e infraestrutura de empresas em documentários corporativos cinematográficos com narrativa memorável e de alta credibilidade.',
    iconName: 'Building2'
  },
  {
    id: 'making-of',
    title: 'Making Of & Bastidores',
    description: 'Documentação primorosa de produções de moda, publicidades, ensaios fotográficos e preparação de marcas, enriquecendo o storytelling secundário da empresa.',
    iconName: 'Camera'
  }
];

export const processSteps: ProcessStep[] = [
  {
    number: '01',
    title: 'Briefing & Alinhamento',
    description: 'Entendimento profundo do seu projeto, metas e tom de voz da marca.',
    details: 'Uma conversa inicial para definir os objetivos comerciais, o público-alvo e o canal de veiculação do vídeo.'
  },
  {
    number: '02',
    title: 'Roteiro e Direção',
    description: 'Criação da estrutura narrativa, seleção de referências estéticas e decupagem.',
    details: 'Desenvolvemos o roteiro detalhado, cronograma de filmagem, storyboards ou moodboards visuais refinados antes de ir a campo.'
  },
  {
    number: '03',
    title: 'Produção & Captação',
    description: 'O dia da decolagem: captação premium com equipamentos cinematográficos.',
    details: 'Pablo comanda pessoalmente a câmera e direção de luz no set, com áudio nítido isolado e operação de drones se aplicável.'
  },
  {
    number: '04',
    title: 'Pós-Produção & Entrega',
    description: 'Montagem, Sound Design imersivo, gradação de cor e finalização de impacto.',
    details: 'Etapa onde o vídeo ganha ritmo. Correção de cor e efeitos sonoros que conferem textura profissional e entrega em alta definição.'
  }
];

export const testimonialsData: Testimonial[] = [
  {
    id: '1',
    name: 'Roberto D\'Angelo',
    role: 'Diretor de Marketing',
    company: 'Amazonas+ Rural',
    comment: 'A entrega superou todas as nossas expectativas. O olhar artístico e o comprometimento do Pablo trouxeram outro nível de sofisticação para o nosso conteúdo institucional.'
  },
  {
    id: '2',
    name: 'Amanda Brandão',
    role: 'Gerente Geral',
    company: 'Casa Grande Curitiba',
    comment: 'Além da alta qualidade da imagem técnica, ele entende perfeitamente o ritmo que as redes sociais exigem e a vivacidade dos bastidores. Super profissional!'
  },
  {
    id: '3',
    name: 'Fabrício Vasconcelos',
    role: 'Fundador',
    company: 'FV Consultoria',
    comment: 'Extremamente responsável, pontual e criativo. No set ele conduz tudo de forma tranquila e o resultado na montagem final ficou simplesmente sensacional.'
  }
];

export const clientLogos = [
  { name: 'Amazonas+', initials: 'AM+' },
  { name: 'Casa Grande', initials: 'CG' },
  { name: 'Local Brands', initials: 'LB' },
  { name: 'Eventos PR', initials: 'EPR' },
  { name: 'Curitiba Gastro', initials: 'CGT' },
  { name: 'Studio Premium', initials: 'SP' }
];
