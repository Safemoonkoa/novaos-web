import { useState } from "react";
import {
  Monitor, Brain, Shield, Zap, Eye, Mic, Database, Puzzle,
  GitBranch, Star, Terminal, ChevronRight, Globe, Check, ArrowRight
} from "lucide-react";

// ─── i18n ──────────────────────────────────────────────────────────────────
const LANGS: Record<string, string> = {
  en: "English", es: "Español", zh: "中文", fr: "Français", de: "Deutsch",
};

const T: Record<string, Record<string, string>> = {
  tagline: {
    en: "The desktop AI that sees, thinks and acts on your computer",
    es: "La IA de escritorio que ve, piensa y actúa en tu computadora",
    zh: "能看、能思考、能操作你电脑的桌面AI",
    fr: "L'IA de bureau qui voit, pense et agit sur votre ordinateur",
    de: "Die Desktop-KI, die sieht, denkt und auf Ihrem Computer handelt",
  },
  subtitle: {
    en: "Fully local. No cloud. No limits.",
    es: "100% local. Sin nube. Sin límites.",
    zh: "完全本地运行。无需云端。无限可能。",
    fr: "Entièrement local. Sans cloud. Sans limites.",
    de: "Vollständig lokal. Keine Cloud. Keine Grenzen.",
  },
  cta_github: {
    en: "View on GitHub",
    es: "Ver en GitHub",
    zh: "在 GitHub 查看",
    fr: "Voir sur GitHub",
    de: "Auf GitHub ansehen",
  },
  cta_docs: {
    en: "Read the Docs",
    es: "Leer la documentación",
    zh: "阅读文档",
    fr: "Lire la documentation",
    de: "Dokumentation lesen",
  },
  features_title: {
    en: "Everything your computer needs. Nothing it doesn't.",
    es: "Todo lo que tu computadora necesita. Nada más.",
    zh: "你的电脑需要的一切，仅此而已。",
    fr: "Tout ce dont votre ordinateur a besoin. Rien de plus.",
    de: "Alles, was Ihr Computer braucht. Nichts, was er nicht braucht.",
  },
  install_title: {
    en: "Up and running in 60 seconds",
    es: "En funcionamiento en 60 segundos",
    zh: "60秒内启动运行",
    fr: "Opérationnel en 60 secondes",
    de: "In 60 Sekunden einsatzbereit",
  },
  modes_title: {
    en: "Three powerful modes",
    es: "Tres modos poderosos",
    zh: "三种强大模式",
    fr: "Trois modes puissants",
    de: "Drei leistungsstarke Modi",
  },
  roadmap_title: {
    en: "Roadmap",
    es: "Hoja de ruta",
    zh: "路线图",
    fr: "Feuille de route",
    de: "Roadmap",
  },
  footer_star: {
    en: "Star NovaOS on GitHub if you believe AI should live on your desktop.",
    es: "Dale una estrella a NovaOS en GitHub si crees que la IA debe vivir en tu escritorio.",
    zh: "如果你相信AI应该在桌面上运行，请在GitHub上给NovaOS加星。",
    fr: "Donnez une étoile à NovaOS sur GitHub si vous pensez que l'IA doit vivre sur votre bureau.",
    de: "Geben Sie NovaOS auf GitHub einen Stern, wenn Sie glauben, dass KI auf Ihrem Desktop leben sollte.",
  },
};

function t(key: string, lang: string): string {
  return T[key]?.[lang] ?? T[key]?.["en"] ?? key;
}

