import { AppleCategorySlug, AppleProductItem, PageRoute } from '../types';

export interface CategoryMeta {
  slug: AppleCategorySlug;
  route: PageRoute;
  title: string;
  headline: string;
  subtitle: string;
  description: string;
  accentColor: 'red' | 'gold' | 'navy';
}

export const APPLE_CATEGORIES: CategoryMeta[] = [
  {
    slug: 'iphones',
    route: 'categoria-iphones',
    title: 'iPhones',
    headline: 'Toda a linha do iPhone',
    subtitle: 'Encontre o modelo ideal para você.',
    description:
      'Aparelhos novos lacrados com garantia Apple e seminovos criteriosamente selecionados com garantia e suporte dedicado da equipe JMW PLACE.',
    accentColor: 'red',
  },
  {
    slug: 'ipads',
    route: 'categoria-ipads',
    title: 'iPads',
    headline: 'Linha Completa iPad',
    subtitle: 'Tecnologia, desempenho, qualidade, design e produtividade em qualquer lugar.',
    description:
      'Do ultrafino iPad Pro com chip série M ao versátil iPad Air e iPad de entrada — telas brilhantes para criar, estudar, trabalhar e apresentar com fluidez.',
    accentColor: 'gold',
  },
  {
    slug: 'macbooks',
    route: 'categoria-macbooks',
    title: 'MacBooks',
    headline: 'MacBook Air e MacBook Pro',
    subtitle: 'Potência silenciosa, acabamento impecável e bateria para o dia inteiro.',
    description:
      'Desempenho extraordinário com Apple Silicon, telas Liquid Retina de altíssima fidelidade de cores e construção em alumínio unibody para máxima produtividade.',
    accentColor: 'navy',
  },
  {
    slug: 'watch',
    route: 'categoria-watch',
    title: 'Apple Watch',
    headline: 'Linha Apple Watch',
    subtitle: 'Saúde, conectividade e engenharia de precisão no seu pulso.',
    description:
      'Acompanhe treinos, métricas avançadas de bem-estar e notificações essenciais em caixas de titânio ou alumínio com integração imediata ao seu iPhone.',
    accentColor: 'gold',
  },
  {
    slug: 'airpods',
    route: 'categoria-airpods',
    title: 'AirPods',
    headline: 'Linha AirPods',
    subtitle: 'Áudio Espacial, Cancelamento Ativo de Ruído e conexão mágica.',
    description:
      'Fones sem fio originais Apple com pareamento instantâneo, qualidade acústica cristalina em chamadas e imersão sonora incomparável.',
    accentColor: 'gold',
  },
];

