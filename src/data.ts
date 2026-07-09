export interface Project {
  id: string;
  title: string;
  category: string;
  headline: string;
  byline: string;
  date: string;
  description: string;
  tags: string[];
  image: string;
  link?: string;
}

export interface PhotoAsset {
  id: number;
  title: string;
  description: string;
  imageUrl: string;
  category: "clark" | "flash" | "green-arrow";
}

export const photosData: PhotoAsset[] = [
  {
    id: 1,
    title: "A Revelação do S",
    description: "Clark Kent abre sua camisa social revelando o brasão da Casa de El no peito com o globo dourado do Planeta Diário ao fundo.",
    imageUrl: "https://static.wikia.nocookie.net/smallville/images/5/5e/Clarkfinale.jpg/revision/latest?cb=20110515175949",
    category: "clark"
  },
  {
    id: 2,
    title: "O Destino Começa Agora",
    description: "Clark Kent de pé sobre o gigantesco brasão reflexivo de aço da Casa de El na temporada final.",
    imageUrl: "https://static.wikia.nocookie.net/smallville/images/5/5a/Smallville-Season-10-Poster.jpg/revision/latest?cb=20111105001332",
    category: "clark"
  },
  {
    id: 3,
    title: "Olhar do Destino",
    description: "Close-up dos olhos de Clark Kent refletindo o brasão vermelho e amarelo do Superman, simbolizando o peso do seu futuro.",
    imageUrl: "https://static.wikia.nocookie.net/smallville/images/f/f5/S10-DVD.jpg/revision/latest?cb=20120115160840",
    category: "clark"
  },
  {
    id: 4,
    title: "O Protetor de Metrópolis",
    description: "Clark Kent com seu casaco escuro imponente diante do enorme escudo vermelho do Superman brilhando como um sol.",
    imageUrl: "https://static.wikia.nocookie.net/smallville/images/a/ab/Clark_Season_9.jpg/revision/latest?cb=20100910165910",
    category: "clark"
  },
  {
    id: 5,
    title: "O Começo de Tudo",
    description: "A clássica foto promocional em preto e branco com o marcante logotipo de Smallville em vermelho e o jovem herói de guarda.",
    imageUrl: "https://static.wikia.nocookie.net/smallville/images/3/30/SmallvillePromo01.jpg/revision/latest",
    category: "clark"
  },
  {
    id: 6,
    title: "O Dilema do Velocista",
    description: "Clark Kent correndo em super velocidade vestindo vermelho, com sua contraparte lendária em traje azul e capa vermelha pairando.",
    imageUrl: "https://static.wikia.nocookie.net/smallville/images/d/df/Clark_and_Superman.jpg/revision/latest",
    category: "clark"
  },
  {
    id: 7,
    title: "Mais Rápido que uma Bala",
    description: "Clark Kent interceptando uma bala disparada com as próprias mãos em frente às portas de carvalho da Mansão Luthor.",
    imageUrl: "https://static.wikia.nocookie.net/smallville/images/0/07/Clark_catching_bullet.jpg/revision/latest",
    category: "clark"
  },
  {
    id: 8,
    title: "Bart Allen (Impulse)",
    description: "Bart Allen, o Impulse (Flash), em seu traje de couro sintético vermelho e amarelo com capuz.",
    imageUrl: "https://static.wikia.nocookie.net/smallville/images/0/04/Impulse_S8.jpg/revision/latest",
    category: "flash"
  },
  {
    id: 9,
    title: "Desafio na Estrada",
    description: "Bart Allen sorrindo com orgulho na rodovia deserta de Smallville, instigando Clark Kent para uma corrida amigável.",
    imageUrl: "https://static.wikia.nocookie.net/smallville/images/5/5b/Run_193.jpg/revision/latest",
    category: "flash"
  },
  {
    id: 10,
    title: "Corrida Lendária: Flash vs Clark",
    description: "Bart Allen correndo de costas e rindo enquanto Clark Kent tenta alcançá-lo com esforço máximo na estrada rural.",
    imageUrl: "https://static.wikia.nocookie.net/smallville/images/d/db/Run_323.jpg/revision/latest",
    category: "flash"
  },
  {
    id: 11,
    title: "Oliver Queen (Arqueiro Verde)",
    description: "Oliver Queen vestindo seu moderno traje verde e preto de couro, pronto para liderar a Justiça de Metrópolis.",
    imageUrl: "https://static.wikia.nocookie.net/smallville/images/3/30/GreenArrowPromo01.jpg/revision/latest",
    category: "green-arrow"
  },
  {
    id: 12,
    title: "Mira Infalível",
    description: "Arqueiro Verde com capuz abaixado, mirando seu arco recurvo composto contra ameaças da LuthorCorp.",
    imageUrl: "https://static.wikia.nocookie.net/smallville/images/8/87/Oliver_S9_Promo.jpg/revision/latest",
    category: "green-arrow"
  },
  {
    id: 13,
    title: "Vigilante Noturno de Metrópolis",
    description: "Oliver Queen caminha silenciosamente por uma fábrica deserta de Metrópolis com seu arco composto empunhado.",
    imageUrl: "https://static.wikia.nocookie.net/smallville/images/9/9c/JustinHartleyGreenArrow.jpg/revision/latest",
    category: "green-arrow"
  },
  {
    id: 14,
    title: "O Disparo de Precisão",
    description: "Arqueiro Verde no terraço escuro, puxando a corda da besta com flechas tranquilizantes especiais.",
    imageUrl: "https://static.wikia.nocookie.net/smallville/images/e/e0/Sins_169.jpg/revision/latest",
    category: "green-arrow"
  }
];