// ─── Feature cards ─────────────────────────────────────────────────────────
const FEATURES = [
  { icon: Eye, title: "Local Vision", desc: "Captures your screen and understands it using LLaVA, Moondream, or Qwen2-VL — no data leaves your machine." },
  { icon: Brain, title: "Autonomous Planning", desc: "Breaks complex tasks into atomic steps using LangGraph workflows and chain-of-thought reasoning." },
  { icon: Monitor, title: "Full Desktop Control", desc: "Moves the mouse, types text, opens apps, and manages windows across Windows, macOS, and Linux." },
  { icon: Database, title: "Persistent Memory", desc: "Remembers your preferences, file locations, and past interactions using ChromaDB vector memory." },
  { icon: Mic, title: "Voice Hands-Free", desc: "Press Ctrl+Alt+N and speak. Faster-Whisper transcribes locally, Piper TTS responds — all offline." },
  { icon: Shield, title: "Safety First", desc: "Every destructive action shows a preview and requires your confirmation. Safe mode is on by default." },
  { icon: Zap, title: "One-Command Install", desc: "Clone, run setup.sh, and you're live. Ollama is auto-installed if missing. Zero friction." },
  { icon: Puzzle, title: "Plug-and-Play Skills", desc: "Add new capabilities by dropping a single Python file in the skills/ folder. Browser, Files, Terminal included." },
];

// ─── Roadmap ───────────────────────────────────────────────────────────────
const ROADMAP = [
  { phase: "v0.1 — MVP", done: true, items: ["Core agent loop", "Screen capture + OCR", "Mouse & keyboard control", "ChromaDB memory", "Gradio dashboard", "CLI (run / chat / doctor)"] },
  { phase: "v0.2 — Vision", done: false, items: ["LLaVA / Moondream integration", "UI element detection", "Auto-scroll & form fill", "Multi-monitor support"] },
  { phase: "v0.3 — Voice", done: false, items: ["Faster-Whisper STT", "Piper TTS", "Global hotkey (Ctrl+Alt+N)", "Wake-word detection"] },
  { phase: "v0.4 — Skills", done: false, items: ["skill_browser (Playwright)", "skill_email", "skill_calendar", "NPM-style skill registry"] },
  { phase: "v1.0 — Stable", done: false, items: ["Windows installer (.exe)", "macOS .dmg", "Floating overlay UI", "MCP server integration"] },
];

// ─── Terminal demo ─────────────────────────────────────────────────────────
const TERMINAL_LINES = [
  { prompt: "$", cmd: "git clone https://github.com/Safemoonkoa/NovaOS" },
  { prompt: "$", cmd: "cd NovaOS && bash scripts/setup.sh" },
  { prompt: "→", cmd: "✓ Ollama installed", color: "text-green-400" },
  { prompt: "→", cmd: "✓ llama3.2 model ready", color: "text-green-400" },
  { prompt: "→", cmd: "✓ Python dependencies installed", color: "text-green-400" },
  { prompt: "$", cmd: "novaos dashboard" },
  { prompt: "→", cmd: "NovaOS Dashboard running on http://localhost:7860", color: "text-nova-cyan" },
];