export const APPLE_CATALOG: AppleProductItem[] = [
  // iPhones
  {
    id: 'iphone-16-pro-max',
    category: 'iphones',
    name: 'iPhone 16 Pro & 16 Pro Max',
    tagline: 'Estrutura em Titânio Grau 5, Controle da Câmera e chip A18 Pro.',
    conditionNote: 'Consulte unidades lacradas e pronta-entrega',
    capacities: ['128 GB', '256 GB', '512 GB', '1 TB'],
    finishes: ['Titânio Deserto', 'Titânio Natural', 'Titânio Preto', 'Titânio Branco'],
    highlights: [
      'Sistema de câmera Pro Fusion de 48 MP com gravação 4K Dolby Vision',
      'Tela Super Retina XDR com ProMotion 120 Hz e bordas ultrafinas',
      'Bateria de longa duração e conector USB-C de alta velocidade',
    ],
    visualVariant: 'iphone-pro-max',
  },
  {
    id: 'iphone-16',
    category: 'iphones',
    name: 'iPhone 16 & iPhone 16 Plus',
    tagline: 'Chip A18, Botão de Ação, Controle da Câmera e cores vibrantes.',
    conditionNote: 'Novos lacrados com garantia Apple',
    capacities: ['128 GB', '256 GB', '512 GB'],
    finishes: ['Ultramarino', 'Verde-acinzentado', 'Rosa', 'Branco', 'Preto'],
    highlights: [
      'Câmera Fusion de 48 MP com teleobjetiva de qualidade óptica 2x',
      'Vidro traseiro colorido por infusão e proteção Ceramic Shield',
      'Dynamic Island para alertas e Atividades ao Vivo em tempo real',
    ],
    visualVariant: 'iphone-standard',
  },
  {
    id: 'iphone-15-pro',
    category: 'iphones',
    name: 'Linha iPhone 15 & 15 Pro',
    tagline: 'Equilíbrio extraordinário entre performance Pro, câmeras 48 MP e USB-C.',
    conditionNote: 'Novos e seminovos selecionados com garantia',
    capacities: ['128 GB', '256 GB', '512 GB'],
    finishes: ['Titânio Natural', 'Titânio Azul', 'Preto', 'Azul', 'Verde', 'Rosa'],
    highlights: [
      'Dynamic Island e tela Super Retina XDR de altíssimo brilho externo',
      'Câmera grande-angular de 48 MP para retratos ricos em detalhes',
      ' Revisados ou lacrados com acompanhamento completo da equipe JMW PLACE',
    ],
    visualVariant: 'iphone-pro',
  },
  {
    id: 'iphone-14-13',
    category: 'iphones',
    name: 'iPhone 14 & iPhone 13',
    tagline: 'Excelente relação custo-benefício com toda a confiabilidade do ecossistema iOS.',
    conditionNote: 'Novos lacrados e seminovos revisados com garantia',
    capacities: ['128 GB', '256 GB'],
    finishes: ['Meia-noite', 'Estelar', 'Azul', 'Rosa', 'Verde Alpino'],
    highlights: [
      'Sistema avançado de câmera dupla com Modo Cinema e Modo Ação',
      'Tela OLED Super Retina XDR nítida e proteção Ceramic Shield',
      'Ótima opção para quem busca qualidade Apple com atendimento transparente',
    ],
    visualVariant: 'iphone-classic',
  },

  // iPads
  {
    id: 'ipad-pro-m4',
    category: 'ipads',
    name: 'iPad Pro (Chip M4)',
    tagline: 'O produto Apple mais fino já criado, com tela Ultra Retina XDR OLED em tandem.',
    conditionNote: 'Sob consulta de tela (11" e 13") e conectividade',
    capacities: ['256 GB', '512 GB', '1 TB', '2 TB'],
    finishes: ['Preto-espacial', 'Prateado'],
    highlights: [
      'Chip Apple M4 para renderização 3D, edição 4K e fluxos profissionais',
      'Compatível com Apple Pencil Pro e Magic Keyboard em alumínio',
      'Design ultrafino e leve para máxima produtividade em mobilidade',
    ],
    visualVariant: 'ipad-pro',
  },
  {
    id: 'ipad-air-m2',
    category: 'ipads',
    name: 'iPad Air (11" e 13")',
    tagline: 'Velocidade da série M em dois tamanhos versáteis para trabalho e estudo.',
    conditionNote: 'Consulte cores e capacidades disponíveis',
    capacities: ['128 GB', '256 GB', '512 GB'],
    finishes: ['Cinza-espacial', 'Estelar', 'Azul', 'Roxo'],
    highlights: [
      'Tela Liquid Retina com revestimento antirreflexo e True Tone',
      'Câmera frontal horizontal de 12 MP com Palco Central para videochamadas',
      'Multitarefa fluida com Stage Manager e suporte ao Apple Pencil Pro',
    ],
    visualVariant: 'ipad-air',
  },
  {
    id: 'ipad-10-mini',
    category: 'ipads',
    name: 'iPad (10ª Geração) & iPad mini',
    tagline: 'Design tela toda colorido ou portabilidade compacta que cabe em uma mão.',
    conditionNote: 'Aparelhos originais com garantia',
    capacities: ['64 GB', '128 GB', '256 GB'],
    finishes: ['Prateado', 'Azul', 'Rosa', 'Amarelo', 'Cinza-espacial'],
    highlights: [
      'Ideal para leitura, anotações acadêmicas, reuniões e entretenimento',
      'Touch ID integrado ao botão superior e conexão USB-C rápida',
      'Bateria projetada para acompanhar sua rotina do início ao fim do dia',
    ],
    visualVariant: 'ipad-standard',
  },

  // MacBooks
  {
    id: 'macbook-pro',
    category: 'macbooks',
    name: 'MacBook Pro 14" & 16"',
    tagline: 'Arquitetura Apple Silicon Pro/Max para engenharia de software, vídeo e design.',
    conditionNote: 'Consulte configurações de memória unificada e SSD',
    capacities: ['512 GB SSD', '1 TB SSD', '2 TB SSD'],
    finishes: ['Preto-espacial', 'Prateado'],
    highlights: [
      'Tela Liquid Retina XDR com ProMotion 120 Hz e contraste extremo',
      'Portas HDMI, leitor SDXC, MagSafe 3 e múltiplas portas Thunderbolt',
      'Sistema térmico silencioso e autonomia líder na categoria profissional',
    ],
    visualVariant: 'macbook-pro',
  },
  {
    id: 'macbook-air',
    category: 'macbooks',
    name: 'MacBook Air 13" & 15"',
    tagline: 'Ultrafino, silencioso sem ventoinha e surpreendentemente veloz.',
    conditionNote: 'Consulte opções com chip M2 e M3',
    capacities: ['256 GB SSD', '512 GB SSD'],
    finishes: ['Meia-noite', 'Estelar', 'Cinza-espacial', 'Prateado'],
    highlights: [
      'Até 18 horas de bateria em chassi sólido de alumínio com 1,1 cm de espessura',
      'Tela Liquid Retina brilhante com suporte a 1 bilhão de cores',
      'Câmera FaceTime HD 1080p, MagSafe 3 e áudio espacial com 4 ou 6 alto-falantes',
    ],
    visualVariant: 'macbook-air',
  },

  // Apple Watch
  {
    id: 'apple-watch-ultra-2',
    category: 'watch',
    name: 'Apple Watch Ultra 2',
    tagline: 'Caixa robusta de titânio de 49 mm, GPS de dupla frequência e tela ultrabrilhante.',
    conditionNote: 'Consulte pulseiras Alpine, Trail e Ocean',
    capacities: ['49 mm GPS + Cellular'],
    finishes: ['Titânio Natural', 'Titânio Preto'],
    highlights: [
      'Cristal de safira frontal plano e Botão de Ação personalizável',
      'Resistência à água de 100 metros e autonomia estendida para esportes',
      'Métricas avançadas de corrida, ciclismo, trilha e mergulho recreativo',
    ],
    visualVariant: 'watch-ultra',
  },
  {
    id: 'apple-watch-series-10-se',
    category: 'watch',
    name: 'Apple Watch Series 10 & Watch SE',
    tagline: 'Design mais fino e tela ampla OLED para saúde, notificações e rotina ativa.',
    conditionNote: 'Consulte tamanhos de caixa e acabamentos',
    capacities: ['40 mm / 42 mm', '44 mm / 46 mm'],
    finishes: ['Preto Brilhante', 'Ouro Rosa', 'Prateado', 'Estelar', 'Meia-noite'],
    highlights: [
      'Monitoramento inteligente de batimentos, sono e metas diárias de movimento',
      'Detecção de Queda, Detecção de Acidente e SOS de Emergência',
      'Recarga rápida para uso contínuo durante o dia e monitoramento noturno',
    ],
    visualVariant: 'watch-series',
  },

  // AirPods
  {
    id: 'airpods-pro-2',
    category: 'airpods',
    name: 'AirPods Pro 2 & AirPods 4',
    tagline: 'Cancelamento Ativo de Ruído inteligente, Modo Ambiente Adaptável e estojo USB-C.',
    conditionNote: 'Originais lacrados com garantia Apple',
    capacities: ['USB-C / MagSafe'],
    finishes: ['Branco Clássico Apple'],
    highlights: [
      'Chip H2 para graves profundos, agudos nítidos e Isolamento de Voz em ligações',
      'Áudio Espacial Personalizado com rastreamento dinâmico da cabeça',
      'Resistência a poeira, suor e água para treinos e deslocamentos diários',
    ],
    visualVariant: 'airpods-pro',
  },
  {
    id: 'airpods-max',
    category: 'airpods',
    name: 'AirPods Max (USB-C)',
    tagline: 'Experiência over-ear de alta-fidelidade em alumínio anodizado e malha respirável.',
    conditionNote: 'Sob consulta de disponibilidade de cores',
    capacities: ['USB-C com Smart Case'],
    finishes: ['Meia-noite', 'Estelar', 'Azul', 'Roxo', 'Laranja'],
    highlights: [
      'Driver dinâmico projetado pela Apple para distorção ultrabaixa em toda a faixa sonora',
      'Cancelamento Ativo de Ruído de nível profissional e Digital Crown precisa',
      'Espuma viscoelástica acústica para conforto prolongado',
    ],
    visualVariant: 'airpods-max',
  },
];

export const PILLARS_IPAD_MACBOOK = [
  {
    index: '01',
    title: 'Tecnologia',
    description:
      'Arquitetura Apple Silicon com CPU, GPU e Neural Engine integrados para eficiência energética e resposta instantânea.',
  },
  {
    index: '02',
    title: 'Desempenho',
    description:
      'Multitarefa fluida em softwares exigentes, edição de vídeo em alta resolução, planilhas extensas e projetos criativos.',
  },
  {
    index: '03',
    title: 'Qualidade',
    description:
      'Telas Retina calibradas de fábrica, áudio imersivo, câmeras nítidas e durabilidade reconhecida mundialmente.',
  },
  {
    index: '04',
    title: 'Design',
    description:
      'Construção monobloco em alumínio reciclado, perfil ultrafino, leveza exemplar e acabamento de precisão.',
  },
  {
    index: '05',
    title: 'Produtividade',
    description:
      'Integração nativa com seu iPhone via AirDrop, Área de Transferência Universal, Handoff e iCloud.',
  },
];
