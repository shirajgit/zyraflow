"use client";

import { useEffect, useRef, useState } from "react";

/* ─────────────────────────────────────────
   HOOK: intersection-observer reveal
───────────────────────────────────────── */
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const obs = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("is-visible");
        }),
      { threshold: 0.12 }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);
}

/* ─────────────────────────────────────────
   DATA
───────────────────────────────────────── */
const NAV_LINKS = [
  { href: "#solutions", label: "Solutions" },
  { href: "#process", label: "Process" },
  { href: "#why", label: "Why Us" },
  { href: "#industries", label: "Industries" },
  { href: "#testimonials", label: "Clients" },
];

const SOLUTIONS = [
  {
    icon: "🌐",
    title: "Business Websites",
    desc: "High-converting, brand-defining websites built to impress clients, rank on Google, and work perfectly on every device.",
    tag: "Website",
    accent: "from-sky-400 to-indigo-400",
    glow: "rgba(56,189,248,0.18)",
    tagColor: "text-sky-400 bg-sky-400/10",
  },
  {
    icon: "⚡",
    title: "Web Applications",
    desc: "Custom dashboards, portals, CRMs, and internal tools — fully functional web apps tailored to your workflow.",
    tag: "Web App",
    accent: "from-purple-500 to-pink-500",
    glow: "rgba(168,85,247,0.18)",
    tagColor: "text-purple-400 bg-purple-400/10",
  },
  {
    icon: "📱",
    title: "Mobile Apps",
    desc: "Cross-platform mobile apps for iOS and Android — clean, fast, and designed for a seamless experience on the go.",
    tag: "Mobile",
    accent: "from-cyan-400 to-blue-500",
    glow: "rgba(34,211,238,0.18)",
    tagColor: "text-cyan-400 bg-cyan-400/10",
  },
  {
    icon: "🤖",
    title: "AI Integrations",
    desc: "Add intelligence to your business — AI chatbots, document processors, recommendation engines, and smart search.",
    tag: "AI Powered",
    accent: "from-amber-400 to-orange-500",
    glow: "rgba(245,158,11,0.18)",
    tagColor: "text-amber-400 bg-amber-400/10",
  },
  {
    icon: "🔄",
    title: "Automation Workflows",
    desc: "Eliminate repetitive tasks. We automate lead follow-ups, data processing, notifications, and any manual process costing you time.",
    tag: "Automation",
    accent: "from-emerald-400 to-cyan-400",
    glow: "rgba(16,185,129,0.18)",
    tagColor: "text-emerald-400 bg-emerald-400/10",
  },
  {
    icon: "🛒",
    title: "E-Commerce Solutions",
    desc: "Custom storefronts with payment gateways, inventory management, order tracking, and conversion-optimized product pages.",
    tag: "E-Commerce",
    accent: "from-indigo-400 to-purple-500",
    glow: "rgba(129,140,248,0.18)",
    tagColor: "text-indigo-400 bg-indigo-400/10",
  },
];

const STEPS = [
  {
    num: "01",
    title: "Discovery Call",
    desc: "We learn your business goals, current pain points, and what success looks like. No jargon — just a real conversation.",
  },
  {
    num: "02",
    title: "Strategy & Proposal",
    desc: "We deliver a clear scope, timeline, and cost. You know exactly what you're getting before anything starts.",
  },
  {
    num: "03",
    title: "Design & Build",
    desc: "Our team designs and develops your solution in sprints. You get regular previews and full control at every milestone.",
  },
  {
    num: "04",
    title: "Launch & Support",
    desc: "We deploy, test, and hand over — with full documentation and ongoing support so your investment keeps delivering.",
  },
];

const PROJECTS = [
  { label: "E-Commerce Platform", status: "Live", dot: "#10b981", bg: "rgba(16,185,129,0.12)", color: "#10b981" },
  { label: "AI Lead Qualifier Bot", status: "In Dev", dot: "#38bdf8", bg: "rgba(56,189,248,0.12)", color: "#38bdf8" },
  { label: "Booking Automation", status: "Design", dot: "#a855f7", bg: "rgba(168,85,247,0.12)", color: "#a855f7" },
  { label: "Client Dashboard", status: "Review", dot: "#f59e0b", bg: "rgba(245,158,11,0.12)", color: "#f59e0b" },
  { label: "Inventory Web App", status: "Scoping", dot: "#818cf8", bg: "rgba(129,140,248,0.12)", color: "#818cf8" },
];