export const projectsData: Project[] = [
  // --- JS Category ---
  {
    id: "js-1",
    title: "Teste-1",
    category: "JS",
    headline: "CÓDIGO DE TESTES JAVASCRIPT EM EXECUÇÃO",
    byline: "Por Eudson Felipe",
    date: "02 de Julho de 2026",
    description: "Script primário de depuração em JavaScript para validação de fluxos condicionais e lógica booleana.",
    tags: ["JavaScript", "Lógica", "Algoritmos"],
    image: "https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?auto=format&fit=crop&q=80&w=600",
    link: "https://github.com/eudsonj/teste/blob/main/teste.js"
  },
  {
    id: "js-2",
    title: "Teste-2",
    category: "JS",
    headline: "SEGUNDA ETAPA DE VALIDAÇÃO DE FUNÇÕES",
    byline: "Por Eudson Felipe",
    date: "28 de Junho de 2026",
    description: "Um script estendido para testes de recursão e manipulação do escopo léxico.",
    tags: ["JS ES6", "Framer", "Funções"],
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=600",
    link: "https://github.com/eudsonj/teste2/blob/main/teste2.js"
  },
  {
    id: "js-3",
    title: "Teste-3",
    category: "JS",
    headline: "ESTRUTURAS DE REPETIÇÃO E LOGICA AVANÇADA",
    byline: "Por Eudson Felipe",
    date: "15 de Maio de 2026",
    description: "Conjunto de funções anônimas criadas para validar iterações complexas e testes de estresse.",
    tags: ["JS ES6", "Loops", "Desempenho"],
    image: "https://images.unsplash.com/photo-1629654297299-c8506221ca97?auto=format&fit=crop&q=80&w=600",
    link: "https://github.com/eudsonj/teste3/blob/main/teste3.js"
  },
  {
    id: "js-4",
    title: "Notas",
    category: "JS",
    headline: "SISTEMA DE ANOTAÇÕES DINÂMICAS EM VANILLA JS",
    byline: "Por Eudson Felipe",
    date: "10 de Abril de 2026",
    description: "Aplicação limpa e leve para gerenciamento de anotações diárias, permitindo criar, ler, e estruturar notas rápidas.",
    tags: ["Vanilla JS", "Anotações", "Produtividade"],
    image: "https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&q=80&w=600",
    link: "https://github.com/eudsonj/notas/blob/main/notas.js"
  },
  {
    id: "js-5",
    title: "Carro-JS",
    category: "JS",
    headline: "SIMULAÇÃO FÍSICA E MOVIMENTAÇÃO DE VEÍCULOS",
    byline: "Por Eudson Felipe",
    date: "18 de Março de 2026",
    description: "Algoritmo em JavaScript focado na simulação física de vetores de aceleração, desaceleração e colisão de automóveis virtuais.",
    tags: ["Física 2D", "Vetores", "Interatividade"],
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=600",
    link: "https://github.com/eudsonj/carro/blob/main/carro.js"
  },
  {
    id: "js-6",
    title: "media.js",
    category: "JS",
    headline: "CALCULADORA DE MÉDIAS DE NOTAS ESCOLARES",
    byline: "Por Eudson Felipe",
    date: "05 de Fevereiro de 2026",
    description: "Implementação matemática para calcular médias escolares automáticas com tratamentos para notas inválidas e aprovação condicional.",
    tags: ["JS", "Matemática", "Educação"],
    image: "https://images.unsplash.com/photo-1518133680790-398573e6bd68?auto=format&fit=crop&q=80&w=600",
    link: "https://github.com/eudsonj/media/blob/main/media_SE.js"
  },
  {
    id: "js-7",
    title: "variáveis",
    category: "JS",
    headline: "ESTUDO DE TIPOS E MAPEAMENTO DE VARIÁVEIS",
    byline: "Por Eudson Felipe",
    date: "12 de Janeiro de 2026",
    description: "Exemplificação estruturada sobre let, const, var e comportamentos de Hoisting de variáveis em escopos locais e globais.",
    tags: ["Fundamentos", "Hoisting", "Escopo"],
    image: "https://images.unsplash.com/photo-1516116211223-5c359a36298a?auto=format&fit=crop&q=80&w=600",
    link: "https://github.com/eudsonj/variaveis/blob/main/variaveis.js"
  },
  {
    id: "js-8",
    title: "array.js",
    category: "JS",
    headline: "MANIPULAÇÃO AVANÇADA DE ARRAYS E VETORES",
    byline: "Por Eudson Felipe",
    date: "25 de Dezembro de 2025",
    description: "Métodos iterativos de array para manipulação de listas de dados complexas, incluindo push, pop, shift e map.",
    tags: ["Arrays", "Listas", "Coleções"],
    image: "https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&q=80&w=600",
    link: "https://github.com/eudsonj/array/blob/main/array.js"
  },
  {
    id: "js-9",
    title: "brake_continue.js",
    category: "JS",
    headline: "ESTRUTURAS DE INTERRUPÇÃO E CONTROLE DE LAÇO",
    byline: "Por Eudson Felipe",
    date: "01 de Novembro de 2025",
    description: "Protótipos de demonstração prática do uso inteligente de break e continue para gerenciar o comportamento de loops complexos.",
    tags: ["Loops", "Performance", "Debugging"],
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=600",
    link: "https://github.com/eudsonj/brake/blob/main/brake_continue.js"
  },
  {
    id: "js-10",
    title: "filtrar.js",
    category: "JS",
    headline: "ALGORITMOS DE FILTRAGEM DINÂMICA DE DADOS",
    byline: "Por Eudson Felipe",
    date: "14 de Setembro de 2025",
    description: "Rotinas de alta performance para filtrar vetores de dados utilizando predicados e lógica condicional avançada.",
    tags: ["Filter", "Programação Funcional", "Dados"],
    image: "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?auto=format&fit=crop&q=80&w=600",
    link: "https://github.com/eudsonj/filtrar/blob/main/filtrar.js"
  },

  // --- HTML Category ---
  {
    id: "html-1",
    title: "Teste-HTML",
    category: "HTML",
    headline: "ESTRUTURAÇÃO SEMÂNTICA WEB EM HTML5",
    byline: "Por Eudson Felipe",
    date: "02 de Agosto de 2025",
    description: "Uma página inicial experimental para validação de tags semânticas, formulários web e acessibilidade em navegadores modernos.",
    tags: ["HTML5", "W3C", "Semântica"],
    image: "https://images.unsplash.com/photo-1472438971485-d6c9545f4db5?auto=format&fit=crop&q=80&w=600",
    link: "https://github.com/eudsonj/teste.html/blob/main/teste.html"
  },
  {
    id: "html-2",
    title: "Meu Teste-HTML",
    category: "HTML",
    headline: "PÁGINA PESSOAL E INTERFACE WEB DE TESTE",
    byline: "Por Eudson Felipe",
    date: "19 de Julho de 2025",
    description: "Hospedagem no GitHub Pages contendo um layout web responsivo com estilo experimental e interações visuais nativas.",
    tags: ["GitHub Pages", "CSS", "Responsivo"],
    image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&q=80&w=600",
    link: "https://eudsonj.github.io/teste2.html/teste2.html"
  },

  // --- Python Category ---
  {
    id: "py-1",
    title: "Projeto Python",
    category: "Python",
    headline: "ALGORITMOS DE SCRIPT E AUTOMAÇÃO EM PYTHON",
    byline: "Por Eudson Felipe",
    date: "10 de Julho de 2025",
    description: "Repositório dedicado ao desenvolvimento de rotinas de análise de dados, automação e lógica estruturada usando Python.",
    tags: ["Python", "Scripts", "Backend"],
    image: "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?auto=format&fit=crop&q=80&w=600",
    link: "https://github.com/eudsonj/projetos.py"
  },

  // --- Redações Apresentações Category ---
  {
    id: "red-1",
    title: "Redação-03/03",
    category: "Redações Apresentações",
    headline: "REDAÇÃO JORNALÍSTICA PRODUZIDA EM MARÇO",
    byline: "Por Eudson Felipe",
    date: "03 de Março de 2025",
    description: "Artigo argumentativo completo e estruturado em HTML focado na clareza gramatical e semântica jornalística.",
    tags: ["Redação", "HTML Pages", "Português"],
    image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&q=80&w=600",
    link: "https://eudsonj.github.io/redacao03-03/03.html"
  },
  {
    id: "red-2",
    title: "Redação-16/03",
    category: "Redações Apresentações",
    headline: "ANÁLISE CRÍTICA E ARGUMENTAÇÃO ESCRITA",
    byline: "Por Eudson Felipe",
    date: "16 de Março de 2025",
    description: "Texto opinativo publicado na web explorando a coesão de ideias no cenário literário atual.",
    tags: ["Redação", "Literatura", "Opinião"],
    image: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&q=80&w=600",
    link: "https://eudsonj.github.io/reda-ao/reda%C3%A7ao.html"
  },
  {
    id: "red-3",
    title: "Redação-22/04",
    category: "Redações Apresentações",
    headline: "DESENVOLVIMENTO DE TEXTOS INVESTIGATIVOS",
    byline: "Por Eudson Felipe",
    date: "22 de Abril de 2025",
    description: "Estudo crítico abordando temas contemporâneos de tecnologia e sociedade, desenvolvido com formatação semântica limpa.",
    tags: ["Redação", "Tecnologia", "Análise"],
    image: "https://images.unsplash.com/photo-1457369804613-52c61a468e7d?auto=format&fit=crop&q=80&w=600",
    link: "https://eudsonj.github.io/redaco/redacao.html"
  },
  {
    id: "ap-1",
    title: "APRESENTAÇÃO - Agenda Escolar",
    category: "Redações Apresentações",
    headline: "PROTÓTIPO E PLANEJAMENTO DE PRODUTO PREMIUM",
    byline: "Por Eudson Felipe",
    date: "15 de Fevereiro de 2025",
    description: "Apresentação executiva criada no Gamma abordando o ecossistema e funcionalidades de uma agenda escolar de alta usabilidade.",
    tags: ["Apresentação", "Gamma Site", "Planejamento"],
    image: "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&q=80&w=600",
    link: "https://agenda-escolar-premium-psc7xdc.gamma.site/agenda-escolar-premium"
  },
  {
    id: "ap-2",
    title: "Apresentação 2",
    category: "Redações Apresentações",
    headline: "SLIDES E ANÁLISE DE PROJETO CORPORATIVO",
    byline: "Por Eudson Felipe",
    date: "10 de Janeiro de 2025",
    description: "Documento em PowerPoint focado em demonstrar arquitetura e objetivos de soluções de software e ferramentas modernas.",
    tags: ["PowerPoint", "Apresentação", "GitHub File"],
    image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&q=80&w=600",
    link: "https://github.com/eudsonj/apresentacao2/blob/main/apresentacao2.pptx"
  },

  // --- portifolio antigos Category ---
  {
    id: "port-2025",
    title: "PORTIFOLIO-2025",
    category: "portifolio antigos",
    headline: "ARQUIVO HISTÓRICO DE TRABALHOS DE EUDSON",
    byline: "Por Eudson Felipe",
    date: "25 de Dezembro de 2024",
    description: "O portfólio web completo construído para catalogar as conquistas estudantis, redações e códigos finalizados no ano anterior.",
    tags: ["Portfólio", "HTML/CSS", "Acervo"],
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=600",
    link: "https://eudsonj.github.io/potifolio/index.html"
  },
  {
    id: "port-2026",
    title: "Portifólio Começo de 2026",
    category: "portifolio antigos",
    headline: "PORTFÓLIO DE PROJETOS DO INÍCIO DE 2026",
    byline: "Por Eudson Felipe",
    date: "10 de Janeiro de 2026",
    description: "Apresentação e acervo web completo do início de 2026, consolidando soluções interativas em HTML, CSS, JavaScript e Python.",
    tags: ["Portfólio", "Estudos", "Projetos"],
    image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&q=80&w=600",
    link: "https://eudsonj.github.io/portifolio/portifolio.html#"
  },

  // --- snack expo Category ---
  {
    id: "expo-1",
    title: "snack exoi",
    category: "snack expo",
    headline: "SIMULAÇÕES E DESENVOLVIMENTO MOBILE COM EXPO",
    byline: "Por Eudson Felipe",
    date: "15 de Outubro de 2024",
    description: "Aplicativo nativo experimental desenvolvido na IDE online Snack da Expo, demonstrando telas de login e listas interativas.",
    tags: ["React Native", "Expo Snack", "Mobile"],
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=600",
    link: "https://eudsonj.github.io/expo/expo.html"
  },

  // --- app/site Category ---
  {
    id: "app-1",
    title: "PetShop",
    category: "app/site",
    headline: "PORTAL INTERATIVO PETSHOP CARE & SAÚDE",
    byline: "Por Eudson Felipe",
    date: "12 de Setembro de 2024",
    description: "Site para agendamento de consultas veterinárias, banho e tosa. Desenvolvido para facilitar a rotina de donos de animais de estimação.",
    tags: ["HTML5", "CSS", "Interface Pet"],
    image: "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&q=80&w=600",
    link: "https://eudsonj.github.io/PetShop-Care-Sa-de/index.html"
  },
  {
    id: "app-2",
    title: "DuoPrograma",
    category: "app/site",
    headline: "AMBIENTE INTEGRADO DE ESTUDO DE ALGORITMOS",
    byline: "Por Eudson Felipe",
    date: "22 de Agosto de 2024",
    description: "Um portal educativo construído para facilitar o ensino compartilhado de conceitos básicos e lógica de programação.",
    tags: ["Duo", "Standalone Pages", "Educação"],
    image: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&q=80&w=600",
    link: "https://eudsonj.github.io/duoprograma/standalone.html"
  },
  {
    id: "app-3",
    title: "EasyFinance",
    category: "app/site",
    headline: "SISTEMA DE CONTROLE FINANCEIRO PESSOAL",
    byline: "Por Eudson Felipe",
    date: "30 de Julho de 2024",
    description: "Gerenciador financeiro rápido e seguro para controle de despesas mensais, lucros e relatórios estatísticos simplificados.",
    tags: ["Financeiro", "Despesas", "LocalStorage"],
    image: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&q=80&w=600",
    link: "https://eudsonj.github.io/despesas/index.html"
  },
  {
    id: "app-4",
    title: "ClassBehavior",
    category: "app/site",
    headline: "SISTEMA DE MONITORAMENTO DE COMPORTAMENTO EM SALA",
    byline: "Por Eudson Felipe",
    date: "10 de Junho de 2024",
    description: "Aplicativo para professores acompanharem e avaliarem dinamicamente o comportamento, participação e progresso de estudantes.",
    tags: ["Educação", "Frequência", "Gamificação"],
    image: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&q=80&w=600",
    link: "https://eudsonj.github.io/ClassBehavior/index.html"
  },
  {
    id: "app-frotacontrol",
    title: "FrotaControl",
    category: "app/site",
    headline: "SISTEMA DE GERENCIAMENTO DE ABASTECIMENTO E CONTROLE DE FROTA",
    byline: "Por Eudson Felipe",
    date: "09 de Julho de 2026",
    description: "Plataforma web avançada para controle de abastecimentos de veículos, acompanhamento de despesas de combustível, controle de quilometragem e gestão integrada de frota corporativa ou pessoal.",
    tags: ["Abastecimento", "Gestão de Frota", "Combustível", "Dashboard"],
    image: "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&q=80&w=600",
    link: "https://abastecimento-qdn7.onrender.com/"
  },

  // --- jogos Category ---
  {
    id: "game-1",
    title: "pac-man",
    category: "jogos",
    headline: "RECREAÇÃO DO ARCADIA RETRO CLÁSSICO",
    byline: "Por Eudson Felipe",
    date: "14 de Maio de 2024",
    description: "Remake interativo do icônico Pac-Man contendo o labirinto clássico, fantasmas e controle direcional nativo.",
    tags: ["Jogos", "Retro Arcade", "HTML5"],
    image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=600",
    link: ""
  },
  {
    id: "game-2",
    title: "carros",
    category: "jogos",
    headline: "MINIJOGO DE CORRIDA URBANA E DESVIOS",
    byline: "Por Eudson Felipe",
    date: "25 de Abril de 2024",
    description: "Um divertido jogo de corrida arcade em 2D de alta velocidade no qual o usuário controla um carro desviando de obstáculos na pista.",
    tags: ["Jogos", "Corrida", "HTML5 Canvas"],
    image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&q=80&w=600",
    link: "https://eudsonj.github.io/teste-jogo/index.htm"
  },
  {
    id: "game-3",
    title: "carros - 2",
    category: "jogos",
    headline: "VERSÃO ESTENDIDA DE CORRIDA P5.JS",
    byline: "Por Eudson Felipe",
    date: "05 de Março de 2024",
    description: "Mini-game de carros mais robusto desenvolvido no editor do p5.js, demonstrando colisões sofisticadas e sons divertidos.",
    tags: ["p5.js", "Games", "Simulação"],
    image: "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&q=80&w=600",
    link: "https://editor.p5js.org/eudsonj/full/yxXzLEbOD"
  }
];
