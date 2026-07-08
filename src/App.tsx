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
  Crosshair
} from "lucide-react";
import { projectsData, photosData, Project } from "./data";
import { Typewriter } from "./components/Typewriter";

export default function App() {
  // Authentication & State (Initialized to true to skip login page, but supports back-compat if needed)
  const [isUnlocked, setIsUnlocked] = useState(true);
  const [passcode, setPasscode] = useState("");
  const [loginError, setLoginError] = useState("");
  const [isActivatingKey, setIsActivatingKey] = useState(false);

  // Portfolio Navigation & Filtering
  const [selectedCategory, setSelectedCategory] = useState("Todos");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProject, setSelectedProject] = useState<Project | null>(projectsData[0]);

  // Green Arrow Interactivity
  const [arrowTargetsHit, setArrowTargetsHit] = useState<number[]>([]);
  const [greenArrowUnlockedSecrets, setGreenArrowUnlockedSecrets] = useState(false);
  const [arrowStatusText, setArrowStatusText] = useState("Aguardando disparo de flecha...");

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
    if (arrowTargetsHit.includes(targetId)) return;
    
    const nextHits = [...arrowTargetsHit, targetId];
    setArrowTargetsHit(nextHits);

    // Dynamic responses from Green Arrow
    if (targetId === 1) {
      setArrowStatusText("🎯 Alvo 1 Atingido! Descriptografando comunicações criptografadas de Oliver Queen...");
    } else if (targetId === 2) {
      setArrowStatusText("🎯 Alvo 2 Neutralizado! Carregando esquemas do Capuz de Couro e flechas de pulso eletromagnético...");
    } else if (targetId === 3) {
      setArrowStatusText("🎯 Alvo 3 Derrubado! Acessando arquivos secretos sobre os experimentos da LuthorCorp...");
    }

    if (nextHits.length === 3) {
      setGreenArrowUnlockedSecrets(true);
      setArrowStatusText("🏹 EXCELENTE DISPARO! Todos os alvos derrubados. Dossiê Secreto do Arqueiro Verde Desbloqueado abaixo!");
    }
  };

  const resetArcheryTargets = () => {
    setArrowTargetsHit([]);
    setGreenArrowUnlockedSecrets(false);
    setArrowStatusText("Arco tensionado. Mire nos alvos rotativos!");
  };

  // Categories list exactly as requested
  const categories = [
    { name: "Todos", icon: Globe, color: "text-blue-400" },
    { name: "HTML", icon: Code, color: "text-amber-500" },
    { name: "JS", icon: Cpu, color: "text-yellow-400" },
    { name: "Python", icon: Code, color: "text-blue-500" },
    { name: "Redações Apresentações", icon: FileText, color: "text-purple-400" },
    { name: "PORTIFOLIO-2025", icon: Archive, color: "text-emerald-500" },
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
                
                {/* Decorative Planet Globe Indicator */}
                <div className="absolute right-4 top-0 hidden lg:block text-right">
                  <p className="text-[9px] font-sans text-white/40 uppercase tracking-widest">Estágio de Jornalismo</p>
                  <p className="text-xs font-serif italic text-emerald-400">Clark Kent & Lois Lane</p>
                  <p className="text-[9px] font-sans text-white/40 tracking-wider">Mesa de Redação 3</p>
                </div>

                <div className="absolute left-4 top-0 hidden lg:flex items-center gap-2">
                  <div className="p-2 bg-emerald-950/20 border border-emerald-500/30 rounded-lg">
                    <Target className="w-5 h-5 text-emerald-400 animate-pulse" />
                  </div>
                  <div className="text-left">
                    <p className="text-[10px] font-sans text-emerald-400 tracking-wider">ARQUEIRO VERDE ATIVO</p>
                    <p className="text-xs font-serif text-slate-300">Vigilância Sincronizada</p>
                  </div>
                </div>

                {/* Main Logo Title */}
                <div className="inline-block relative">
                  <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter text-white uppercase daily-planet-border px-6 py-2 border-white/20 inline-block">
                    PLANETA DIÁRIO
                  </h1>
                  <span className="absolute -bottom-3 right-4 bg-[#0a0a0c] px-3 text-xs font-sans tracking-[0.3em] font-bold text-amber-500">
                    O JORNAL DE METRÓPOLIS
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
                    const count = cat.name === "Todos"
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
              <div className="border-b-2 border-white/10 pb-3 flex justify-between items-end">
                <div>
                  <p className="text-[10px] font-sans text-amber-500 uppercase tracking-widest">Categoria Selecionada</p>
                  <h3 className="font-serif text-3xl font-black text-white uppercase">
                    Seção: {selectedCategory}
                  </h3>
                </div>
                <div className="text-right">
                  <span className="text-xs font-sans text-white/70 bg-white/5 px-3 py-1 rounded border border-white/10">
                    {filteredProjects.length} {filteredProjects.length === 1 ? "Manchete Encontrada" : "Manchetes Encontradas"}
                  </span>
                </div>
              </div>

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
                            ? "bg-[#070b14] border-cyan-400/40 shadow-lg krypton-glow-blue" 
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

            </section>

            {/* RIGHT COLUMN: SUPERHERO WIDGETS (4 Columns) */}
            <aside className="lg:col-span-4 flex flex-col gap-8">
              
              {/* GREEN ARROW HIGHTECH PANEL (FOTOS 11, 12, 13, 14 CSS) */}
              <div className="green-arrow-card rounded-2xl p-6 text-left relative overflow-hidden krypton-glow-green">
                
                {/* Arrow visual decor */}
                <div className="absolute top-2 right-2 flex gap-1">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                  <span className="text-[8px] font-mono text-emerald-400">QUEEN INDUSTRIES TECH</span>
                </div>

                <div className="flex items-center gap-2 mb-4">
                  <Target className="w-6 h-6 text-emerald-400" />
                  <h3 className="font-serif text-xl font-bold text-emerald-300 uppercase tracking-tight">
                    Arqueiro Verde (Oliver Queen)
                  </h3>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed mb-4">
                  Oliver Queen monitora Metropolis através de satélites criptografados. <strong className="text-emerald-400">Atire com suas flechas virtuais</strong> nos 3 alvos abaixo para descriptografar os segredos e as fotos dele (Fotos 11, 12, 13, 14)!
                </p>

                {/* ARCHERY TARGET INTERACTIVE GAME */}
                <div className="bg-[#070c12]/80 border border-emerald-500/20 p-4 rounded-xl mb-4 text-center">
                  <p className="text-[10px] font-mono text-emerald-400 mb-3 uppercase tracking-wider">MIRA DO SATÉLITE DA LIGA</p>
                  
                  {/* The 3 dynamic target buttons */}
                  <div className="flex justify-around items-center my-4 gap-2">
                    {[1, 2, 3].map((num) => {
                      const isHit = arrowTargetsHit.includes(num);
                      return (
                        <button
                          key={num}
                          onClick={() => shootTarget(num)}
                          className={`relative w-12 h-12 rounded-full border-4 flex items-center justify-center transition-all transform hover:scale-110 active:scale-95 cursor-pointer ${
                            isHit 
                              ? "bg-emerald-950 border-emerald-500 text-emerald-300 cursor-default" 
                              : "bg-[#141b2c] border-red-500 hover:border-emerald-400 text-red-400 hover:text-emerald-300 animate-pulse"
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

                  <div className="text-[11px] font-mono bg-emerald-950/20 border border-emerald-900/30 p-2 rounded text-emerald-200/90 h-10 flex items-center justify-center">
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
                      className="bg-[#052e16]/30 border border-emerald-500/40 p-4 rounded-xl text-xs space-y-2 text-emerald-200"
                    >
                      <p className="font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1">
                        <Info className="w-3.5 h-3.5" /> Dossiê Confidencial Liberado:
                      </p>
                      <p><strong>Oliver Queen:</strong> Bilionário, playboy e vigilante. Ele financia e coordena a Liga da Justiça das sombras de Metrópolis.</p>
                      <p><strong>Fotos Vinculadas:</strong> Use o mini-galpão secreto na galeria de dossiês abaixo para visualizar as fotos do uniforme do Arqueiro (Fotos 11 a 14) em alta resolução.</p>
                      <button 
                        onClick={resetArcheryTargets}
                        className="w-full mt-2 py-1.5 bg-emerald-800 hover:bg-emerald-700 text-white font-mono text-[10px] rounded uppercase cursor-pointer"
                      >
                        Resetar Alvos de Tiro
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Micro design indicators */}
                <div className="mt-4 pt-3 border-t border-emerald-950 flex justify-between text-[10px] font-mono text-emerald-500/70">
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