// ─── App ───────────────────────────────────────────────────────────────────
export default function App() {
  const [lang, setLang] = useState("en");

  return (
    <div className="min-h-screen bg-[#050508] text-slate-200">

      {/* ── Language selector ─────────────────────────────────────────── */}
      <div className="fixed top-4 right-4 z-50">
        <div className="flex items-center gap-1 bg-[#0d0d14] border border-[#1a1a2e] rounded-full px-3 py-1.5">
          <Globe size={14} className="text-[#00f5ff]" />
          <select
            value={lang}
            onChange={(e) => setLang(e.target.value)}
            className="bg-transparent text-slate-300 text-xs outline-none cursor-pointer"
          >
            {Object.entries(LANGS).map(([code, name]) => (
              <option key={code} value={code} className="bg-[#0d0d14]">{name}</option>
            ))}
          </select>
        </div>
      </div>

      {/* ── Navbar ────────────────────────────────────────────────────── */}
      <nav className="fixed top-0 left-0 right-0 z-40 border-b border-[#1a1a2e] bg-[#050508]/80 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#00f5ff] to-[#0066ff] flex items-center justify-center">
              <Terminal size={16} className="text-black" />
            </div>
            <span className="font-bold text-white text-lg tracking-tight">NovaOS</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm text-slate-400">
            <a href="#features" className="hover:text-[#00f5ff] transition-colors">Features</a>
            <a href="#install" className="hover:text-[#00f5ff] transition-colors">Install</a>
            <a href="#modes" className="hover:text-[#00f5ff] transition-colors">Modes</a>
            <a href="#roadmap" className="hover:text-[#00f5ff] transition-colors">Roadmap</a>
          </div>
          <a
            href="https://github.com/Safemoonkoa/NovaOS"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full px-4 py-1.5 text-sm transition-all"
          >
            <GitBranch size={16} />
            <span>GitHub</span>
            <Star size={14} className="text-yellow-400" />
          </a>
        </div>
      </nav>

      {/* ── Hero ──────────────────────────────────────────────────────── */}
      <section className="relative pt-32 pb-24 px-6 grid-bg overflow-hidden">
        {/* Radial glow */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-[600px] h-[600px] rounded-full bg-[#00f5ff]/5 blur-[120px]" />
        </div>

        <div className="relative max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-[#00f5ff]/10 border border-[#00f5ff]/30 rounded-full px-4 py-1.5 text-sm text-[#00f5ff] mb-8">
            <Zap size={14} />
            <span>100% Local · No Cloud · Open Source</span>
          </div>

          {/* Logo */}
          <div className="flex justify-center mb-8 animate-[float_6s_ease-in-out_infinite]">
            <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-[#00f5ff] to-[#0066ff] flex items-center justify-center shadow-[0_0_60px_#00f5ff44]">
              <Terminal size={48} className="text-black" />
            </div>
          </div>

          <h1 className="text-5xl md:text-7xl font-black text-white leading-tight mb-6 tracking-tight">
            Nova<span className="gradient-text">OS</span>
          </h1>

          <p className="text-xl md:text-2xl text-slate-300 mb-4 font-medium cursor-blink">
            {t("tagline", lang)}
          </p>
          <p className="text-lg text-[#00f5ff] font-mono mb-10">
            {t("subtitle", lang)}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://github.com/Safemoonkoa/NovaOS"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-gradient-to-r from-[#00f5ff] to-[#0066ff] text-black font-bold px-8 py-3.5 rounded-full hover:opacity-90 transition-opacity shadow-[0_0_30px_#00f5ff44]"
            >
              <GitBranch size={20} />
              {t("cta_github", lang)}
              <Star size={16} className="text-yellow-900" />
            </a>
            <a
              href="#install"
              className="flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-semibold px-8 py-3.5 rounded-full transition-all"
            >
              {t("cta_docs", lang)}
              <ChevronRight size={18} />
            </a>
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-3 gap-8 max-w-lg mx-auto">
            {[
              { label: "Python", value: "3.12+" },
              { label: "License", value: "MIT" },
              { label: "Cloud", value: "Zero" },
            ].map((s) => (
              <div key={s.label} className="text-center">
                <div className="text-2xl font-black gradient-text">{s.value}</div>
                <div className="text-xs text-slate-500 mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Features ──────────────────────────────────────────────────── */}
      <section id="features" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-black text-white text-center mb-4">
            {t("features_title", lang)}
          </h2>
          <p className="text-slate-400 text-center mb-16 max-w-2xl mx-auto">
            NovaOS is built from the ground up to run entirely on your machine.
            Every component is modular, replaceable, and open source.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {FEATURES.map((f) => (
              <div
                key={f.title}
                className="bg-[#0d0d14] border border-[#1a1a2e] rounded-2xl p-6 hover:border-[#00f5ff]/40 hover:shadow-[0_0_20px_#00f5ff11] transition-all group"
              >
                <div className="w-10 h-10 rounded-xl bg-[#00f5ff]/10 flex items-center justify-center mb-4 group-hover:bg-[#00f5ff]/20 transition-colors">
                  <f.icon size={20} className="text-[#00f5ff]" />
                </div>
                <h3 className="font-bold text-white mb-2">{f.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Install ───────────────────────────────────────────────────── */}
      <section id="install" className="py-24 px-6 bg-[#0d0d14]/50">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-black text-white text-center mb-4">
            {t("install_title", lang)}
          </h2>
          <p className="text-slate-400 text-center mb-12">
            No Docker required. No API keys. No accounts. Just clone and run.
          </p>

          {/* Terminal window */}
          <div className="bg-[#0a0a0f] border border-[#1a1a2e] rounded-2xl overflow-hidden shadow-[0_0_40px_#00f5ff11]">
            {/* Title bar */}
            <div className="flex items-center gap-2 px-4 py-3 border-b border-[#1a1a2e] bg-[#0d0d14]">
              <div className="w-3 h-3 rounded-full bg-red-500/70" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
              <div className="w-3 h-3 rounded-full bg-green-500/70" />
              <span className="ml-2 text-xs text-slate-500 font-mono">terminal</span>
            </div>
            {/* Lines */}
            <div className="p-6 font-mono text-sm space-y-2">
              {TERMINAL_LINES.map((line, i) => (
                <div key={i} className="flex gap-3">
                  <span className="text-[#00f5ff] select-none">{line.prompt}</span>
                  <span className={line.color ?? "text-slate-300"}>{line.cmd}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Quick commands */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { cmd: "novaos chat", desc: "Interactive terminal chat" },
              { cmd: "novaos dashboard", desc: "Local web dashboard" },
              { cmd: "novaos doctor", desc: "Check dependencies" },
            ].map((c) => (
              <div key={c.cmd} className="bg-[#0d0d14] border border-[#1a1a2e] rounded-xl p-4 text-center">
                <code className="text-[#00f5ff] font-mono text-sm">{c.cmd}</code>
                <p className="text-xs text-slate-500 mt-2">{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Modes ─────────────────────────────────────────────────────── */}
      <section id="modes" className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-black text-white text-center mb-16">
            {t("modes_title", lang)}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: Terminal,
                title: "Chat Mode",
                color: "from-[#00f5ff] to-[#0066ff]",
                desc: "Talk to NovaOS via text or voice. Ask questions, run tasks, or just have a conversation. The agent remembers context across sessions.",
                example: `novaos chat\n> What files are in my Downloads folder?\n> NovaOS: I found 47 files...`,
              },
              {
                icon: Monitor,
                title: "Computer Use Mode",
                color: "from-[#0066ff] to-[#7c3aed]",
                desc: "Give NovaOS a goal and watch it take over. It sees your screen, plans the steps, and executes them — asking for confirmation at each sensitive action.",
                example: `novaos run "Open Chrome, go to\nyahoo finance, screenshot NVDA"\n> Step 1: Opening Chrome...\n> Step 2: Navigating...`,
              },
              {
                icon: Mic,
                title: "Voice Mode",
                color: "from-[#7c3aed] to-[#ec4899]",
                desc: "Press Ctrl+Alt+N anywhere on your desktop. Speak your command. NovaOS transcribes, processes, and responds — all without touching the keyboard.",
                example: `[Ctrl+Alt+N]\n> Listening...\n"Send the report to John"\n> NovaOS: Opening email...`,
              },
            ].map((mode) => (
              <div key={mode.title} className="bg-[#0d0d14] border border-[#1a1a2e] rounded-2xl overflow-hidden hover:border-[#00f5ff]/30 transition-all">
                <div className={`h-1.5 bg-gradient-to-r ${mode.color}`} />
                <div className="p-6">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${mode.color} flex items-center justify-center mb-4`}>
                    <mode.icon size={24} className="text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-3">{mode.title}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed mb-4">{mode.desc}</p>
                  <pre className="bg-[#050508] rounded-lg p-3 text-xs text-[#00f5ff] font-mono overflow-x-auto whitespace-pre-wrap">{mode.example}</pre>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Tech Stack ────────────────────────────────────────────────── */}
      <section className="py-16 px-6 bg-[#0d0d14]/50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl font-black text-white mb-10">Built with the best local AI stack</h2>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              "Python 3.12", "Ollama", "LLaVA 13B", "Moondream2", "Qwen2-VL",
              "LangGraph", "ChromaDB", "Faster-Whisper", "Piper TTS",
              "pyautogui", "pynput", "EasyOCR", "Gradio", "mss",
            ].map((tech) => (
              <span key={tech} className="bg-[#050508] border border-[#1a1a2e] text-slate-300 text-sm px-4 py-1.5 rounded-full font-mono hover:border-[#00f5ff]/40 hover:text-[#00f5ff] transition-all cursor-default">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── Roadmap ───────────────────────────────────────────────────── */}
      <section id="roadmap" className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-black text-white text-center mb-16">
            {t("roadmap_title", lang)}
          </h2>
          <div className="space-y-4">
            {ROADMAP.map((phase) => (
              <div
                key={phase.phase}
                className={`bg-[#0d0d14] border rounded-2xl p-6 transition-all ${
                  phase.done
                    ? "border-[#00f5ff]/40 shadow-[0_0_20px_#00f5ff11]"
                    : "border-[#1a1a2e]"
                }`}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center ${phase.done ? "bg-[#00f5ff]" : "bg-[#1a1a2e]"}`}>
                    {phase.done ? <Check size={14} className="text-black" /> : <div className="w-2 h-2 rounded-full bg-slate-600" />}
                  </div>
                  <h3 className={`font-bold ${phase.done ? "text-[#00f5ff]" : "text-slate-400"}`}>
                    {phase.phase}
                  </h3>
                  {phase.done && (
                    <span className="ml-auto text-xs bg-[#00f5ff]/10 text-[#00f5ff] border border-[#00f5ff]/30 rounded-full px-3 py-0.5">
                      Shipped ✓
                    </span>
                  )}
                </div>
                <div className="flex flex-wrap gap-2 ml-9">
                  {phase.items.map((item) => (
                    <span key={item} className="text-xs bg-[#050508] border border-[#1a1a2e] text-slate-400 px-3 py-1 rounded-full">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────────────────────────── */}
      <section className="py-24 px-6 relative overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-[800px] h-[400px] rounded-full bg-[#00f5ff]/5 blur-[100px]" />
        </div>
        <div className="relative max-w-2xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-black text-white mb-6 leading-tight">
            Ready to give your computer<br />
            <span className="gradient-text">a brain?</span>
          </h2>
          <p className="text-slate-400 mb-10 text-lg">
            {t("footer_star", lang)}
          </p>
          <a
            href="https://github.com/Safemoonkoa/NovaOS"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-gradient-to-r from-[#00f5ff] to-[#0066ff] text-black font-black px-10 py-4 rounded-full text-lg hover:opacity-90 transition-opacity shadow-[0_0_40px_#00f5ff44]"
          >
            <Star size={22} className="fill-yellow-900 text-yellow-900" />
            Star on GitHub
            <ArrowRight size={20} />
          </a>
        </div>
      </section>

      {/* ── Footer ────────────────────────────────────────────────────── */}
      <footer className="border-t border-[#1a1a2e] py-8 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-slate-500">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-gradient-to-br from-[#00f5ff] to-[#0066ff] flex items-center justify-center">
              <Terminal size={12} className="text-black" />
            </div>
            <span className="text-slate-400 font-semibold">NovaOS</span>
            <span>— MIT License</span>
          </div>
          <div className="flex items-center gap-6">
            <a href="https://github.com/Safemoonkoa/NovaOS" target="_blank" rel="noopener noreferrer" className="hover:text-[#00f5ff] transition-colors flex items-center gap-1"><GitBranch size={14} /> GitHub</a>
            <a href="https://github.com/Safemoonkoa/NovaOS/blob/master/CONTRIBUTING.md" target="_blank" rel="noopener noreferrer" className="hover:text-[#00f5ff] transition-colors">Contributing</a>
            <a href="https://github.com/Safemoonkoa/NovaOS/issues" target="_blank" rel="noopener noreferrer" className="hover:text-[#00f5ff] transition-colors">Issues</a>
          </div>
          <span>Built with ❤️ by the open-source community</span>
        </div>
      </footer>
    </div>
  );
}