const WHY = [
  { icon: "🎯", title: "Fully Personalized", desc: "Every solution is built from scratch for your specific business, industry, and workflow — no copy-paste templates." },
  { icon: "🧠", title: "AI-First Thinking", desc: "We look for every opportunity to apply intelligent automation and AI to reduce your manual workload and operating costs." },
  { icon: "🚀", title: "Fast Delivery", desc: "First working prototype in 48 hours. Full launch in 2–4 weeks. We move fast without cutting corners." },
  { icon: "🔒", title: "You Own Everything", desc: "Full source code, hosting, and access is yours from day one. No vendor lock-in, no ongoing licensing surprises." },
  { icon: "📊", title: "Measurable Results", desc: "We build with clear KPIs in mind — time saved, leads converted, revenue generated. Results you can actually measure." },
  { icon: "🤝", title: "Ongoing Partnership", desc: "We don't disappear after launch. Continuous support, feature updates, and improvements as your business scales." },
];

const INDUSTRIES = [
  "Retail & E-Commerce", "Healthcare", "Real Estate", "Hospitality",
  "Education", "Logistics", "Legal & Finance", "Startups",
  "Manufacturing", "Agencies", "Non-Profits", "Professional Services",
];

const TESTIMONIALS = [
  {
    quote: "ZyraFlow built us a custom booking and CRM system that replaced 3 different tools we were paying for. The automation alone saves our team 15 hours a week.",
    name: "Rahul K.", role: "Director, Wellness Studio Chain",
    initials: "RK", grad: "from-sky-400 to-indigo-400",
  },
  {
    quote: "We needed an AI chatbot that actually understood our product catalog. ZyraFlow delivered something our sales team uses every single day. Conversion went up 34%.",
    name: "Sarah P.", role: "Head of Sales, E-Commerce Brand",
    initials: "SP", grad: "from-purple-500 to-pink-500",
  },
  {
    quote: "Fast, professional, and they actually listened. Within 2 weeks we had a fully functional client portal that our customers love. Highly recommended.",
    name: "Ahmed M.", role: "Founder, Logistics Startup",
    initials: "AM", grad: "from-emerald-400 to-cyan-400",
  },
];

