/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, FormEvent, MouseEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Globe, 
  Code, 
  Cpu, 
  FileText, 
  Archive, 
  Smartphone, 
  Laptop, 
  Gamepad2, 
  Search, 
  Lock, 
  ShieldAlert, 
  Compass, 
  Zap, 
  Target, 
  ArrowRight, 
  Info, 
  Layers, 
  ChevronRight, 
  ExternalLink,
  RefreshCw,
  Crosshair,
  School,
  GraduationCap
} from "lucide-react";
import { projectsData, photosData, Project } from "./data";
import { Typewriter } from "./components/Typewriter";

const motivationalPhrases = [
  // Frases de Smallville (25)
  "Não é porque deu errado uma vez que você não vai se dar uma segunda chance.",
  "Não precisa ser definido pelo seu passado. Você pode escolher um futuro diferente.",
  "Mãe, se você pudesse enxergar tudo, até o que não quisesse ver, o que você faria? Aprenderia a fechar os olhos.",
  "Às vezes até os heróis precisam ser salvos.",
  "Você passou sua vida tomando decisões pensando nos outros, está na hora de tomar decisões pensando em você.",
  "Nunca vai desistir de alguém, pois sua maior força pode ser sua maior fraqueza, sua esperança.",
  "O que temos que fazer, o coração não pode estar vazio. – Carter Hall",
  "Se você não se abrir com quem mais te ama, ficará sozinho!",
  "Nós sempre temos escolhas!",
  "O medo não deve superar o amor.",
  "O sentimento é totalmente diferente quando é correspondido.",
  "Só porque você tem o mesmo sangue em suas veias isso não faz de você família.",
  "A vida é tão preciosa... Poder proteger isso é um dom incrível!",
  "Se você realmente gosta de alguém, você aceita cada parte dela.",
  "Não posso viver em um mundo que você não me ame.",
  "Apesar de todo o poder do sol, ainda será noite na metade do mundo.",
  "Deve dar medo achar que alguém no mundo tem um plano pra você e você ainda não saber qual é!",
  "Deus está na eternidade e o diabo está nos detalhes.",
  "A vida de ninguém é perfeita.",
  "Quando eu percebi que o bem e o mal eram cinza, as histórias perderam a magia.",
  "Eu não me encaixo aqui. Minha jornada é em outro lugar.",
  "Percepção pode ser a diferença a vida e a morte.",
  "Se sente responsável por tudo, mas não pode guardar tudo ai dentro, sente necessidade de carregar o mundo nas costas, e isso é nobre, mas há outras pessoas que querem lhe ajudar nessa luta pelo bem e precisa dessa ajuda.",
  "Você é o cara com que as pessoas podem contar, sejam amigos ou estranhos, você sempre ajuda, isso é raro.",
  "O amor encontra uma maneira de cegar até mesmo as mentes mais perspicazes. Nós não vemos porque não queremos ver, mas uma vez que o amor se vai, nós podemos ver a pessoa claramente.",
  // Frases sobre a Vida (25)
  "Na vida o que realmente vale a pena demora e custa a alcançar, por isso não desista à primeira dificuldade.",
  "Muitas vezes a vida é arriscar tudo por algo que ninguém mais pode ver além de você. Acredite nos seus sonhos!",
  "Os dias cinzentos existem para você os colorir.",
  "A vida é passageira, mas o seu legado pode ser eterno.",
  "Saber viver é difícil, às vezes dói, custa, mas enquanto lutarmos, estamos mais próximos das grandes conquistas.",
  "Só se aprende a andar, caindo, por isso, nunca deixe de tentar. Se cair, só tem que levantar.",
  "Seu sucesso é fruto da sua persistência e competência. Com foco tudo é possível.",
  "Nada é impossível com a mentalidade e a motivação certa.",
  "Se quer viver uma vida feliz, amarre-se a uma meta, não a pessoas nem a coisas. – Albert Einstein",
  "Se ao enfrentar os problemas da vida lhe parecer que está escalando uma montanha impossível, lembre-se que a paisagem que avistará no topo compensará qualquer esforço seu.",
  "O tempo não para e a vida continua, e é preciso correr para não ficar para trás. Às vezes a atitude mais ousada que podemos ter é apenas não desistir.",
  "Neste jogo da vida o maior vencedor é aquele que luta até ao fim.",
  "Arrisque, vá em frente e sem medo! Não há motivação maior do que descobrir quão corajosos conseguimos ser.",
  "Entre as dificuldades, escondem-se as oportunidades.",
  "O que te faz feliz é o que você precisa escolher todos os dias.",
  "O bom da vida é que quem controla sua reação perante as situações é você mesmo.",
  "A vida é como andar de bicicleta. Para ter equilíbrio, você tem que se manter em movimento...",
  "Se as montanhas da vida forem altas demais, de passo em passo, aprenda a escalá-las até chegar ao topo. O importante é o processo.",
  "Os desafios movimentam a vida. Não tenha medo deles porque eles são seus aliados.",
  "Seja a mudança que você quer ver no mundo.",
  "Não lamente o que passou. Erga a cabeça e foque no que ainda dá para fazer.",
  "A melhor maneira de prever o futuro é criá-lo.",
  "Nada é em vão. Aprenda a valorizar absolutamente tudo o que te acontece.",
  "Quem foca em desenvolver a própria vida não desanima se comparando com os outros.",
  "Viver é desenhar sem borracha."
];