/* ─────────────────────────────────────────
   PAGE COMPONENT
───────────────────────────────────────── */
export default function ZyraFlowPage() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activePill, setActivePill] = useState(0);
  const [email, setEmail] = useState("");

  useReveal();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* ── GLOBAL STYLES ── */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:ital,wght@0,300;0,400;0,500;0,600;1,400&display=swap');

        *, *::before, *::after { box-sizing: border-box; }
        html { scroll-behavior: smooth; }

        body {
          background: #050d1a;
          color: #f0f6ff;
          font-family: 'DM Sans', sans-serif;
          overflow-x: hidden;
          margin: 0;
        }

        /* Scrollbar */
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #050d1a; }
        ::-webkit-scrollbar-thumb {
          background: linear-gradient(#38bdf8, #a855f7);
          border-radius: 4px;
        }

        /* Grid background */
        .grid-bg {
          position: fixed; inset: 0; pointer-events: none; z-index: 0;
          background-image:
            radial-gradient(ellipse 70% 50% at 50% 0%, rgba(56,189,248,0.08) 0%, transparent 70%),
            radial-gradient(ellipse 50% 60% at 80% 80%, rgba(168,85,247,0.07) 0%, transparent 60%),
            linear-gradient(rgba(56,189,248,0.035) 1px, transparent 1px),
            linear-gradient(90deg, rgba(56,189,248,0.035) 1px, transparent 1px);
          background-size: auto, auto, 52px 52px, 52px 52px;
          -webkit-mask-image: radial-gradient(ellipse 100% 100% at 50% 50%, black 25%, transparent 80%);
          mask-image: radial-gradient(ellipse 100% 100% at 50% 50%, black 25%, transparent 80%);
        }

        .noise-overlay {
          position: fixed; inset: 0; pointer-events: none; z-index: 0; opacity: 0.025;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
          background-size: 180px;
        }

        /* Font utility */
        .font-syne { font-family: 'Syne', sans-serif; }

        /* Gradient text */
        .grad-text {
          background: linear-gradient(135deg, #38bdf8 0%, #818cf8 50%, #a855f7 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .grad-text-2 {
          background: linear-gradient(135deg, #22d3ee, #a855f7);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        /* Badge dot blink */
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0.25} }
        .blink { animation: blink 2s infinite; }

        /* Fade-up for hero */
        @keyframes fadeUp {
          from { opacity:0; transform:translateY(28px); }
          to   { opacity:1; transform:translateY(0); }
        }
        .fade-1 { animation: fadeUp 0.8s 0.0s ease both; }
        .fade-2 { animation: fadeUp 0.8s 0.12s ease both; }
        .fade-3 { animation: fadeUp 0.8s 0.24s ease both; }
        .fade-4 { animation: fadeUp 0.8s 0.36s ease both; }
        .fade-5 { animation: fadeUp 0.8s 0.48s ease both; }

        /* Scroll reveal */
        .reveal { opacity:0; transform:translateY(26px); transition: opacity 0.65s ease, transform 0.65s ease; }
        .reveal.is-visible { opacity:1; transform:none; }

        /* Card hover glow via CSS variable */
        .sol-card { transition: transform 0.25s, box-shadow 0.25s, border-color 0.25s; }
        .sol-card:hover { transform: translateY(-6px); }

        /* Shine sweep on cards */
        .shine-card { position: relative; overflow: hidden; }
        .shine-card::after {
          content: '';
          position: absolute; top: -60%; left: -60%; width: 40%; height: 220%;
          background: linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.055) 50%, transparent 60%);
          transform: rotate(0deg);
          transition: left 0.5s ease, top 0.5s ease;
          pointer-events: none;
        }
        .shine-card:hover::after { left: 130%; top: -60%; }

        /* Step line */
        .step-row + .step-row { border-top: 1px solid rgba(56,189,248,0.09); }

        /* Mobile nav transition */
        .mobile-nav-enter { animation: slideDown 0.25s ease both; }
        @keyframes slideDown { from{opacity:0;transform:translateY(-12px)} to{opacity:1;transform:none} }

        /* Glowing line on solution card top */
        .card-top-line { position: absolute; top: 0; left: 0; right: 0; height: 2px; opacity: 0; transition: opacity 0.3s; }
        .sol-card:hover .card-top-line { opacity: 1; }

        /* Pulsing hero orb */
        @keyframes pulse-orb {
          0%,100% { transform: scale(1); opacity: 0.5; }
          50% { transform: scale(1.12); opacity: 0.75; }
        }
        .orb { animation: pulse-orb 6s ease-in-out infinite; }
        .orb2 { animation: pulse-orb 8s 2s ease-in-out infinite; }

        /* Floating particles */
        @keyframes float-p {
          0%,100% { transform: translateY(0px) rotate(0deg); opacity: 0.6; }
          50% { transform: translateY(-20px) rotate(180deg); opacity: 1; }
        }
        .particle { animation: float-p linear infinite; }
      `}</style>

      {/* ── BACKGROUNDS ── */}
      <div className="grid-bg" />
      <div className="noise-overlay" />

      {/* ── HERO ORBS ── */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="orb absolute top-[-200px] left-1/2 -translate-x-1/2 w-[700px] h-[700px] rounded-full"
          style={{ background: "radial-gradient(circle, rgba(56,189,248,0.06) 0%, transparent 70%)" }} />
        <div className="orb2 absolute bottom-[-150px] right-[-100px] w-[500px] h-[500px] rounded-full"
          style={{ background: "radial-gradient(circle, rgba(168,85,247,0.06) 0%, transparent 70%)" }} />
      </div>

      {/* ══════════════════════════════════════
          NAV
      ══════════════════════════════════════ */}
      <nav className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-10 h-[72px] transition-all duration-300 ${
        scrolled ? "bg-[#050d1aeb] backdrop-blur-xl border-b border-sky-400/10" : ""
      }`}>
        {/* Logo */}
        <a href="#" className="flex items-center gap-2.5 no-underline group">
          <div className="w-9 h-9 rounded-[10px] bg-gradient-to-br from-sky-400 to-purple-500 flex items-center justify-center font-syne font-black text-base text-white relative overflow-hidden shadow-lg shadow-sky-400/20">
            <span className="relative z-10">Z</span>
            <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent" />
          </div>
          <span className="font-syne text-[18px] font-bold text-white">
            <span className="grad-text">Zyra</span>Flow
          </span>
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex gap-8">
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href}
              className="text-[13.5px] font-medium text-[#6b8aad] hover:text-white transition-colors tracking-wide no-underline">
              {l.label}
            </a>
          ))}
        </div>

        {/* CTA */}
        <a href="#cta"
          className="hidden md:inline-flex items-center gap-1.5 px-6 py-2.5 rounded-[9px] text-[13.5px] font-semibold text-sky-400 border border-sky-400/30 bg-sky-400/8 hover:bg-sky-400/15 hover:text-white hover:border-sky-400/50 transition-all no-underline tracking-wide backdrop-blur-sm"
          style={{ background: "linear-gradient(135deg,rgba(56,189,248,0.08),rgba(168,85,247,0.08))" }}>
          Get a Free Consultation
        </a>

        {/* Burger */}
        <button className="md:hidden flex flex-col gap-[5px] p-1 cursor-pointer bg-transparent border-0"
          onClick={() => setMenuOpen(!menuOpen)}>
          {[0,1,2].map((i) => (
            <span key={i} className={`block w-[22px] h-0.5 bg-sky-400 rounded-sm transition-all duration-300 ${
              menuOpen && i===0 ? "rotate-45 translate-y-[7px]" :
              menuOpen && i===1 ? "opacity-0" :
              menuOpen && i===2 ? "-rotate-45 -translate-y-[7px]" : ""
            }`} />
          ))}
        </button>
      </nav>

      {/* Mobile nav */}
      {menuOpen && (
        <div className="mobile-nav-enter fixed top-[72px] left-0 right-0 z-40 bg-[#050d1af5] backdrop-blur-2xl border-b border-sky-400/10 px-10 py-6 flex flex-col gap-5">
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setMenuOpen(false)}
              className="text-[15px] font-medium text-[#6b8aad] hover:text-white transition-colors no-underline">
              {l.label}
            </a>
          ))}
          <a href="#cta" onClick={() => setMenuOpen(false)}
            className="text-[15px] font-semibold text-sky-400 no-underline">
            Get Free Consultation →
          </a>
        </div>
      )}

      {/* ══════════════════════════════════════
          HERO
      ══════════════════════════════════════ */}
      <section id="hero" className="relative z-10 min-h-screen flex flex-col items-center justify-center text-center px-6 pt-[120px] pb-20">
        
        {/* Floating particles */}
        {[
          { top:"20%",left:"10%",size:4,delay:"0s",dur:"4s" },
          { top:"60%",left:"8%",size:3,delay:"1s",dur:"5s" },
          { top:"30%",right:"12%",size:5,delay:"2s",dur:"3.5s" },
          { top:"70%",right:"8%",size:3,delay:"0.5s",dur:"6s" },
          { top:"15%",left:"45%",size:2,delay:"1.5s",dur:"4.5s" },
        ].map((p,i) => (
          <div key={i} className="particle absolute rounded-full pointer-events-none"
            style={{
              top:p.top, left:(p as any).left, right:(p as any).right,
              width:p.size, height:p.size,
              background:"linear-gradient(135deg,#38bdf8,#a855f7)",
              animationDelay:p.delay, animationDuration:p.dur,
              boxShadow:`0 0 ${p.size*3}px rgba(56,189,248,0.6)`,
            }} />
        ))}

        {/* Badge */}
        <div className="fade-1 inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-sky-400/25 mb-7 backdrop-blur-sm"
          style={{ background:"rgba(56,189,248,0.07)" }}>
          <span className="blink w-1.5 h-1.5 rounded-full bg-sky-400 shadow-[0_0_8px_#38bdf8]" />
          <span className="text-[11px] font-bold tracking-[0.12em] uppercase text-sky-400">AI-Powered Digital Solutions</span>
        </div>

        {/* H1 */}
        <h1 className="fade-2 font-syne font-black leading-none tracking-tight mb-6"
          style={{ fontSize:"clamp(44px,8vw,92px)" }}>
          Tools built for<br/>
          <span className="grad-text">your business.</span>
        </h1>

        {/* Sub */}
        <p className="fade-3 max-w-[580px] mx-auto mb-11 leading-[1.75] font-light"
          style={{ fontSize:"clamp(15px,2vw,18px)", color:"rgba(176,210,240,0.62)" }}>
          ZyraFlow designs and builds custom websites, web apps, automation systems,
          and AI-powered workflows — tailored exactly to how your business operates.
        </p>

        {/* CTAs */}
        <div className="fade-4 flex flex-wrap gap-3 justify-center mb-16">
          <a href="#cta"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-[11px] text-[15px] font-bold text-white no-underline transition-all hover:-translate-y-0.5"
            style={{
              background:"linear-gradient(135deg,#38bdf8,#818cf8 50%,#a855f7)",
              boxShadow:"0 8px 32px rgba(56,189,248,0.28), 0 0 0 1px rgba(56,189,248,0.2)",
            }}>
            Start Your Project
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
          <a href="#solutions"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-[11px] text-[15px] font-semibold no-underline transition-all hover:bg-white/8 hover:border-sky-400/30 hover:text-white"
            style={{
              background:"rgba(255,255,255,0.04)",
              border:"1px solid rgba(255,255,255,0.11)",
              color:"rgba(176,210,240,0.8)",
            }}>
            See What We Build
          </a>
        </div>

        {/* Stats */}
        <div className="fade-5 flex flex-wrap justify-center rounded-2xl overflow-hidden backdrop-blur-xl border border-sky-400/12"
          style={{ background:"rgba(7,20,40,0.65)" }}>
          {[
            { val:"50+", lbl:"Projects Delivered" },
            { val:"100%", lbl:"Custom Built" },
            { val:"48h", lbl:"First Prototype" },
            { val:"∞", lbl:"Scalability" },
          ].map((s,i,arr) => (
            <div key={s.lbl}
              className={`px-10 py-5 text-center ${i < arr.length-1 ? "border-r border-sky-400/12" : ""}`}
              style={{ minWidth:120 }}>
              <div className="font-syne font-black text-[28px] leading-none mb-1 grad-text">{s.val}</div>
              <div className="text-[11px] font-medium tracking-[0.05em] text-[#6b8aad]">{s.lbl}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ══════════════════════════════════════
          SOLUTIONS
      ══════════════════════════════════════ */}
      <section id="solutions" className="relative z-10 py-28">
        <div className="max-w-[1160px] mx-auto px-6">
          <div className="text-center mb-16 reveal">
            <span className="block text-[11px] font-bold tracking-[0.2em] uppercase text-sky-400 mb-3">What We Build</span>
            <h2 className="font-syne font-black text-[clamp(28px,4vw,50px)] leading-none tracking-tight text-white mb-4">
              One partner.<br/><span className="grad-text">Every digital need.</span>
            </h2>
            <p className="text-[16px] mx-auto max-w-[500px] leading-[1.75]" style={{ color:"rgba(176,210,240,0.52)" }}>
              Whether you need a storefront, an internal tool, or a full AI workflow — we design and build it around your specific business needs.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {SOLUTIONS.map((s) => (
              <div key={s.title}
                className="sol-card shine-card reveal rounded-[22px] p-8 cursor-default border border-sky-400/10 hover:border-sky-400/30"
                style={{ background:"linear-gradient(135deg,rgba(7,20,40,0.85),rgba(10,28,56,0.55))" }}>
                {/* Top accent line */}
                <div className={`card-top-line bg-gradient-to-r ${s.accent} rounded-t-[22px]`} />

                <div className="w-[52px] h-[52px] rounded-[14px] flex items-center justify-center text-2xl mb-5 border border-white/8"
                  style={{ background:`${s.glow}` }}>
                  {s.icon}
                </div>
                <h3 className="font-syne font-bold text-[18px] text-white mb-2.5 tracking-tight">{s.title}</h3>
                <p className="text-[13.5px] leading-[1.75]" style={{ color:"rgba(176,210,240,0.52)" }}>{s.desc}</p>
                <span className={`inline-block mt-4 text-[11px] font-bold tracking-[0.07em] px-2.5 py-1 rounded-full ${s.tagColor}`}>
                  {s.tag}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          PROCESS
      ══════════════════════════════════════ */}
      <section id="process" className="relative z-10 py-28" style={{ background:"rgba(7,20,40,0.45)" }}>
        <div className="max-w-[1160px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            {/* Left */}
            <div>
              <span className="reveal block text-[11px] font-bold tracking-[0.2em] uppercase text-sky-400 mb-3">How We Work</span>
              <h2 className="reveal font-syne font-black text-[clamp(28px,4vw,50px)] leading-none tracking-tight text-white mb-4">
                From idea to<br/><span className="grad-text">live product.</span>
              </h2>
              <p className="reveal text-[15px] leading-[1.75] mb-10" style={{ color:"rgba(176,210,240,0.5)" }}>
                Every project starts with understanding your business deeply. Then we build, test, and launch — with you in the loop the entire way.
              </p>

              <div>
                {STEPS.map((step) => (
                  <div key={step.num} className="step-row reveal flex gap-5 py-7 group">
                    <span className="font-syne font-black text-[13px] tracking-[0.08em] grad-text flex-shrink-0 pt-0.5 w-8">{step.num}</span>
                    <div>
                      <div className="font-syne font-bold text-[17px] text-white mb-1.5 tracking-tight group-hover:text-sky-300 transition-colors">{step.title}</div>
                      <div className="text-[14px] leading-[1.65]" style={{ color:"rgba(176,210,240,0.48)" }}>{step.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Visual card */}
            <div className="reveal hidden lg:block rounded-[26px] p-9 border border-sky-400/10 relative overflow-hidden"
              style={{ background:"linear-gradient(135deg,rgba(7,20,40,0.95),rgba(10,28,56,0.75))" }}>
              <div className="absolute top-[-60px] right-[-60px] w-[200px] h-[200px] rounded-full pointer-events-none"
                style={{ background:"radial-gradient(circle,rgba(56,189,248,0.1),transparent 70%)" }} />

              <div className="text-[11px] font-bold tracking-[0.15em] uppercase text-sky-400 mb-5">Project Overview · Active</div>

              <div className="flex flex-col gap-2.5">
                {PROJECTS.map((p) => (
                  <div key={p.label}
                    className="flex items-center gap-3 px-3.5 py-3 rounded-[11px] border border-sky-400/8 hover:border-sky-400/2 transition-all cursor-default group"
                    style={{ background:"rgba(56,189,248,0.04)" }}>
                    <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background:p.dot, boxShadow:`0 0 8px ${p.dot}` }} />
                    <span className="text-[13.5px] font-medium flex-1" style={{ color:"rgba(176,210,240,0.8)" }}>{p.label}</span>
                    <span className="text-[11px] font-bold px-2 py-0.5 rounded-full" style={{ background:p.bg, color:p.color }}>{p.status}</span>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-5 border-t border-sky-400/10">
                <div className="text-[12px] mb-2 tracking-[0.04em]" style={{ color:"#6b8aad" }}>Avg. delivery time</div>
                <div className="font-syne font-black text-[28px] grad-text leading-none">2–4 Weeks</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          WHY ZYRAFLOW
      ══════════════════════════════════════ */}
      <section id="why" className="relative z-10 py-28">
        <div className="max-w-[1160px] mx-auto px-6">
          <div className="reveal mb-16">
            <span className="block text-[11px] font-bold tracking-[0.2em] uppercase text-sky-400 mb-3">Why ZyraFlow</span>
            <h2 className="font-syne font-black text-[clamp(28px,4vw,50px)] leading-none tracking-tight text-white mb-4">
              Built for your business,<br/><span className="grad-text">not a template.</span>
            </h2>
            <p className="text-[16px] leading-[1.75] max-w-[480px]" style={{ color:"rgba(176,210,240,0.5)" }}>
              We don't sell packages. We listen to your problems and build solutions that actually fit.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {WHY.map((w) => (
              <div key={w.title}
                className="reveal rounded-[18px] p-7 border border-sky-400/10 hover:border-sky-400/25 hover:-translate-y-1 transition-all cursor-default"
                style={{ background:"rgba(7,20,40,0.55)" }}>
                <div className="text-[28px] mb-4">{w.icon}</div>
                <div className="font-syne font-bold text-[16px] text-white mb-2 tracking-tight">{w.title}</div>
                <div className="text-[13.5px] leading-[1.65]" style={{ color:"rgba(176,210,240,0.48)" }}>{w.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          INDUSTRIES
      ══════════════════════════════════════ */}
      <section id="industries" className="relative z-10 py-20" style={{ background:"rgba(7,20,40,0.4)" }}>
        <div className="max-w-[1160px] mx-auto px-6">
          <div className="reveal text-center mb-12">
            <span className="block text-[11px] font-bold tracking-[0.2em] uppercase text-sky-400 mb-3">Industries We Serve</span>
            <h2 className="font-syne font-black text-[clamp(28px,4vw,50px)] leading-none tracking-tight text-white mb-4">
              We've worked with<br/><span className="grad-text">businesses like yours.</span>
            </h2>
            <p className="text-[16px] mx-auto max-w-[480px] leading-[1.75]" style={{ color:"rgba(176,210,240,0.5)" }}>
              Doesn't matter if you're a startup or an established operation — if you have a process, we can improve it.
            </p>
          </div>
          <div className="reveal flex flex-wrap gap-3 justify-center">
            {INDUSTRIES.map((ind, i) => (
              <button key={ind}
                onClick={() => setActivePill(i)}
                className={`px-5 py-2.5 rounded-full text-[14px] font-medium border transition-all cursor-default ${
                  activePill === i
                    ? "text-white border-sky-400/40"
                    : "border-sky-400/12 hover:border-sky-400/3 hover:text-sky-400"
                }`}
                style={{
                  background: activePill === i
                    ? "linear-gradient(135deg,rgba(56,189,248,0.15),rgba(168,85,247,0.12))"
                    : "rgba(7,20,40,0.8)",
                  color: activePill === i ? "white" : "rgba(176,210,240,0.68)",
                }}>
                {ind}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          TESTIMONIALS
      ══════════════════════════════════════ */}
      <section id="testimonials" className="relative z-10 py-28">
        <div className="max-w-[1160px] mx-auto px-6">
          <div className="reveal text-center mb-14">
            <span className="block text-[11px] font-bold tracking-[0.2em] uppercase text-sky-400 mb-3">Client Stories</span>
            <h2 className="font-syne font-black text-[clamp(28px,4vw,50px)] leading-none tracking-tight text-white">
              What our clients say
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {TESTIMONIALS.map((t) => (
              <div key={t.name}
                className="reveal shine-card rounded-[22px] p-7 border border-sky-400/10 hover:border-sky-400/25 hover:-translate-y-1 transition-all"
                style={{ background:"linear-gradient(135deg,rgba(7,20,40,0.8),rgba(10,28,56,0.5))" }}>
                <div className="flex gap-0.5 mb-4">
                  {[...Array(5)].map((_,i) => <span key={i} className="text-amber-400 text-sm">★</span>)}
                </div>
                <p className="text-[14px] leading-[1.75] mb-5 italic" style={{ color:"rgba(176,210,240,0.68)" }}>
                  "{t.quote}"
                </p>
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-[10px] flex items-center justify-center font-syne font-black text-[13px] text-white bg-gradient-to-br ${t.grad}`}>
                    {t.initials}
                  </div>
                  <div>
                    <div className="text-[14px] font-semibold text-white">{t.name}</div>
                    <div className="text-[12px]" style={{ color:"#6b8aad" }}>{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          CTA
      ══════════════════════════════════════ */}
      <section id="cta" className="relative z-10 py-28">
        <div className="max-w-[1160px] mx-auto px-6">
          <div className="reveal rounded-[30px] p-16 text-center border relative overflow-hidden"
            style={{
              background:"linear-gradient(135deg,rgba(7,20,40,0.95),rgba(10,28,56,0.75))",
              borderColor:"rgba(56,189,248,0.18)",
            }}>
            {/* Glow orbs */}
            <div className="absolute top-[-80px] left-1/2 -translate-x-1/2 w-[400px] h-[400px] rounded-full pointer-events-none"
              style={{ background:"radial-gradient(circle,rgba(56,189,248,0.07),transparent 70%)" }} />
            <div className="absolute bottom-[-80px] right-[-80px] w-[300px] h-[300px] rounded-full pointer-events-none"
              style={{ background:"radial-gradient(circle,rgba(168,85,247,0.07),transparent 70%)" }} />

            <span className="relative z-10 block text-[11px] font-bold tracking-[0.2em] uppercase text-sky-400 mb-3">Let's Build Together</span>
            <h2 className="relative z-10 font-syne font-black text-[clamp(28px,4vw,54px)] leading-none tracking-tight text-white mb-4">
              Tell us what you need.<br/><span className="grad-text">We'll build it.</span>
            </h2>
            <p className="relative z-10 text-[17px] max-w-[460px] mx-auto mb-10 leading-[1.75]" style={{ color:"rgba(176,210,240,0.52)" }}>
              Book a free 30-minute consultation. No commitment, no sales pressure — just a real conversation about your business and what's possible.
            </p>

            <div className="relative z-10 flex max-w-[480px] mx-auto gap-2.5 flex-col sm:flex-row">
              <input
                type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="flex-1 px-5 py-3.5 rounded-[11px] text-[14px] text-white outline-none border border-sky-400/2 focus:border-sky-400/5 transition-colors"
                style={{ background:"rgba(7,20,40,0.85)", color:"white" }}
              />
              <a href="mailto:hello@zyraflow.com"
                className="whitespace-nowrap inline-flex items-center gap-2 px-6 py-3.5 rounded-[11px] text-[14px] font-bold text-white no-underline transition-all hover:-translate-y-0.5"
                style={{
                  background:"linear-gradient(135deg,#38bdf8,#818cf8 50%,#a855f7)",
                  boxShadow:"0 8px 28px rgba(56,189,248,0.25)",
                }}>
                Book Free Call
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M2 7h10M8 3l4 4-4 4" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
            </div>
            <p className="relative z-10 text-[12px] mt-3" style={{ color:"rgba(176,210,240,0.3)" }}>
              No spam. We'll reply within 24 hours.
            </p>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          FOOTER
      ══════════════════════════════════════ */}
      <footer className="relative z-10 border-t border-sky-400/10 pt-14 pb-8">
        <div className="max-w-[1160px] mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            {/* Brand */}
            <div>
              <a href="#" className="flex items-center gap-2.5 no-underline mb-4">
                <div className="w-9 h-9 rounded-[10px] bg-gradient-to-br from-sky-400 to-purple-500 flex items-center justify-center font-syne font-black text-base text-white">Z</div>
                <span className="font-syne text-[18px] font-bold text-white"><span className="grad-text">Zyra</span>Flow</span>
              </a>
              <p className="text-[13.5px] leading-[1.7] max-w-[240px] mb-5" style={{ color:"rgba(176,210,240,0.38)" }}>
                AI-powered digital solutions tailored to each business's needs. Websites, web apps, automation, and more.
              </p>
              <div className="flex gap-2">
                {["in","𝕏","ig"].map((s) => (
                  <a key={s} href="#"
                    className="w-[34px] h-[34px] rounded-[8px] flex items-center justify-center text-[13px] no-underline border transition-all hover:text-sky-400 hover:border-sky-400/3"
                    style={{
                      background:"rgba(56,189,248,0.07)",
                      border:"1px solid rgba(56,189,248,0.14)",
                      color:"#6b8aad",
                    }}>
                    {s}
                  </a>
                ))}
              </div>
            </div>

            {/* Solutions */}
            <div>
              <div className="font-syne text-[12px] font-bold tracking-[0.1em] uppercase text-sky-400 mb-4">Solutions</div>
              {["Websites","Web Apps","Mobile Apps","AI Integration","Automation"].map((l) => (
                <a key={l} href="#solutions" className="block text-[13.5px] no-underline mb-2.5 hover:text-white transition-colors" style={{ color:"rgba(176,210,240,0.42)" }}>{l}</a>
              ))}
            </div>

            {/* Company */}
            <div>
              <div className="font-syne text-[12px] font-bold tracking-[0.1em] uppercase text-sky-400 mb-4">Company</div>
              {[["About","#why"],["Process","#process"],["Clients","#testimonials"],["Industries","#industries"],["Contact","#cta"]].map(([l,h]) => (
                <a key={l} href={h} className="block text-[13.5px] no-underline mb-2.5 hover:text-white transition-colors" style={{ color:"rgba(176,210,240,0.42)" }}>{l}</a>
              ))}
            </div>

            {/* Contact */}
            <div>
              <div className="font-syne text-[12px] font-bold tracking-[0.1em] uppercase text-sky-400 mb-4">Contact</div>
              {[["hello@zyraflow.com","mailto:hello@zyraflow.com"],["Book a Call","#cta"],["WhatsApp","#"]].map(([l,h]) => (
                <a key={l} href={h} className="block text-[13.5px] no-underline mb-2.5 hover:text-white transition-colors" style={{ color:"rgba(176,210,240,0.42)" }}>{l}</a>
              ))}
            </div>
          </div>

          {/* Bottom bar */}
          <div className="flex flex-wrap justify-between items-center gap-3 pt-6 border-t border-sky-400/7 text-[12.5px]" style={{ color:"rgba(176,210,240,0.28)" }}>
            <span>© 2025 ZyraFlow. All rights reserved.</span>
            <span>
              <a href="#" className="hover:text-sky-400 transition-colors no-underline" style={{ color:"rgba(56,189,248,0.45)" }}>Privacy Policy</a>
              <span className="mx-2">·</span>
              <a href="#" className="hover:text-sky-400 transition-colors no-underline" style={{ color:"rgba(56,189,248,0.45)" }}>Terms of Service</a>
            </span>
          </div>
        </div>
      </footer>
    </>
  );
}