export default function App() {
  // Authentication & State (Initialized to true to skip login page, but supports back-compat if needed)
  const [isUnlocked, setIsUnlocked] = useState(true);
  const [passcode, setPasscode] = useState("");
  const [loginError, setLoginError] = useState("");
  const [isActivatingKey, setIsActivatingKey] = useState(false);

  // Portfolio Navigation & Filtering
  const [selectedCategory, setSelectedCategory] = useState("Colégio Unidade Polo");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProject, setSelectedProject] = useState<Project | null>(projectsData[0]);
  const [activeSyllabus, setActiveSyllabus] = useState<string | null>(null);
  
  // Colégio Unidade Polo Theme Preference ("red" or "blue")
  const [poloTheme, setPoloTheme] = useState<"red" | "blue">(() => {
    const saved = localStorage.getItem("poloTheme");
    return (saved === "blue" || saved === "red") ? saved : "red";
  });

  // Other tabs Theme Preference ("blue" or "neutral")
  const [generalTheme, setGeneralTheme] = useState<"blue" | "neutral">(() => {
    const saved = localStorage.getItem("generalTheme");
    return (saved === "blue" || saved === "neutral") ? saved : "blue";
  });

  // Green Arrow Interactivity
  const [arrowTargetsHit, setArrowTargetsHit] = useState<number[]>([]);
  const [greenArrowUnlockedSecrets, setGreenArrowUnlockedSecrets] = useState(false);
  const [arrowStatusText, setArrowStatusText] = useState("Aguardando disparo de flecha...");
  const [motivationalPhrase, setMotivationalPhrase] = useState("");

  // Daily Planet Custom Reader Name
  const [readerName, setReaderName] = useState("Convidado Especial");
  const [isEditingReader, setIsEditingReader] = useState(false);

  // Dynamic Time formatting helper to match the current daily calendar date
  const getDynamicDateFormatted = () => {
    const today = new Date();
    const capitalize = (str: string) => {
      if (!str) return str;
      return str.charAt(0).toUpperCase() + str.slice(1);
    };

    const weekday = today.toLocaleDateString("pt-BR", { weekday: "long" });
    const day = today.toLocaleDateString("pt-BR", { day: "2-digit" });
    const month = today.toLocaleDateString("pt-BR", { month: "long" });
    const year = today.toLocaleDateString("pt-BR", { year: "numeric" });

    return `${capitalize(weekday)}, ${day} de ${capitalize(month)} de ${year}`;
  };

  const currentDateFormatted = getDynamicDateFormatted();

  // Login handler
  const handleLoginSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanPass = passcode.trim().toLowerCase();
    if (cleanPass === "kal-el" || cleanPass === "clark" || cleanPass === "smallville" || cleanPass === "jor-el" || cleanPass === "superman") {
      triggerUnlockSequence();
    } else {
      setLoginError("Assinatura Biométrica Inválida. Tente 'Kal-El' ou 'Smallville'.");
    }
  };

  const triggerUnlockSequence = () => {
    setIsActivatingKey(true);
    setLoginError("");
    setTimeout(() => {
      setIsUnlocked(true);
      setIsActivatingKey(false);
    }, 1800);
  };

  const triggerKeySlotClick = () => {
    triggerUnlockSequence();
  };

  const handleCategoryClick = (category: string) => {
    setSelectedCategory(category);
    const filtered = projectsData.filter(p => category === "Todos" || p.category === category);
    if (filtered.length > 0) {
      setSelectedProject(filtered[0]);
    }
  };

  // Green Arrow target shooting game
  const shootTarget = (targetId: number) => {
    if (!arrowTargetsHit.includes(targetId)) {
      setArrowTargetsHit([...arrowTargetsHit, targetId]);
    }
    
    setGreenArrowUnlockedSecrets(true);
    const randomIndex = Math.floor(Math.random() * motivationalPhrases.length);
    setMotivationalPhrase(motivationalPhrases[randomIndex]);

    if (targetId === 1) {
      setArrowStatusText("🎯 Alvo 1 Atingido! Nova Mensagem Motivacional Desbloqueada!");
    } else if (targetId === 2) {
      setArrowStatusText("🎯 Alvo 2 Neutralizado! Nova Mensagem Motivacional Desbloqueada!");
    } else if (targetId === 3) {
      setArrowStatusText("🎯 Alvo 3 Derrubado! Nova Mensagem Motivacional Desbloqueada!");
    }
  };

  const resetArcheryTargets = () => {
    setArrowTargetsHit([]);
    setGreenArrowUnlockedSecrets(false);
    setArrowStatusText("Arco tensionado. Mire nos alvos rotativos!");
  };

  // Categories list exactly as requested
  const categories = [
    { name: "Colégio Unidade Polo", icon: School, color: "text-red-400" },
    { name: "Todos", icon: Globe, color: "text-blue-400" },
    { name: "HTML", icon: Code, color: "text-amber-500" },
    { name: "JS", icon: Cpu, color: "text-yellow-400" },
    { name: "Python", icon: Code, color: "text-blue-500" },
    { name: "Redações Apresentações", icon: FileText, color: "text-purple-400" },
    { name: "portifolio antigos", icon: Archive, color: "text-emerald-500" },
    { name: "snack expo", icon: Smartphone, color: "text-indigo-400" },
    { name: "app/site", icon: Laptop, color: "text-pink-400" },
    { name: "jogos", icon: Gamepad2, color: "text-red-500" }
  ];

  // Filter projects
  const filteredProjects = projectsData.filter(proj => {
    const matchesCategory = selectedCategory === "Todos" || proj.category === selectedCategory;
    const matchesSearch = proj.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          proj.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          proj.headline.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen font-sans bg-[#050508] text-[#e0e0e0] flex flex-col selection:bg-emerald-500 selection:text-black">
      
      {/* BACKGROUND GRAPHIC ACCENTS */}
      <div className="absolute top-0 left-0 w-full h-96 bg-gradient-to-b from-cyan-950/20 to-transparent pointer-events-none" />
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-emerald-950/10 rounded-full blur-3xl pointer-events-none" />
      
      {/* 1. SECRET FORTRESS OF SOLITUDE LOGIN SCREEN */}
      <AnimatePresence>
        {!isUnlocked && (
          <motion.div 
            className="fixed inset-0 z-50 flex items-center justify-center p-4 crystal-bg overflow-y-auto"
            exit={{ opacity: 0, scale: 0.95, filter: "blur(10px)" }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
          >
            {/* GLOWING CRYSTALS ANIMATION BACKGROUND */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <div className="absolute -bottom-10 left-10 w-48 h-96 bg-cyan-500/10 skew-x-12 blur-md animate-pulse" />
              <div className="absolute -bottom-20 right-20 w-64 h-[500px] bg-sky-500/10 -skew-x-12 blur-lg animate-pulse-slow" />
              <div className="absolute top-10 left-1/3 w-2 h-96 bg-cyan-300/20 transform rotate-45 blur-xs" />
              <div className="absolute top-20 right-1/4 w-4 h-[600px] bg-blue-300/15 transform -rotate-45 blur-sm" />
            </div>

            <div className="relative w-full max-w-2xl bg-[#070b14] border border-white/10 rounded-2xl p-6 md:p-10 shadow-2xl krypton-glow-blue text-center">
              
              {/* Kryptonian Sun Symbol */}
              <div className="flex justify-center mb-6">
                <motion.div 
                  className="w-20 h-20 rounded-full border border-cyan-400/50 flex items-center justify-center bg-[#001326]"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                >
                  <div className="w-12 h-12 rounded-full border border-dashed border-cyan-400/55 flex items-center justify-center">
                    <span className="font-serif text-2xl font-bold text-cyan-400">S</span>
                  </div>
                </motion.div>
              </div>

              <h2 className="font-serif text-3xl md:text-4xl tracking-widest text-white uppercase mb-2">
                Fortaleza da Solidão
              </h2>
              <p className="text-xs text-white/50 max-w-md mx-auto mb-8 font-sans uppercase tracking-widest">
                [ SISTEMA DE DEFESA BIOMÉTRICO KRYPTONIANO ]
              </p>

              {/* Octagonal Key Insertion Section */}
              <div className="bg-[#050508] border border-white/10 rounded-xl p-6 mb-8 relative overflow-hidden">
                <div className="absolute top-2 left-2 flex gap-1">
                  <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
                  <span className="text-[9px] font-mono text-cyan-400">ACTIVE DETECTOR</span>
                </div>

                <p className="text-xs text-slate-300 mb-4 font-sans">
                  Clique na fenda octogonal abaixo para encaixar a <strong className="text-cyan-400">Chave de Fenda Hexagonal de Clark Kent</strong> ou digite suas credenciais.
                </p>

                {/* Octagonal interactive button */}
                <div className="flex justify-center my-6">
                  <motion.button
                    onClick={triggerKeySlotClick}
                    disabled={isActivatingKey}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="relative w-24 h-24 fortress-crystal flex items-center justify-center shadow-lg cursor-pointer transform rotate-45"
                    title="Inserir Chave Octogonal"
                  >
                    <div className="transform -rotate-45 text-slate-900 flex flex-col items-center">
                      <Lock className="w-6 h-6 mb-1 text-cyan-400" />
                      <span className="text-[8px] font-black tracking-wider uppercase text-cyan-400">ENCAIXAR</span>
                    </div>
                  </motion.button>
                </div>

                <div className="text-[11px] font-mono text-cyan-400/80 animate-pulse">
                  {isActivatingKey ? "✨ ALINHANDO REDE DE CRISTAIS..." : "⚡ ENTRADA AUXILIAR POR CHAVE DISPONÍVEL"}
                </div>
              </div>

              {/* Text Input Password fallback */}
              <form onSubmit={handleLoginSubmit} className="max-w-md mx-auto">
                <div className="flex flex-col gap-2 mb-4">
                  <label className="text-left text-xs font-mono text-slate-400 uppercase tracking-wider block">
                    Assinatura de Nome Kryptoniano ou Humano:
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      value={passcode}
                      onChange={(e) => setPasscode(e.target.value)}
                      placeholder="Ex: Kal-El ou Smallville"
                      className="w-full px-4 py-3 bg-[#081124] border border-sky-400/30 rounded-lg focus:outline-none focus:border-sky-400 text-center text-sky-200 font-mono placeholder:text-slate-600 tracking-widest text-lg uppercase"
                    />
                    <div className="absolute right-3 top-3.5">
                      <ChevronRight className="w-5 h-5 text-sky-400/50" />
                    </div>
                  </div>
                </div>

                {loginError && (
                  <motion.div 
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-2 justify-center p-3 mb-4 rounded-lg bg-red-950/40 border border-red-500/40 text-red-300 text-xs text-left"
                  >
                    <ShieldAlert className="w-4 h-4 shrink-0" />
                    <span>{loginError}</span>
                  </motion.div>
                )}

                <div className="flex items-center justify-between text-xs font-mono text-slate-400 pt-2 border-t border-slate-800/60">
                  <span>BIOMETRIA: CLARKKENT@DAILYPLANET.COM</span>
                  <span className="text-sky-400">Jor-El 1.0_PRO</span>
                </div>

                <button
                  type="submit"
                  disabled={isActivatingKey}
                  className="w-full mt-6 py-3 px-6 bg-gradient-to-r from-sky-600 to-sky-800 hover:from-sky-500 hover:to-sky-700 text-white font-mono rounded-lg transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer border border-sky-400/40 uppercase tracking-widest text-sm"
                >
                  <Compass className="w-4 h-4 animate-spin-slow" />
                  {isActivatingKey ? "Decodificando..." : "Materializar Acesso"}
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. MAIN APPLICATION CONTENT (IF UNLOCKED) */}
      {isUnlocked && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="flex-1 flex flex-col"
        >
          
          {/* DAILY PLANET HEADER BANNER */}
          <header className="border-b-4 border-white/20 bg-[#0a0a0c] pt-8 pb-4 px-4 md:px-8 relative">
            <div className="max-w-7xl mx-auto">
              
              {/* TOP STRIP BAR */}
              <div className="flex flex-col md:flex-row justify-between items-center text-xs font-sans tracking-widest text-white/50 border-b border-white/10 pb-3 mb-4 gap-2 uppercase">
                <div className="flex items-center gap-4">
                  <span className="px-2 py-0.5 bg-red-750 text-white font-bold rounded uppercase text-[10px]">
                    EDIÇÃO EXTRA ESPECIAL
                  </span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-white/70">{currentDateFormatted}</span>
                </div>
              </div>

              {/* CENTRAL DAILY PLANET LOGO & TITLE */}
              <div className="text-center my-6 relative">
                
                {/* Main Logo Title */}
                <div className="inline-block relative">
                  <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter text-white uppercase daily-planet-border px-6 py-2 border-white/20 inline-block">
                    PLANETA DIÁRIO
                  </h1>
                  <span className="absolute -bottom-3 right-4 bg-[#0a0a0c] px-3 text-xs font-sans tracking-[0.3em] font-bold text-amber-500">
                    O (JORNAL) DE EUDSON
                  </span>
                </div>
              </div>

              {/* READER CUSTOMIZATION SUB-HEADER */}
              <div className="border-t border-b border-white/10 py-3 my-4 flex flex-col sm:flex-row justify-between items-center text-xs text-white/60 gap-2">
                <div className="flex items-center gap-2">
                  <span className="font-sans text-amber-500 font-bold uppercase tracking-wider">LEITOR ASSOCIADO:</span>
                  {isEditingReader ? (
                    <div className="flex items-center gap-1">
                      <input
                        type="text"
                        value={readerName}
                        onChange={(e) => setReaderName(e.target.value)}
                        onBlur={() => setIsEditingReader(false)}
                        onKeyDown={(e) => e.key === "Enter" && setIsEditingReader(false)}
                        className="bg-white/5 border border-white/10 px-2 py-0.5 rounded text-white focus:outline-none"
                        autoFocus
                      />
                      <button 
                        onClick={() => setIsEditingReader(false)} 
                        className="px-2 py-0.5 bg-emerald-800 text-white rounded cursor-pointer font-sans"
                      >
                        Salvar
                      </button>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2">
                      <span className="text-white font-bold font-sans">{readerName}</span>
                      <button
                        onClick={() => setIsEditingReader(true)}
                        className="text-[10px] text-cyan-400 hover:underline cursor-pointer font-mono"
                      >
                        [Alterar Nome]
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* 3. SELETOR DE CATEGORIAS */}
              <div className="relative mt-6 mb-2">
                <div className="text-center mb-3">
                  <p className="text-[11px] font-sans uppercase tracking-widest text-white/50 flex items-center justify-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
                    Filtrar Projetos por Categoria
                  </p>
                </div>

                <div className="flex flex-wrap justify-center gap-2 p-3 bg-black/80 rounded-xl border border-white/10 shadow-inner relative overflow-hidden">
                  {categories.map((cat, idx) => {
                    const IconComp = cat.icon;
                    const isActive = selectedCategory === cat.name;
                    const count = cat.name === "Colégio Unidade Polo"
                      ? 1
                      : cat.name === "Todos"
                        ? projectsData.length
                        : projectsData.filter(p => p.category === cat.name).length;
                    return (
                      <button
                        key={cat.name}
                        onClick={() => handleCategoryClick(cat.name)}
                        className={`group relative px-3.5 py-2.5 rounded-lg font-sans text-xs font-bold uppercase tracking-wider flex items-center gap-2 transition-all cursor-pointer overflow-hidden ${
                          isActive 
                            ? "bg-white text-black shadow-md transform scale-105 z-10" 
                            : "bg-white/5 text-white/80 hover:text-white hover:bg-white/10 border border-white/10"
                        }`}
                      >
                        <IconComp className={`w-4 h-4 transition-transform group-hover:scale-125 ${cat.color}`} />
                        <span>{cat.name}</span>

                        <span className={`px-1.5 py-0.5 rounded text-[10px] font-mono font-bold transition-all ${
                          isActive 
                            ? "bg-black/10 text-black" 
                            : "bg-white/15 text-white/70 group-hover:bg-white/25"
                        }`}>
                          {count}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

            </div>
          </header>

          {/* MAIN DOCK: TWO COLUMN SPLIT */}
          <main className="flex-1 max-w-7xl mx-auto w-full p-4 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* LEFT COLUMN: PROJECTS GRID & CLARK HEADLINES (8 Columns) */}
            <section className="lg:col-span-8 flex flex-col gap-8">
              
              {/* CURRENT SELECTED CATEGORY BANNER */}
              <div className="border-b-2 border-white/10 pb-3 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
                <div>
                  <p className="text-[10px] font-sans text-amber-500 uppercase tracking-widest">Categoria Selecionada</p>
                  <h3 className="font-serif text-3xl font-black text-white uppercase">
                    Seção: {selectedCategory}
                  </h3>
                </div>
                <div className="flex flex-wrap items-center gap-3 w-full md:w-auto justify-start md:justify-end">
                  {/* TOP THEME SELECTOR BUTTONS */}
                  {selectedCategory === "Colégio Unidade Polo" ? (
                    <div className="flex items-center gap-1.5 bg-black/40 p-1 rounded-full border border-white/10">
                      <span className="text-[9px] font-mono text-white/50 uppercase tracking-widest pl-2">Tema:</span>
                      <button
                        onClick={() => {
                          setPoloTheme("red");
                          localStorage.setItem("poloTheme", "red");
                        }}
                        className={`px-2.5 py-1 rounded-full text-[9px] font-sans font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center gap-1 ${
                          poloTheme === "red"
                            ? "bg-red-600 text-white shadow-md shadow-red-600/30"
                            : "text-white/60 hover:text-white bg-white/5"
                        }`}
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-red-500 shadow-[0_0_6px_rgba(239,68,68,0.8)]" />
                        Vermelho
                      </button>
                      <button
                        onClick={() => {
                          setPoloTheme("blue");
                          localStorage.setItem("poloTheme", "blue");
                        }}
                        className={`px-2.5 py-1 rounded-full text-[9px] font-sans font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center gap-1 ${
                          poloTheme === "blue"
                            ? "bg-blue-600 text-white shadow-md shadow-blue-600/30"
                            : "text-white/60 hover:text-white bg-white/5"
                        }`}
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-500 shadow-[0_0_6px_rgba(59,130,246,0.8)]" />
                        Azul
                      </button>
                    </div>
                  ) : (
                    <div className="flex items-center gap-1.5 bg-black/40 p-1 rounded-full border border-white/10">
                      <span className="text-[9px] font-mono text-white/50 uppercase tracking-widest pl-2">Tema:</span>
                      <button
                        onClick={() => {
                          setGeneralTheme("blue");
                          localStorage.setItem("generalTheme", "blue");
                        }}
                        className={`px-2.5 py-1 rounded-full text-[9px] font-sans font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center gap-1 ${
                          generalTheme === "blue"
                            ? "bg-blue-600 text-white shadow-md shadow-blue-600/30"
                            : "text-white/60 hover:text-white bg-white/5"
                        }`}
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-500 shadow-[0_0_6px_rgba(59,130,246,0.8)]" />
                        Azul
                      </button>
                      <button
                        onClick={() => {
                          setGeneralTheme("neutral");
                          localStorage.setItem("generalTheme", "neutral");
                        }}
                        className={`px-2.5 py-1 rounded-full text-[9px] font-sans font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center gap-1 ${
                          generalTheme === "neutral"
                            ? "bg-zinc-700 text-white shadow-md shadow-zinc-700/30"
                            : "text-white/60 hover:text-white bg-white/5"
                        }`}
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-zinc-400 shadow-[0_0_6px_rgba(255,255,255,0.8)]" />
                        Neutro
                      </button>
                    </div>
                  )}

                  <span className="text-xs font-sans text-white/70 bg-white/5 px-3 py-1 rounded border border-white/10 flex items-center">
                    {selectedCategory === "Colégio Unidade Polo" ? "Manchete Institucional" : `${filteredProjects.length} ${filteredProjects.length === 1 ? "Manchete Encontrada" : "Manchetes Encontradas"}`}
                  </span>
                </div>
              </div>

              {selectedCategory === "Colégio Unidade Polo" ? (
                /* GORGEOUS COLLEGE AND PROFILE DASHBOARD */
                <div className="flex flex-col gap-8 animate-fade-in text-left">
                  {/* COLÉGIO ESTADUAL UNIDADE POLO CARD */}
                  <div className={`rounded-2xl border-2 p-6 md:p-8 relative overflow-hidden shadow-xl transition-all duration-500 ${
                    poloTheme === "blue"
                      ? "border-blue-500/40 bg-gradient-to-br from-[#060a12] via-[#010205] to-[#03050c] shadow-blue-500/5"
                      : "border-red-500/40 bg-gradient-to-br from-[#100608] via-[#050102] to-[#0c0305] shadow-red-500/5"
                  }`}>
                    
                    {/* GLOWING BACKGROUND ELEMENTS */}
                    <div className={`absolute top-0 right-0 w-48 h-48 rounded-full blur-3xl pointer-events-none transition-all duration-500 ${
                      poloTheme === "blue" ? "bg-blue-500/10" : "bg-red-500/10"
                    }`} />
                    <div className={`absolute -bottom-10 -left-10 w-36 h-36 rounded-full blur-3xl pointer-events-none transition-all duration-500 ${
                      poloTheme === "blue" ? "bg-cyan-500/10" : "bg-orange-500/10"
                    }`} />

                    {/* THREE HEADER EMOJIS */}
                    <div className="flex justify-center items-center gap-4 mb-4">
                      <span className="text-4xl animate-bounce" style={{ animationDelay: "0s" }}>🦸‍♂️</span>
                      <div className={`w-8 h-8 rounded-full animate-pulse-slow transition-all duration-500 ${
                        poloTheme === "blue"
                          ? "bg-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.5)]"
                          : "bg-red-500 shadow-[0_0_15px_rgba(239,68,68,0.5)]"
                      }`} />
                      <span className="text-4xl animate-bounce" style={{ animationDelay: "0.2s" }}>⭐</span>
                    </div>

                    {/* HEADER TITLE */}
                    <div className="text-center mb-6 border-b border-white/10 pb-6">
                      <h2 className="font-serif text-2xl md:text-3xl font-black text-white uppercase tracking-tight flex items-center justify-center gap-2">
                        <span>🏫</span> COLÉGIO ESTADUAL UNIDADE POLO
                      </h2>
                      <p className={`text-xs md:text-sm font-sans tracking-widest font-bold uppercase mt-1 transition-colors duration-500 ${
                        poloTheme === "blue" ? "text-blue-400" : "text-red-400"
                      }`}>
                        Ensino Médio + Curso Técnico · Formação de Excelência
                      </p>

                      
                    </div>

                    {/* TWO COLUMNS (Sobre Mim & Stacks) */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
                      
                      {/* SOBRE MIM */}
                      <div className={`flex flex-col justify-between border-l-4 bg-white/5 p-5 rounded-r-xl transition-all duration-500 ${
                        poloTheme === "blue" ? "border-blue-500" : "border-red-500"
                      }`}>
                        <div>
                          <h3 className="font-serif text-lg font-bold text-white mb-3 flex items-center gap-2">
                            <span>‖</span> Sobre mim <span>‖</span>
                          </h3>
                          <p className="text-xs md:text-sm text-slate-200 leading-relaxed font-sans">
                            Oi.. meu nome é <strong className={`font-bold transition-colors duration-500 ${poloTheme === "blue" ? "text-blue-400" : "text-red-400"}`}>Eudson Felipe</strong>, tenho 16 anos e no momento desse portfólio estou cursando o ensino médio agregado com o curso técnico. Os meus gostos são: criação de jogos, gosto de séries, gosto também de me aprofundar em códigos de jogos. Meu ensino profissional está na base de Python, JavaScript, HTML, mas o meu conhecimento é básico.
                          </p>
                        </div>
                        <div className={`mt-4 pt-3 border-t border-white/10 flex items-start gap-2 italic text-xs transition-colors duration-500 ${
                          poloTheme === "blue" ? "text-blue-300" : "text-red-300"
                        }`}>
                          <span className="text-base">🎮</span>
                          <span>"Apaixonado por tecnologia e sempre em busca de novos desafios."</span>
                        </div>
                      </div>

                      {/* STACKS & INTERESSES */}
                      <div className="bg-white/5 border border-white/10 p-5 rounded-xl flex flex-col justify-between">
                        <div>
                          <h3 className="font-serif text-xs font-bold text-slate-300 uppercase tracking-wider mb-4 flex items-center gap-1.5">
                            <span>⚙️</span> stacks & interesses
                          </h3>
                          <div className="flex flex-wrap gap-2">
                            {[
                              { name: "Python", color: "bg-emerald-950/40 border-emerald-500/40 text-emerald-400", emoji: "🐍" },
                              { name: "JavaScript", color: "bg-amber-950/40 border-amber-500/40 text-amber-400", emoji: "📜" },
                              { name: "HTML", color: "bg-blue-950/40 border-blue-500/40 text-blue-400", emoji: "🌐" },
                              { name: "Game Dev", color: "bg-purple-950/40 border-purple-500/40 text-purple-400", emoji: "🎮" },
                              { name: "Séries", color: "bg-sky-950/40 border-sky-500/40 text-sky-400", emoji: "📺" },
                              { name: "Lógica", color: "bg-pink-950/40 border-pink-500/40 text-pink-400", emoji: "🧠" },
                            ].map((stack) => (
                              <span
                                key={stack.name}
                                className={`px-3 py-1.5 border rounded-full text-xs font-bold flex items-center gap-1.5 transition-all hover:scale-105 hover:bg-white/5 cursor-default ${stack.color}`}
                              >
                                <span>{stack.emoji}</span>
                                <span>{stack.name}</span>
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-2 mt-6">
                          <a
                            href="https://www.linkedin.com/in/eudson-felipe-0226b9319/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full py-2.5 px-4 bg-black hover:bg-zinc-950 text-white font-bold font-sans text-xs rounded-lg transition-all text-center uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer border border-cyan-500/50 hover:border-cyan-400 shadow-md hover:shadow-cyan-500/10 group"
                          >
                            <span>ACESSE O MEU LINKEDIN</span>
                            <span className="group-hover:scale-110 transition-transform">🔗</span>
                          </a>
                        </div>
                      </div>

                    </div>

                  </div>

                  {/* CURSOS TÉCNICOS INTEGRADOS SECTION */}
                  <div className="flex flex-col gap-6">
                    <div className="text-center">
                      <h3 className="font-serif text-2xl font-black text-white uppercase tracking-tight flex items-center justify-center gap-2">
                        <span>🎓</span> Cursos técnicos integrados
                      </h3>
                      <div className={`w-16 h-1 mx-auto mt-2 rounded-full transition-colors duration-500 ${poloTheme === "blue" ? "bg-blue-500" : "bg-red-500"}`} />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* CARD 1: ADS */}
                      <div className={`rounded-xl border border-white/10 bg-black/40 p-6 flex flex-col justify-between transition-all group ${poloTheme === "blue" ? "hover:border-blue-500/30" : "hover:border-red-500/30"}`}>
                        <div>
                          <div className="text-center mb-4">
                            <span className="text-3xl block mb-2 group-hover:scale-110 transition-transform">💻</span>
                            <h4 className="font-serif text-xl font-bold text-white uppercase">ADS</h4>
                            <p className={`text-[10px] font-sans tracking-widest font-bold uppercase transition-colors duration-500 ${poloTheme === "blue" ? "text-blue-400" : "text-red-400"}`}>TÉCNICO EM ANÁLISE DE SISTEMAS</p>
                          </div>
                          <ul className="space-y-3 text-xs md:text-sm text-slate-300 border-t border-white/5 pt-4">
                            <li className="flex items-center gap-2">
                              <span className="text-emerald-400">✔️</span>
                              <span>Análise e Desenvolvimento de Sistemas</span>
                            </li>
                            <li className="flex items-center gap-2">
                              <span className={`transition-colors duration-500 ${poloTheme === "blue" ? "text-blue-400" : "text-red-400"}`}>📌</span>
                              <span>Programação Web (JS, Python, HTML/CSS)</span>
                            </li>
                            <li className="flex items-center gap-2">
                              <span className={`transition-colors duration-500 ${poloTheme === "blue" ? "text-blue-400" : "text-red-400"}`}>📌</span>
                              <span>Banco de Dados, Engenharia de Software</span>
                            </li>
                          </ul>
                        </div>
                        <button
                          onClick={() => {
                            setActiveSyllabus(activeSyllabus === "ads" ? null : "ads");
                          }}
                          className={`w-full mt-6 py-2 font-bold font-sans text-xs rounded-lg transition-all uppercase tracking-wider cursor-pointer border ${
                            poloTheme === "blue"
                              ? "bg-blue-950/30 hover:bg-blue-950/60 text-blue-300 border-blue-500/20 hover:border-blue-500/40"
                              : "bg-red-950/30 hover:bg-red-950/60 text-red-300 border-red-500/20 hover:border-red-500/40"
                          }`}
                        >
                          {activeSyllabus === "ads" ? "« Ocultar matriz curricular" : "📌 Ver matriz curricular »"}
                        </button>
                      </div>

                      {/* CARD 2: IA */}
                      <div className={`rounded-xl border border-white/10 bg-black/40 p-6 flex flex-col justify-between transition-all group ${poloTheme === "blue" ? "hover:border-blue-500/30" : "hover:border-red-500/30"}`}>
                        <div>
                          <div className="text-center mb-4">
                            <span className="text-3xl block mb-2 group-hover:scale-110 transition-transform">🧠</span>
                            <h4 className="font-serif text-xl font-bold text-white uppercase">IA</h4>
                            <p className={`text-[10px] font-sans tracking-widest font-bold uppercase transition-colors duration-500 ${poloTheme === "blue" ? "text-blue-400" : "text-red-400"}`}>INTELIGÊNCIA ARTIFICIAL</p>
                          </div>
                          <ul className="space-y-3 text-xs md:text-sm text-slate-300 border-t border-white/5 pt-4">
                            <li className="flex items-center gap-2">
                              <span className="text-emerald-400">✔️</span>
                              <span>Inteligência Artificial (IA)</span>
                            </li>
                            <li className="flex items-center gap-2">
                              <span className={`transition-colors duration-500 ${poloTheme === "blue" ? "text-blue-400" : "text-red-400"}`}>📌</span>
                              <span>Machine Learning, Redes Neurais</span>
                            </li>
                            <li className="flex items-center gap-2">
                              <span className={`transition-colors duration-500 ${poloTheme === "blue" ? "text-blue-400" : "text-red-400"}`}>📌</span>
                              <span>Processamento de Linguagem Natural</span>
                            </li>
                          </ul>
                        </div>
                        <button
                          onClick={() => {
                            setActiveSyllabus(activeSyllabus === "ia" ? null : "ia");
                          }}
                          className={`w-full mt-6 py-2 font-bold font-sans text-xs rounded-lg transition-all uppercase tracking-wider cursor-pointer border ${
                            poloTheme === "blue"
                              ? "bg-blue-950/30 hover:bg-blue-950/60 text-blue-300 border-blue-500/20 hover:border-blue-500/40"
                              : "bg-red-950/30 hover:bg-red-950/60 text-red-300 border-red-500/20 hover:border-red-500/40"
                          }`}
                        >
                          {activeSyllabus === "ia" ? "« Ocultar grade de IA" : "📌 Explorar grade IA »"}
                        </button>
                      </div>
                    </div>

                    {/* SYLLABUS INTERACTIVE DRAWER */}
                    <AnimatePresence>
                      {activeSyllabus && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          className={`rounded-xl border p-5 overflow-hidden transition-all duration-500 ${
                            poloTheme === "blue"
                              ? "border-blue-500/30 bg-[#040810]"
                              : "border-red-500/30 bg-[#0d0407]"
                          }`}
                        >
                          {activeSyllabus === "ads" ? (
                            <div>
                              <h5 className={`font-serif text-base font-bold mb-3 uppercase transition-colors duration-500 ${poloTheme === "blue" ? "text-blue-400" : "text-red-400"}`}>Matriz Curricular do Ensino Técnico - ADS</h5>
                              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-sans text-slate-300">
                                <div className="p-3 rounded bg-black/40 border border-white/5">
                                  <h6 className="font-bold text-white mb-2 uppercase text-[10px] tracking-wider">1º Ano: Fundamentos</h6>
                                  <ul className="space-y-1.5 list-disc list-inside text-slate-400">
                                    <li>Introdução à Programação (HTML/CSS)</li>
                                    <li>Lógica e Algoritmos</li>
                                    <li>Arquitetura de Computadores</li>
                                  </ul>
                                </div>
                                <div className="p-3 rounded bg-black/40 border border-white/5">
                                  <h6 className="font-bold text-white mb-2 uppercase text-[10px] tracking-wider">2º Ano: Desenvolvimento</h6>
                                  <ul className="space-y-1.5 list-disc list-inside text-slate-400">
                                    <li>Programação JavaScript e Python</li>
                                    <li>Banco de Dados Relacionais</li>
                                    <li>Engenharia de Software Básica</li>
                                  </ul>
                                </div>
                                <div className="p-3 rounded bg-black/40 border border-white/5">
                                  <h6 className="font-bold text-white mb-2 uppercase text-[10px] tracking-wider">3º Ano: Projetos</h6>
                                  <ul className="space-y-1.5 list-disc list-inside text-slate-400">
                                    <li>Desenvolvimento Web Fullstack</li>
                                    <li>Sistemas Operacionais</li>
                                    <li>Projeto Técnico Conclusivo</li>
                                  </ul>
                                </div>
                              </div>
                            </div>
                          ) : (
                            <div>
                              <h5 className={`font-serif text-base font-bold mb-3 uppercase transition-colors duration-500 ${poloTheme === "blue" ? "text-blue-400" : "text-red-400"}`}>Grade Técnica de Inteligência Artificial</h5>
                              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-sans text-slate-300">
                                <div className="p-3 rounded bg-black/40 border border-white/5">
                                  <h6 className="font-bold text-white mb-2 uppercase text-[10px] tracking-wider">Módulo I: Dados</h6>
                                  <ul className="space-y-1.5 list-disc list-inside text-slate-400">
                                    <li>Tratamento de Dados com Python</li>
                                    <li>Fundamentos de Estatística</li>
                                    <li>Lógica para Inteligência Artificial</li>
                                  </ul>
                                </div>
                                <div className="p-3 rounded bg-black/40 border border-white/5">
                                  <h6 className="font-bold text-white mb-2 uppercase text-[10px] tracking-wider">Módulo II: Modelagem</h6>
                                  <ul className="space-y-1.5 list-disc list-inside text-slate-400">
                                    <li>Machine Learning Prático</li>
                                    <li>Modelagem de Redes Neurais</li>
                                    <li>Treinamento de Redes Convolucionais</li>
                                  </ul>
                                </div>
                                <div className="p-3 rounded bg-black/40 border border-white/5">
                                  <h6 className="font-bold text-white mb-2 uppercase text-[10px] tracking-wider">Módulo III: Linguagem & Visão</h6>
                                  <ul className="space-y-1.5 list-disc list-inside text-slate-400">
                                    <li>Processamento de Linguagem Natural</li>
                                    <li>Visão Computacional e Aplicações</li>
                                    <li>Ética e Implementação de Modelos</li>
                                  </ul>
                                </div>
                              </div>
                            </div>
                          )}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* LOCALIZAÇÃO E ATENDIMENTO SECTION */}
                  <div className="flex flex-col gap-6">
                    <div className="text-center">
                      <h3 className="font-serif text-2xl font-black text-white uppercase tracking-tight flex items-center justify-center gap-2">
                        <span>📍</span> LOCALIZAÇÃO E ATENDIMENTO <span>👨‍💼</span>
                      </h3>
                      <div className={`w-16 h-1 mx-auto mt-2 rounded-full transition-colors duration-500 ${poloTheme === "blue" ? "bg-blue-500" : "bg-red-500"}`} />
                    </div>

                    {/* MAP AND INFORMATION */}
                    <div className={`rounded-2xl border bg-black/40 overflow-hidden relative group transition-all duration-500 ${
                      poloTheme === "blue" ? "border-white/10 hover:border-blue-500/30" : "border-white/10 hover:border-red-500/30"
                    }`}>
                      
                      {/* MAP CONTAINER */}
                      <div className="h-64 relative bg-zinc-950 flex items-center justify-center overflow-hidden">
                        {/* Real Interactive Map Iframe styled beautifully for Dark mode */}
                        <iframe
                          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3663.8159826359556!2d-51.4287869!3d-23.4130099!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94eb1303ba67b84f%3A0xcb13e9a4f6cfc79e!2sCol%C3%A9gio%20Estadual%20Unidade%20Polo!5e0!3m2!1spt-BR!2sbr!4v1720442400000!5m2!1spt-BR!2sbr"
                          width="100%"
                          height="100%"
                          style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) contrast(120%) brightness(95%)" }}
                          allowFullScreen={false}
                          loading="lazy"
                          referrerPolicy="no-referrer-when-downgrade"
                          className="absolute inset-0 w-full h-full opacity-60 group-hover:opacity-80 transition-opacity duration-500"
                        ></iframe>
                        
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent pointer-events-none" />

                        {/* INTERACTIVE FLOATING BUTTON */}
                        <a
                          href="https://www.google.com/maps/search/?api=1&query=Col%C3%A9gio+Estadual+Unidade+Polo+Arapongas"
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`relative z-10 px-6 py-3 text-white font-bold font-sans text-xs rounded-xl transition-all flex items-center gap-2 cursor-pointer uppercase tracking-wider shadow-lg ${
                            poloTheme === "blue"
                              ? "bg-blue-600 hover:bg-blue-500 active:bg-blue-700 hover:shadow-blue-500/20"
                              : "bg-red-600 hover:bg-red-500 active:bg-red-700 hover:shadow-red-500/20"
                          }`}
                        >
                          <span>📍 Clique aqui para ir para o local exato 🔍</span>
                        </a>

                        {/* WATERMARK */}
                        <span className="absolute bottom-3 left-1/2 -translate-x-1/2 text-[9px] font-mono text-white/40 tracking-wider bg-black/60 px-2 py-1 rounded">
                          🔽 Clique na área acima para ampliar o mapa 🔽
                        </span>
                      </div>

                      {/* DETAILS (ADDRESS, CONTACT, HOURS) */}
                      <div className={`p-6 md:p-8 border-t border-white/10 transition-colors duration-500 ${
                        poloTheme === "blue" ? "bg-[#040810]" : "bg-[#0d0406]"
                      }`}>
                        
                        {/* OFFICIAL ADDRESS */}
                        <div className="mb-8 border-b border-white/5 pb-6 flex items-start gap-3">
                          <span className={`text-2xl mt-1 transition-colors duration-500 ${poloTheme === "blue" ? "text-blue-400" : "text-red-400"}`}>📌</span>
                          <div>
                            <h5 className={`font-serif text-sm font-bold uppercase tracking-wider mb-1 transition-colors duration-500 ${
                              poloTheme === "blue" ? "text-blue-400" : "text-red-400"
                            }`}>Endereço oficial:</h5>
                            <p className="text-sm md:text-base text-slate-100 font-bold">R. Pavão, 831 - Centro, Arapongas - PR, 86700-215</p>
                            <p className="text-xs text-slate-400 mt-1 flex items-center gap-1.5">
                              <span className={`w-1.5 h-1.5 rounded-full transition-colors duration-500 ${poloTheme === "blue" ? "bg-blue-500" : "bg-red-500"}`} />
                              Colégio Estadual Unidade Polo
                            </p>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
                          
                          {/* CONTACT */}
                          <div className="bg-black/30 border border-white/5 p-5 rounded-xl">
                            <h5 className="font-serif text-base font-bold text-white mb-4 flex items-center gap-2">
                              <span>📞</span> Contato
                            </h5>
                            <div className="space-y-3">
                              <div className={`p-3 rounded-lg flex items-center justify-between transition-all border ${
                                poloTheme === "blue"
                                  ? "bg-blue-950/20 border-blue-500/10 group-hover:border-blue-500/30"
                                  : "bg-red-950/20 border-red-500/10 group-hover:border-red-500/30"
                              }`}>
                                <span className={`font-mono text-sm font-bold transition-colors duration-500 ${
                                  poloTheme === "blue" ? "text-blue-300" : "text-red-300"
                                }`}>(43) 3274-4471</span>
                                <a href="tel:4332744471" className={`text-[10px] font-sans hover:underline uppercase tracking-wider transition-colors duration-500 ${
                                  poloTheme === "blue" ? "text-blue-400" : "text-red-400"
                                }`}>[ Ligar Agora ]</a>
                              </div>
                              <div className="flex items-center gap-2 p-2 bg-black/20 rounded border border-white/5 text-xs text-slate-300">
                                <span>📧</span>
                                <span className="font-mono">contato@colegiopolo.pr.edu.br</span>
                              </div>
                            </div>
                          </div>

                          {/* HOURS */}
                          <div className="bg-black/30 border border-white/5 p-5 rounded-xl">
                            <h5 className="font-serif text-base font-bold text-white mb-4 flex items-center gap-2">
                              <span>⏰</span> Horário de funcionamento
                            </h5>
                            <div className="space-y-2 text-xs md:text-sm font-sans text-slate-300">
                              {[
                                { day: "segunda-feira", hours: "07:30–11:30, 13:00–17:00", open: true },
                                { day: "terça-feira", hours: "07:30–11:30, 13:00–17:00", open: true },
                                { day: "quarta-feira", hours: "07:30–11:30, 13:00–17:00", open: true },
                                { day: "quinta-feira", hours: "07:30–11:30, 13:00–17:00", open: true },
                                { day: "sexta-feira", hours: "07:30–11:30, 13:00–17:00", open: true },
                                { day: "sábado", hours: "Fechado", open: false },
                                { day: "domingo", hours: "Fechado", open: false },
                              ].map((item) => (
                                <div key={item.day} className="flex justify-between items-center py-1 border-b border-white/5 last:border-0 font-sans">
                                  <span className="capitalize font-bold text-slate-400">{item.day}</span>
                                  <span className={`font-mono text-xs ${item.open ? "text-slate-100" : `font-bold ${poloTheme === "blue" ? "text-blue-400" : "text-red-400"}`}`}>
                                    {item.hours}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>

                        </div>

                      </div>

                    </div>

                  </div>

                </div>
              ) : (
                <>
                  {/* SEARCH BAR */}
                  <div className="relative">
                    <Search className="absolute left-3 top-3.5 w-4 h-4 text-white/40" />
                    <input
                      type="text"
                      placeholder="Pesquisar nos arquivos confidenciais do Planeta Diário..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 focus:border-cyan-500 rounded-xl py-3 pl-10 pr-4 text-sm text-white placeholder:text-white/30 focus:outline-none focus:ring-1 focus:ring-cyan-500/50 transition-all"
                    />
                  </div>

                  {/* PROJECTS STAGGERED LIST WITH TYPING DESCRIPTION */}
                  {filteredProjects.length === 0 ? (
                    <div className="text-center py-16 bg-white/5 rounded-2xl border border-white/10">
                      <p className="text-lg font-serif text-white/50">Nenhuma manchete catalogada nesta categoria.</p>
                      <p className="text-xs text-white/30 mt-2 font-mono">Tente refinar sua pesquisa ou selecione "Todos".</p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {filteredProjects.map((proj) => {
                        const isSelected = selectedProject?.id === proj.id;
                        return (
                          <motion.div
                            key={proj.id}
                            layout
                            whileHover={{ y: -4 }}
                            transition={{ duration: 0.3 }}
                            onClick={() => setSelectedProject(proj)}
                            className={`cursor-pointer rounded-xl overflow-hidden border transition-all text-left flex flex-col justify-between newspaper-border ${
                              isSelected 
                                ? generalTheme === "blue"
                                  ? "bg-[#070b14] border-cyan-400/40 shadow-lg krypton-glow-blue" 
                                  : "bg-[#141416] border-white/30 shadow-lg shadow-white/10"
                                : "bg-[#0c0c0e] border-white/10 hover:border-white/20"
                            }`}
                          >
                            {/* Card Image Header */}
                            <div className="h-44 overflow-hidden relative group">
                              <img 
                                src={proj.image} 
                                alt={proj.title} 
                                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                                referrerPolicy="no-referrer"
                              />
                              <div className="absolute top-2 right-2 bg-black/90 text-amber-400 border border-white/10 px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase">
                                {proj.category}
                              </div>
                              
                              {/* Daily Planet watermark */}
                              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-transparent to-transparent" />
                              <div className="absolute bottom-2 left-3">
                                <span className="text-[10px] font-mono text-white/50 uppercase tracking-widest">{proj.date}</span>
                              </div>
                            </div>

                            {/* Card Body */}
                            <div className="p-5 flex-1 flex flex-col justify-between">
                              <div>
                                {/* Newspaper Headline visual */}
                                <p className="font-serif text-xs font-black tracking-wider text-red-400 uppercase mb-1 line-clamp-1 border-b border-dashed border-white/10 pb-1">
                                  {proj.headline}
                                </p>
                                
                                <h4 className="font-serif text-lg font-bold text-white group-hover:text-amber-400 transition-colors mt-2 mb-2">
                                  {proj.title}
                                </h4>

                                <p className="text-xs text-white/50 font-sans italic mb-3">
                                  {proj.byline}
                                </p>
                              </div>

                              <div className="pt-4 border-t border-white/10 mt-auto">
                                {/* Project tags */}
                                <div className="flex flex-wrap gap-1 mb-4">
                                  {proj.tags.map((tag) => (
                                    <span key={tag} className="text-[10px] font-sans px-2 py-0.5 bg-white/5 border border-white/10 text-white/50 rounded">
                                      #{tag}
                                    </span>
                                  ))}
                                </div>

                                <a
                                  href={proj.link || "#"}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                  }}
                                  className="w-full py-2.5 bg-black hover:bg-zinc-900 text-white hover:text-yellow-400 font-bold rounded-lg border-2 border-zinc-800 hover:border-amber-500 text-xs font-sans uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-md shadow-black hover:shadow-amber-500/10 cursor-pointer group"
                                >
                                  <span className="font-serif font-black bg-gradient-to-br from-yellow-400 to-amber-500 text-red-600 rounded-full w-4 h-4 flex items-center justify-center text-[10px] shadow-sm select-none border border-red-600 group-hover:scale-110 transition-transform">S</span>
                                  <span>Abrir Projeto</span>
                                  <ExternalLink className="w-3.5 h-3.5 text-zinc-500 group-hover:text-yellow-400 transition-colors" />
                                </a>
                              </div>
                            </div>
                          </motion.div>
                        );
                      })}
                    </div>
                  )}

                  {/* 4. CHLOE SULLIVAN / CHIEF EDITOR DETAILED VIEW (Interactive Typewriter Output) */}
                  {selectedProject && (
                    <div className="bg-[#0c0c0e] border border-white/10 rounded-2xl p-6 md:p-8 text-left relative overflow-hidden">
                      <div className="absolute top-3 right-4 flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                        <span className="font-sans text-[10px] text-white/40">MÁQUINA DE ESCREVER ATIVA</span>
                      </div>

                      <p className="text-xs font-sans text-amber-500 uppercase tracking-widest mb-1">[ ARQUIVO DE REDAÇÃO DETALHADA ]</p>
                      
                      {/* Big Headline */}
                      <h3 className="font-serif text-3xl font-black text-white tracking-tight leading-tight uppercase border-b-4 border-white/25 pb-3 mb-4">
                        {selectedProject.headline}
                      </h3>

                      <div className="flex flex-wrap justify-between items-center text-xs font-sans text-white/50 mb-6 gap-2">
                        <div>
                          <span>MATÉRIA PRINCIPAL: </span>
                          <strong className="text-white uppercase">{selectedProject.title}</strong>
                        </div>
                        <div>
                          <span>DATA DE ARQUIVO: </span>
                          <strong className="text-white">{selectedProject.date}</strong>
                        </div>
                      </div>

                      {/* TYPING INTRO COMPONENT */}
                      <div className="bg-black/40 border border-white/10 p-5 rounded-xl mb-6 relative">
                        <p className="text-xs font-sans text-white/35 mb-2 uppercase">Lançamento de Teletipo:</p>
                        <Typewriter text={selectedProject.description} speed={12} />
                      </div>

                      {/* Additional Action triggers */}
                      <div className="flex flex-col sm:flex-row gap-3">
                        <a
                          href={selectedProject.link || "#"}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 py-3 px-5 bg-black hover:bg-zinc-900 text-white hover:text-yellow-400 font-bold font-sans text-xs rounded-lg transition-all text-center uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer border-2 border-zinc-800 hover:border-amber-500 shadow-lg shadow-black hover:shadow-amber-500/10 group"
                        >
                          <span className="font-serif font-black bg-gradient-to-br from-yellow-400 to-amber-500 text-red-600 rounded-full w-5 h-5 flex items-center justify-center text-xs shadow-md select-none border border-red-600 group-hover:scale-110 transition-transform">S</span>
                          <span>Abrir Projeto Externo</span>
                          <ExternalLink className="w-4 h-4 text-zinc-500 group-hover:text-yellow-400 transition-colors" />
                        </a>
                        
                        <button
                          onClick={() => alert(`Iniciando simulação de ${selectedProject.title} no terminal da Watchtower...`)}
                          className="flex-1 py-3 px-5 bg-slate-900 hover:bg-slate-850 text-slate-200 font-bold font-mono text-xs rounded-lg transition-all border border-slate-800 hover:border-slate-700 uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer"
                        >
                          <Cpu className="w-4 h-4 text-emerald-400" />
                          Verificar Depuração de Código
                        </button>
                      </div>
                    </div>
                  )}
                </>
              )}

            </section>

            {/* RIGHT COLUMN: SUPERHERO WIDGETS (4 Columns) */}
            <aside className="lg:col-span-4 flex flex-col gap-8">
              
              {/* GREEN ARROW HIGHTECH PANEL (FOTOS 11, 12, 13, 14 CSS) */}
              <div className={`rounded-2xl p-6 text-left relative overflow-hidden transition-all duration-500 ${
                selectedCategory === "Colégio Unidade Polo"
                  ? poloTheme === "blue"
                    ? "bg-gradient-to-br from-[#060a12] via-[#010205] to-[#03050c] border-2 border-blue-500/40 krypton-glow-blue"
                    : "bg-gradient-to-br from-[#100608] via-[#050102] to-[#0c0305] border-2 border-red-500/40 krypton-glow-red"
                  : generalTheme === "blue"
                    ? "bg-[#0c0c0e] border border-blue-500/20 shadow-lg shadow-blue-500/5"
                    : "bg-[#0c0c0e] border border-white/10 shadow-lg"
              }`}>
                
                {/* Arrow visual decor */}
                <div className="absolute top-2 right-2 flex gap-1">
                  <div className={`w-1.5 h-1.5 rounded-full animate-ping ${
                    selectedCategory === "Colégio Unidade Polo"
                      ? poloTheme === "blue" ? "bg-blue-500" : "bg-red-500"
                      : generalTheme === "blue" ? "bg-blue-500" : "bg-zinc-500"
                  }`} />
                  <span className={`text-[8px] font-mono transition-colors ${
                    selectedCategory === "Colégio Unidade Polo"
                      ? poloTheme === "blue" ? "text-blue-400" : "text-red-400"
                      : generalTheme === "blue" ? "text-blue-400" : "text-zinc-500"
                  }`}>
                    {selectedCategory === "Colégio Unidade Polo" ? "POLO TECH LAB" : "NEUTRAL PORTFOLIO WIDGET"}
                  </span>
                </div>

                {/* ARCHERY TARGET INTERACTIVE GAME */}
                <div className={`border p-4 rounded-xl mb-4 text-center mt-4 transition-all duration-500 ${
                  selectedCategory === "Colégio Unidade Polo"
                    ? poloTheme === "blue"
                      ? "bg-[#03050c]/80 border-blue-500/20"
                      : "bg-[#0c0305]/80 border-red-500/20"
                    : generalTheme === "blue"
                      ? "bg-[#03050c]/80 border-blue-500/20"
                      : "bg-black/40 border-white/5"
                }`}>
                  <div className="mb-2.5">
                    <span className={`text-[10px] font-mono font-bold uppercase tracking-widest px-2.5 py-1 rounded-full border ${
                      selectedCategory === "Colégio Unidade Polo"
                        ? poloTheme === "blue"
                          ? "bg-blue-500/10 border-blue-500/30 text-blue-400 shadow-[0_0_10px_rgba(59,130,246,0.15)]"
                          : "bg-red-500/10 border-red-500/30 text-red-400 shadow-[0_0_10px_rgba(239,68,68,0.15)]"
                        : generalTheme === "blue"
                          ? "bg-blue-500/10 border-blue-500/30 text-blue-400 shadow-[0_0_10px_rgba(59,130,246,0.15)]"
                          : "bg-zinc-500/10 border-zinc-500/30 text-zinc-400"
                    }`}>
                      🎮 mini game "frases motivacional"
                    </span>
                  </div>
                  <p className={`text-[10px] font-mono mb-3 uppercase tracking-wider transition-colors ${
                    selectedCategory === "Colégio Unidade Polo"
                      ? poloTheme === "blue" ? "text-blue-400" : "text-red-400"
                      : generalTheme === "blue" ? "text-blue-400" : "text-zinc-400"
                  }`}>
                    {selectedCategory === "Colégio Unidade Polo" ? "MIRA DO SATÉLITE DA ESCOLA" : "MIRA DO SATÉLITE NEUTRO"}
                  </p>
                  
                  {/* The 3 dynamic target buttons */}
                  <div className="flex justify-around items-center my-4 gap-2">
                    {[1, 2, 3].map((num) => {
                      const isHit = arrowTargetsHit.includes(num);
                      const isPolo = selectedCategory === "Colégio Unidade Polo";
                      return (
                        <button
                          key={num}
                          onClick={() => shootTarget(num)}
                          className={`relative w-12 h-12 rounded-full border-4 flex items-center justify-center transition-all transform hover:scale-110 active:scale-95 cursor-pointer ${
                            isHit 
                              ? isPolo
                                ? poloTheme === "blue"
                                  ? "bg-blue-950 border-blue-500 text-blue-300 cursor-default"
                                  : "bg-red-950 border-red-500 text-red-300 cursor-default" 
                                : generalTheme === "blue"
                                  ? "bg-blue-950 border-blue-500 text-blue-300 cursor-default"
                                  : "bg-zinc-800 border-zinc-500 text-zinc-200 cursor-default"
                              : isPolo
                                ? poloTheme === "blue"
                                  ? "bg-[#0b0e14] border-blue-700 hover:border-blue-500 text-blue-500 hover:text-blue-300 animate-pulse"
                                  : "bg-[#140b0e] border-red-700 hover:border-red-500 text-red-500 hover:text-red-300 animate-pulse"
                                : generalTheme === "blue"
                                  ? "bg-[#0b0e14] border-blue-700 hover:border-blue-500 text-blue-500 hover:text-blue-300 animate-pulse"
                                  : "bg-[#141517] border-zinc-700 hover:border-zinc-500 text-zinc-500 hover:text-zinc-300"
                          }`}
                        >
                          <Crosshair className="w-6 h-6" />
                          <span className="absolute text-[8px] font-mono font-black bottom-1">{num}</span>
                          {isHit && (
                             <span className="absolute -top-1 -right-1 text-xs">🎯</span>
                          )}
                        </button>
                      );
                    })}
                  </div>

                  <div className={`text-[11px] font-mono p-2 rounded h-10 flex items-center justify-center transition-all duration-500 ${
                    selectedCategory === "Colégio Unidade Polo"
                      ? poloTheme === "blue"
                        ? "bg-blue-950/20 border border-blue-900/30 text-blue-200/90"
                        : "bg-red-950/20 border border-red-900/30 text-red-200/90"
                      : generalTheme === "blue"
                        ? "bg-blue-950/20 border border-blue-900/30 text-blue-200/90"
                        : "bg-zinc-900/50 border border-zinc-800/30 text-zinc-400"
                  }`}>
                    {arrowStatusText}
                  </div>
                </div>

                {/* Secret content unlocked via Green Arrow target shooting */}
                <AnimatePresence>
                  {greenArrowUnlockedSecrets && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className={`border-2 p-5 rounded-xl space-y-4 transition-all duration-500 ${
                        selectedCategory === "Colégio Unidade Polo"
                          ? poloTheme === "blue"
                            ? "bg-blue-950/40 border-blue-500/50 text-blue-100"
                            : "bg-red-950/40 border-red-500/50 text-red-100"
                          : generalTheme === "blue"
                            ? "bg-blue-950/40 border-blue-500/50 text-blue-100"
                            : "bg-zinc-900/60 border border-white/10 text-zinc-200"
                      }`}
                    >
                      <div className={`flex items-center gap-2 border-b pb-2 ${
                        selectedCategory === "Colégio Unidade Polo"
                          ? poloTheme === "blue" ? "border-blue-500/30" : "border-red-500/30"
                          : generalTheme === "blue" ? "border-blue-500/30" : "border-white/10"
                      }`}>
                        <span className="text-xl">✨</span>
                        <h4 className={`font-serif text-sm font-bold uppercase tracking-wider transition-colors ${
                          selectedCategory === "Colégio Unidade Polo"
                            ? poloTheme === "blue" ? "text-blue-400" : "text-red-400"
                            : generalTheme === "blue" ? "text-blue-400" : "text-zinc-300"
                        }`}>
                          Mensagem Motivacional Desbloqueada
                        </h4>
                      </div>
                      
                      <div className={`py-3 px-4 rounded-lg italic font-serif text-sm text-center leading-relaxed shadow-inner transition-all duration-500 ${
                        selectedCategory === "Colégio Unidade Polo"
                          ? poloTheme === "blue"
                            ? "bg-black/50 border border-blue-500/20 text-blue-200"
                            : "bg-black/50 border border-red-500/20 text-red-200"
                          : generalTheme === "blue"
                            ? "bg-black/50 border border-blue-500/20 text-blue-200"
                            : "bg-black/40 border border-white/5 text-zinc-300"
                      }`}>
                        "{motivationalPhrase}"
                      </div>

                      <div className="flex gap-2">
                        <button
                          onClick={() => {
                            const randomIndex = Math.floor(Math.random() * motivationalPhrases.length);
                            setMotivationalPhrase(motivationalPhrases[randomIndex]);
                          }}
                          className={`flex-1 py-2 font-mono text-[10px] font-bold rounded uppercase cursor-pointer transition-all flex items-center justify-center gap-1 border ${
                            selectedCategory === "Colégio Unidade Polo"
                              ? poloTheme === "blue"
                                ? "bg-blue-800 hover:bg-blue-700 border-blue-500/35 text-white"
                                : "bg-red-800 hover:bg-red-700 border-red-500/35 text-white"
                              : generalTheme === "blue"
                                ? "bg-blue-800 hover:bg-blue-700 border-blue-500/35 text-white"
                                : "bg-zinc-700 hover:bg-zinc-600 border-white/10 text-zinc-100"
                          }`}
                        >
                          <span>🔄 Nova Frase</span>
                        </button>
                        <button 
                          onClick={resetArcheryTargets}
                          className="flex-1 py-2 bg-zinc-900 hover:bg-zinc-800 text-slate-400 border border-white/5 font-mono text-[10px] font-bold rounded uppercase cursor-pointer transition-all"
                        >
                          Limpar Alvos
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Micro design indicators */}
                <div className={`mt-4 pt-3 border-t flex justify-between text-[10px] font-mono transition-all duration-500 ${
                  selectedCategory === "Colégio Unidade Polo"
                    ? poloTheme === "blue"
                      ? "border-blue-950 text-blue-500/70"
                      : "border-red-950 text-red-500/70"
                    : generalTheme === "blue"
                      ? "border-blue-950 text-blue-500/70"
                      : "border-zinc-800/50 text-zinc-600"
                }`}>
                  <span>DISPOSITIVO: CROSSBOW MK VII</span>
                  <span>STATUS: CARREGADO</span>
                </div>
              </div>

              {/* CLARK KENT DAILY LIFE - EXTRA JOURNALIST BIO */}
              <div className="bg-[#0c0c0e] border border-white/10 rounded-2xl p-6 text-left relative overflow-hidden">
                <div className="absolute -top-10 -right-10 w-32 h-32 bg-amber-500/5 rounded-full blur-2xl" />
                
                <h3 className="font-serif text-xl font-bold text-white uppercase mb-3 border-b border-white/10 pb-2">
                  Sobre o Repórter
                </h3>
                
                {/* Vintage styled portrait of Welling or description */}
                <div className="flex gap-4 items-start mb-4">
                  <div className="w-16 h-16 rounded-lg bg-[#050508] border border-white/10 shrink-0 flex items-center justify-center font-serif text-3xl font-black text-amber-500">
                    EF
                  </div>
                  <div>
                    <h4 className="font-serif font-bold text-white">Eudson Felipe</h4>
                    <p className="text-xs text-amber-500 font-sans tracking-wide">Estudante & Desenvolvedor</p>
                    <p className="text-[10px] text-white/50">Colégio Estadual Unidade Polo de Arapongas</p>
                  </div>
                </div>

                <p className="text-xs text-white/70 leading-relaxed mb-4 font-sans">
                  Estudante ativo do <strong>Colégio Estadual Unidade Polo de Arapongas</strong>, desenvolvendo projetos inovadores em JavaScript, HTML, Python e apresentações interativas, aplicando tecnologia para resolver desafios e criar o futuro.
                </p>

                <div className="bg-black/50 p-3 rounded-lg border border-white/10">
                  <span className="text-[10px] font-sans text-amber-500 block mb-1 uppercase tracking-wider">LEMA ESTUDANTIL:</span>
                  <p className="text-xs font-serif italic text-white/60">"A educação e a tecnologia caminham juntas para abrir novos horizontes e transformar o conhecimento em soluções reais."</p>
                </div>
              </div>

              {/* SMALLVILLE CRYPTO METEOR DATABASE */}
              <div className="bg-[#0c0c0e] border border-white/10 rounded-2xl p-6 text-left">
                <h3 className="font-serif text-lg font-bold text-white uppercase mb-3 flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                  Banco de Radiação de Meteoros
                </h3>
                <p className="text-xs text-white/50 mb-4 font-sans">
                  Arquivos secretos de Clark Kent identificando mutações genéticas causadas por fragmentos verdes em Smallville:
                </p>

                <div className="space-y-3 font-mono text-xs">
                  <div className="flex justify-between items-center p-2 bg-white/5 rounded border border-white/10">
                    <span className="text-emerald-400 font-bold">KRYPTONITA VERDE</span>
                    <span className="text-red-400">Enfraquecimento / Dor</span>
                  </div>
                  <div className="flex justify-between items-center p-2 bg-white/5 rounded border border-white/10">
                    <span className="text-red-500 font-bold">KRYPTONITA VERMELHA</span>
                    <span className="text-red-300">Inibição Reduzida</span>
                  </div>
                  <div className="flex justify-between items-center p-2 bg-white/5 rounded border border-white/10">
                    <span className="text-blue-400 font-bold">KRYPTONITA AZUL</span>
                    <span className="text-slate-300">Anulação de Poderes</span>
                  </div>
                  <div className="flex justify-between items-center p-2 bg-white/5 rounded border border-white/10">
                    <span className="text-purple-400 font-bold">KRYPTONITA PRETA</span>
                    <span className="text-slate-300">Divisão de Corpos</span>
                  </div>
                </div>
              </div>

            </aside>
          </main>

          {/* REALTIME AUDIO AND INTERACTIVE FOOTER */}
          <footer className="bg-[#0a0a0c] border-t-2 border-white/10 py-8 text-center text-white/40 text-xs font-sans px-4">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="text-left">
                <p className="font-serif text-white font-bold">© 2026 PLANETA DIÁRIO INC.</p>
                <p className="text-[11px] text-white/30">Desenvolvido em homenagem à série histórica de Smallville.</p>
              </div>
              <div className="flex items-center gap-4">
                <a href="#" onClick={(e) => { e.preventDefault(); setIsUnlocked(false); }} className="text-red-400 hover:underline">Sair da Fortaleza 🔒</a>
              </div>
            </div>
          </footer>

        </motion.div>
      )}

    </div>
  );
}
