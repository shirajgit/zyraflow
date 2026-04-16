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
      { threshold: 0.1 }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);
}

/* ─────────────────────────────────────────
   TILT CARD — mouse-driven 3D rotation
───────────────────────────────────────── */
function TiltCard({
  children,
  className,
  style,
  strength = 12,
}: {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  strength?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onMove = (e: globalThis.MouseEvent) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      el.style.transform = `perspective(900px) rotateY(${x * strength}deg) rotateX(${-y * strength}deg) translateZ(12px)`;
    };
    const onLeave = () => {
      el.style.transform = `perspective(900px) rotateY(0deg) rotateX(0deg) translateZ(0px)`;
    };
    el.addEventListener("mousemove", onMove as any);
    el.addEventListener("mouseleave", onLeave);
    return () => {
      el.removeEventListener("mousemove", onMove as any);
      el.removeEventListener("mouseleave", onLeave);
    };
  }, [strength]);

  return (
    <div
      ref={ref}
      className={className}
      style={{ ...style, transition: "transform 0.18s ease" }}
    >
      {children}
    </div>
  );
}

/* ─────────────────────────────────────────
   DATA
───────────────────────────────────────── */
const NAV_LINKS = [
  { href: "#solutions", label: "Solutions" },
  { href: "#projects",  label: "Projects"  },
  { href: "#process",   label: "Process"   },
  { href: "#why",       label: "Why Us"    },
  { href: "#testimonials", label: "Clients" },
];

const SOLUTIONS = [
  { icon:"🌐", title:"Business Websites",     desc:"High-converting, brand-defining websites built to impress clients, rank on Google, and work perfectly on every device.", tag:"Website",    accent:"from-sky-400 to-indigo-400",   glow:"rgba(56,189,248,0.14)",  tagColor:"text-sky-400 bg-sky-400/10"     },
  { icon:"⚡", title:"Web Applications",      desc:"Custom dashboards, portals, CRMs, and internal tools — fully functional web apps tailored to your workflow.",            tag:"Web App",   accent:"from-purple-500 to-pink-500",  glow:"rgba(168,85,247,0.14)",  tagColor:"text-purple-400 bg-purple-400/10" },
  { icon:"📱", title:"Mobile Apps",           desc:"Cross-platform mobile apps for iOS and Android — clean, fast, and designed for a seamless experience on the go.",       tag:"Mobile",    accent:"from-cyan-400 to-blue-500",    glow:"rgba(34,211,238,0.14)",  tagColor:"text-cyan-400 bg-cyan-400/10"   },
  { icon:"🤖", title:"AI Integrations",       desc:"Add intelligence to your business — AI chatbots, document processors, recommendation engines, and smart search.",        tag:"AI Powered",accent:"from-amber-400 to-orange-500",glow:"rgba(245,158,11,0.14)",  tagColor:"text-amber-400 bg-amber-400/10" },
  { icon:"🔄", title:"Automation Workflows",  desc:"Eliminate repetitive tasks. We automate lead follow-ups, data processing, notifications, and any manual process.",       tag:"Automation",accent:"from-emerald-400 to-cyan-400",glow:"rgba(16,185,129,0.14)",  tagColor:"text-emerald-400 bg-emerald-400/10"},
  { icon:"🛒", title:"E-Commerce Solutions",  desc:"Custom storefronts with payment gateways, inventory management, order tracking, and conversion-optimized product pages.", tag:"E-Commerce",accent:"from-indigo-400 to-purple-500",glow:"rgba(129,140,248,0.14)",tagColor:"text-indigo-400 bg-indigo-400/10" },
];

const PROJECTS = [
  {
    id: 1,
    title: "NovaMed Patient Portal",
    category: "Healthcare · Web App",
    desc: "A HIPAA-compliant patient management system with real-time appointment scheduling, prescription tracking, and AI-powered symptom triage.",
    stack: ["Next.js", "Node.js", "PostgreSQL", "OpenAI"],
    metric: "3× faster patient intake",
    color: "#38bdf8",
    grad: "from-sky-500 to-cyan-400",
    icon: "🏥",
    year: "2024",
  },
  {
    id: 2,
    title: "FlowCart E-Commerce Engine",
    category: "Retail · E-Commerce",
    desc: "Custom headless storefront with AI-powered product recommendations, dynamic pricing engine, and one-click checkout.",
    stack: ["React", "Shopify API", "Redis", "Stripe"],
    metric: "+47% conversion rate",
    color: "#a855f7",
    grad: "from-purple-500 to-pink-500",
    icon: "🛒",
    year: "2024",
  },
  {
    id: 3,
    title: "LogiTrack Dashboard",
    category: "Logistics · Dashboard",
    desc: "Real-time fleet management platform with live GPS tracking, predictive maintenance alerts, and automated dispatch routing.",
    stack: ["Vue.js", "Python", "WebSocket", "Maps API"],
    metric: "28% fuel cost reduction",
    color: "#10b981",
    grad: "from-emerald-400 to-teal-400",
    icon: "🚛",
    year: "2024",
  },
  {
    id: 4,
    title: "LexAI Legal Assistant",
    category: "Legal · AI Integration",
    desc: "Contract analysis and clause extraction tool powered by fine-tuned LLMs. Reduces document review time from days to minutes.",
    stack: ["Python", "LangChain", "React", "FastAPI"],
    metric: "90% review time saved",
    color: "#f59e0b",
    grad: "from-amber-400 to-orange-400",
    icon: "⚖️",
    year: "2023",
  },
  {
    id: 5,
    title: "StaySync Hotel Platform",
    category: "Hospitality · Automation",
    desc: "Full property management system with automated guest communication, dynamic room pricing, and integrated channel manager.",
    stack: ["Next.js", "Prisma", "Twilio", "Stripe"],
    metric: "15h/week ops time saved",
    color: "#818cf8",
    grad: "from-indigo-400 to-violet-500",
    icon: "🏨",
    year: "2023",
  },
  {
    id: 6,
    title: "EduFlow Learning Platform",
    category: "Education · Web App",
    desc: "Adaptive learning platform with AI-generated quizzes, progress analytics, live cohort sessions, and certificate issuance.",
    stack: ["React", "Express", "MongoDB", "Socket.io"],
    metric: "2.4× student engagement",
    color: "#ec4899",
    grad: "from-pink-500 to-rose-400",
    icon: "🎓",
    year: "2023",
  },
];

const STEPS = [
  { num:"01", title:"Discovery Call",       desc:"We learn your business goals, current pain points, and what success looks like. No jargon — just a real conversation."             },
  { num:"02", title:"Strategy & Proposal",  desc:"We deliver a clear scope, timeline, and cost. You know exactly what you're getting before anything starts."                      },
  { num:"03", title:"Design & Build",       desc:"Our team designs and develops your solution in sprints. You get regular previews and full control at every milestone."            },
  { num:"04", title:"Launch & Support",     desc:"We deploy, test, and hand over — with full documentation and ongoing support so your investment keeps delivering."                },
];

const LIVE_PROJECTS = [
  { label:"E-Commerce Platform",  status:"Live",   dot:"#10b981", bg:"rgba(16,185,129,0.12)",  color:"#10b981" },
  { label:"AI Lead Qualifier Bot",status:"In Dev", dot:"#38bdf8", bg:"rgba(56,189,248,0.12)",  color:"#38bdf8" },
  { label:"Booking Automation",   status:"Design", dot:"#a855f7", bg:"rgba(168,85,247,0.12)",  color:"#a855f7" },
  { label:"Client Dashboard",     status:"Review", dot:"#f59e0b", bg:"rgba(245,158,11,0.12)",  color:"#f59e0b" },
  { label:"Inventory Web App",    status:"Scoping",dot:"#818cf8", bg:"rgba(129,140,248,0.12)", color:"#818cf8" },
];

const WHY = [
  { icon:"🎯", title:"Fully Personalized",  desc:"Every solution is built from scratch for your specific business, industry, and workflow — no copy-paste templates."           },
  { icon:"🧠", title:"AI-First Thinking",   desc:"We look for every opportunity to apply intelligent automation and AI to reduce your manual workload and operating costs."     },
  { icon:"🚀", title:"Fast Delivery",       desc:"First working prototype in 48 hours. Full launch in 2–4 weeks. We move fast without cutting corners."                        },
  { icon:"🔒", title:"You Own Everything",  desc:"Full source code, hosting, and access is yours from day one. No vendor lock-in, no ongoing licensing surprises."             },
  { icon:"📊", title:"Measurable Results",  desc:"We build with clear KPIs in mind — time saved, leads converted, revenue generated. Results you can actually measure."        },
  { icon:"🤝", title:"Ongoing Partnership", desc:"We don't disappear after launch. Continuous support, feature updates, and improvements as your business scales."             },
];

const INDUSTRIES = [
  "Retail & E-Commerce","Healthcare","Real Estate","Hospitality",
  "Education","Logistics","Legal & Finance","Startups",
  "Manufacturing","Agencies","Non-Profits","Professional Services",
];

const TESTIMONIALS = [
  { quote:"ZyraFlow built us a custom booking and CRM system that replaced 3 different tools we were paying for. The automation alone saves our team 15 hours a week.",    name:"Rahul K.", role:"Director, Wellness Studio Chain",     initials:"RK", grad:"from-sky-400 to-indigo-400"   },
  { quote:"We needed an AI chatbot that actually understood our product catalog. ZyraFlow delivered something our sales team uses every single day. Conversion went up 34%.", name:"Sarah P.", role:"Head of Sales, E-Commerce Brand",     initials:"SP", grad:"from-purple-500 to-pink-500"  },
  { quote:"Fast, professional, and they actually listened. Within 2 weeks we had a fully functional client portal that our customers love. Highly recommended.",             name:"Ahmed M.", role:"Founder, Logistics Startup",           initials:"AM", grad:"from-emerald-400 to-cyan-400" },
];

/* ─────────────────────────────────────────
   PAGE
───────────────────────────────────────── */
export default function ZyraFlowPage() {
  const [scrolled,     setScrolled]     = useState(false);
  const [menuOpen,     setMenuOpen]     = useState(false);
  const [activePill,   setActivePill]   = useState(0);
  const [email,        setEmail]        = useState("");
  const [flipped,      setFlipped]      = useState<number | null>(null);

  useReveal();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* ═══════════ GLOBAL STYLES ═══════════ */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:ital,wght@0,300;0,400;0,500;0,600;1,400&display=swap');
        *, *::before, *::after { box-sizing: border-box; }
        html  { scroll-behavior: smooth; }
        body  { background:#030b18; color:#f0f6ff; font-family:'DM Sans',sans-serif; overflow-x:hidden; margin:0; }

        ::-webkit-scrollbar       { width:4px; }
        ::-webkit-scrollbar-track { background:#030b18; }
        ::-webkit-scrollbar-thumb { background:linear-gradient(#38bdf8,#a855f7); border-radius:4px; }

        /* ── BG layers ── */
        .grid-bg {
          position:fixed; inset:0; pointer-events:none; z-index:0;
          background-image:
            radial-gradient(ellipse 70% 50% at 50% 0%,  rgba(56,189,248,0.09) 0%,transparent 68%),
            radial-gradient(ellipse 50% 60% at 85% 85%, rgba(168,85,247,0.08) 0%,transparent 60%),
            linear-gradient(rgba(56,189,248,0.028) 1px,transparent 1px),
            linear-gradient(90deg,rgba(56,189,248,0.028) 1px,transparent 1px);
          background-size: auto,auto,52px 52px,52px 52px;
          -webkit-mask-image: radial-gradient(ellipse 100% 100% at 50% 50%,black 20%,transparent 80%);
          mask-image:         radial-gradient(ellipse 100% 100% at 50% 50%,black 20%,transparent 80%);
        }
        .noise-overlay {
          position:fixed; inset:0; pointer-events:none; z-index:0; opacity:0.022;
          background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
          background-size:180px;
        }

        /* ── Typography ── */
        .font-syne { font-family:'Syne',sans-serif; }
        .grad-text  {
          background:linear-gradient(135deg,#38bdf8 0%,#818cf8 55%,#a855f7 100%);
          -webkit-background-clip:text; -webkit-text-fill-color:transparent; background-clip:text;
        }

        /* ── Keyframes ── */
        @keyframes blink     { 0%,100%{opacity:1} 50%{opacity:0.18} }
        @keyframes fadeUp    { from{opacity:0;transform:translateY(30px)} to{opacity:1;transform:none} }
        @keyframes pulseOrb  { 0%,100%{transform:scale(1);opacity:.45} 50%{transform:scale(1.1);opacity:.7} }
        @keyframes floatP    { 0%,100%{transform:translateY(0) rotate(0deg);opacity:.5} 50%{transform:translateY(-22px) rotate(180deg);opacity:.9} }
        @keyframes spinCube  { 0%{transform:perspective(400px) rotateX(0) rotateY(0)} 100%{transform:perspective(400px) rotateX(360deg) rotateY(360deg)} }
        @keyframes slideDown { from{opacity:0;transform:translateY(-10px)} to{opacity:1;transform:none} }
        @keyframes beam      { 0%{transform:translateX(-100%);opacity:0} 10%{opacity:1} 90%{opacity:1} 100%{transform:translateX(200%);opacity:0} }
        @keyframes scanline  { 0%{top:-5%} 100%{top:110%} }
        @keyframes float3d   {
          0%,100%{transform:perspective(1100px) rotateX(7deg) rotateY(-4deg) translateZ(0)}
          50%    {transform:perspective(1100px) rotateX(5deg) rotateY(4deg)  translateZ(28px)}
        }
        @keyframes depthPulse {
          0%,100%{box-shadow:0 0 0 0 rgba(56,189,248,0)}
          50%    {box-shadow:0 0 60px 8px rgba(56,189,248,0.07)}
        }

        /* ── Animation classes ── */
        .blink      { animation:blink 2.2s infinite; }
        .fade-1     { animation:fadeUp .9s .00s ease both; }
        .fade-2     { animation:fadeUp .9s .12s ease both; }
        .fade-3     { animation:fadeUp .9s .24s ease both; }
        .fade-4     { animation:fadeUp .9s .36s ease both; }
        .fade-5     { animation:fadeUp .9s .50s ease both; }
        .orb        { animation:pulseOrb 7s  ease-in-out infinite; }
        .orb2       { animation:pulseOrb 9s  2s ease-in-out infinite; }
        .orb3       { animation:pulseOrb 11s 4s ease-in-out infinite; }
        .particle   { animation:floatP linear infinite; }
        .spin-cube  { animation:spinCube 18s linear infinite; }
        .beam       { animation:beam 2.8s ease-in-out infinite; }
        .scanline   { animation:scanline 3s linear infinite; }
        .showcase-3d{ animation:float3d 6s ease-in-out infinite; transform-origin:center center; }
        .depth-glow { animation:depthPulse 4s ease-in-out infinite; }
        .mobile-nav-enter { animation:slideDown .22s ease both; }

        /* ── Scroll reveal ── */
        .reveal           { opacity:0; transform:translateY(28px); transition:opacity .7s ease,transform .7s ease; }
        .reveal.is-visible{ opacity:1; transform:none; }

        /* ── Shine sweep ── */
        .shine            { position:relative; overflow:hidden; }
        .shine::after     { content:''; position:absolute; top:-60%; left:-60%; width:40%; height:220%; background:linear-gradient(105deg,transparent 40%,rgba(255,255,255,0.06) 50%,transparent 60%); transition:left .55s ease; pointer-events:none; }
        .shine:hover::after { left:130%; }

        /* ── Card top glow line ── */
        .top-line              { position:absolute; top:0; left:0; right:0; height:2px; opacity:0; border-radius:inherit; transition:opacity .3s; }
        .tilt-card:hover .top-line { opacity:1; }

        /* ── Step divider ── */
        .step-row + .step-row  { border-top:1px solid rgba(56,189,248,0.08); }

        /* ── Flip card ── */
        .flip-scene { perspective:900px; }
        .flip-card  {
          position:relative; width:100%; height:100%;
          transform-style:preserve-3d;
          transition:transform .65s cubic-bezier(.4,.2,.2,1);
          cursor:pointer;
        }
        .flip-card.is-flipped { transform:rotateY(180deg); }
        .flip-front,.flip-back {
          position:absolute; inset:0;
          backface-visibility:hidden;
          -webkit-backface-visibility:hidden;
          border-radius:22px; overflow:hidden;
        }
        .flip-back { transform:rotateY(180deg); }

        /* ── Hover lift 3D ── */
        .hover-3d { transition:transform .3s cubic-bezier(.34,1.56,.64,1), box-shadow .3s ease; }
        .hover-3d:hover {
          transform:perspective(800px) translateZ(18px) rotateX(-3deg);
          box-shadow:0 30px 60px rgba(0,0,0,.4),0 0 40px rgba(56,189,248,.08);
        }

        /* ── Stack chip ── */
        .stack-chip {
          display:inline-block; padding:2px 10px; border-radius:99px;
          font-size:11px; font-weight:600; letter-spacing:.04em;
          background:rgba(56,189,248,0.08); border:1px solid rgba(56,189,248,0.18);
          color:rgba(176,210,240,0.7);
        }

        /* ── Iso grid decoration ── */
        .iso-grid {
          transform:perspective(600px) rotateX(45deg) rotateZ(45deg);
        }
      `}</style>

      {/* ── BACKGROUNDS ── */}
      <div className="grid-bg" />
      <div className="noise-overlay" />

      {/* ── AMBIENT ORBS ── */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="orb  absolute top-[-220px] left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full" style={{ background:"radial-gradient(circle,rgba(56,189,248,0.055) 0%,transparent 68%)" }}/>
        <div className="orb2 absolute bottom-[-180px] right-[-120px]          w-[600px] h-[600px] rounded-full" style={{ background:"radial-gradient(circle,rgba(168,85,247,0.05)  0%,transparent 68%)" }}/>
        <div className="orb3 absolute top-[40%]     left-[-150px]             w-[400px] h-[400px] rounded-full" style={{ background:"radial-gradient(circle,rgba(16,185,129,0.04)  0%,transparent 70%)" }}/>
      </div>

      {/* ══════════════════════════════════════
          NAV
      ══════════════════════════════════════ */}
      <nav className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-10 h-[72px] transition-all duration-300 ${scrolled ? "bg-[#030b18ee] backdrop-blur-2xl border-b border-sky-400/10" : ""}`}>
        <a href="#" className="flex items-center gap-2.5 no-underline">
          <div className="w-9 h-9 rounded-[10px] flex items-center justify-center font-syne font-black text-sm text-white relative overflow-hidden shadow-lg shadow-sky-500/20"
            style={{ background:"linear-gradient(135deg,#38bdf8,#a855f7)" }}>
            <span className="relative z-10">Z</span>
            <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent"/>
          </div>
          <span className="font-syne text-[18px] font-bold text-white"><span className="grad-text">Zyra</span>Flow</span>
        </a>

        <div className="hidden md:flex gap-8">
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href} className="text-[13.5px] font-medium text-[#6b8aad] hover:text-white transition-colors tracking-wide no-underline">{l.label}</a>
          ))}
        </div>

        <a href="#cta"
          className="hidden md:inline-flex items-center px-6 py-2.5 rounded-[9px] text-[13.5px] font-semibold text-sky-400 border border-sky-400/30 no-underline tracking-wide hover:text-white hover:border-sky-400/50 transition-all"
          style={{ background:"linear-gradient(135deg,rgba(56,189,248,0.08),rgba(168,85,247,0.08))" }}>
          Get a Free Consultation
        </a>

        <button className="md:hidden flex flex-col gap-[5px] p-1 bg-transparent border-0 cursor-pointer" onClick={() => setMenuOpen(!menuOpen)}>
          {[0,1,2].map((i) => (
            <span key={i} className={`block w-[22px] h-0.5 bg-sky-400 rounded transition-all duration-300 ${menuOpen && i===0 ? "rotate-45 translate-y-[7px]" : menuOpen && i===1 ? "opacity-0 scale-x-0" : menuOpen && i===2 ? "-rotate-45 -translate-y-[7px]" : ""}`}/>
          ))}
        </button>
      </nav>

      {menuOpen && (
        <div className="mobile-nav-enter fixed top-[72px] left-0 right-0 z-40 bg-[#030b18f8] backdrop-blur-2xl border-b border-sky-400/10 px-10 py-6 flex flex-col gap-5">
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setMenuOpen(false)} className="text-[15px] font-medium text-[#6b8aad] hover:text-white transition-colors no-underline">{l.label}</a>
          ))}
          <a href="#cta" onClick={() => setMenuOpen(false)} className="text-[15px] font-semibold text-sky-400 no-underline">Get Free Consultation →</a>
        </div>
      )}

      {/* ══════════════════════════════════════
          HERO
      ══════════════════════════════════════ */}
      <section id="hero" className="relative z-10 min-h-screen flex flex-col items-center justify-center text-center px-6 pt-[120px] pb-20">

        {/* Floating particles */}
        {[
          { top:"18%", left:"9%",  size:4, delay:"0s",   dur:"4.2s" },
          { top:"62%", left:"7%",  size:3, delay:"1s",   dur:"5.1s" },
          { top:"28%", right:"11%",size:5, delay:"2s",   dur:"3.8s" },
          { top:"72%", right:"7%", size:3, delay:"0.5s", dur:"6.2s" },
          { top:"14%", left:"44%", size:2, delay:"1.5s", dur:"4.8s" },
          { top:"45%", right:"20%",size:3, delay:"3s",   dur:"5.5s" },
        ].map((p,i) => (
          <div key={i} className="particle absolute rounded-full pointer-events-none"
            style={{ top:p.top, left:(p as any).left, right:(p as any).right, width:p.size, height:p.size,
              background:"linear-gradient(135deg,#38bdf8,#a855f7)", animationDelay:p.delay, animationDuration:p.dur,
              boxShadow:`0 0 ${p.size*3}px rgba(56,189,248,0.7)` }}/>
        ))}

        {/* 3D decorative cube */}
        <div className="absolute right-[8%] top-[22%] hidden lg:block pointer-events-none spin-cube opacity-25" style={{ width:60, height:60 }}>
          <svg viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M30 5L55 18V42L30 55L5 42V18L30 5Z" stroke="url(#g1)" strokeWidth="1.5" fill="rgba(56,189,248,0.04)"/>
            <path d="M30 5L30 55M5 18L55 18M5 42L55 42" stroke="url(#g1)" strokeWidth="0.8" strokeDasharray="3 3"/>
            <defs>
              <linearGradient id="g1" x1="0" y1="0" x2="60" y2="60">
                <stop stopColor="#38bdf8"/><stop offset="1" stopColor="#a855f7"/>
              </linearGradient>
            </defs>
          </svg>
        </div>

        <div className="fade-1 inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-sky-400/25 mb-7 backdrop-blur-sm" style={{ background:"rgba(56,189,248,0.07)" }}>
          <span className="blink w-1.5 h-1.5 rounded-full bg-sky-400 shadow-[0_0_8px_#38bdf8]"/>
          <span className="text-[11px] font-bold tracking-[0.14em] uppercase text-sky-400">AI-Powered Digital Solutions</span>
        </div>

        <h1 className="fade-2 font-syne font-black leading-none tracking-tight mb-6" style={{ fontSize:"clamp(44px,8vw,96px)" }}>
          Tools built for<br/><span className="grad-text">your business.</span>
        </h1>

        <p className="fade-3 max-w-[580px] mx-auto mb-11 leading-[1.8] font-light" style={{ fontSize:"clamp(15px,2vw,18px)", color:"rgba(176,210,240,0.6)" }}>
          ZyraFlow designs and builds custom websites, web apps, automation systems, and AI-powered workflows — tailored exactly to how your business operates.
        </p>

        <div className="fade-4 flex flex-wrap gap-3 justify-center mb-16">
          <a href="#cta" className="inline-flex items-center gap-2 px-8 py-[15px] rounded-[11px] text-[15px] font-bold text-white no-underline hover:-translate-y-0.5 transition-all"
            style={{ background:"linear-gradient(135deg,#38bdf8,#818cf8 50%,#a855f7)", boxShadow:"0 8px 36px rgba(56,189,248,0.3),0 0 0 1px rgba(56,189,248,0.18)" }}>
            Start Your Project
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </a>
          <a href="#projects" className="inline-flex items-center gap-2 px-8 py-[15px] rounded-[11px] text-[15px] font-semibold no-underline hover:text-white hover:border-sky-400/30 transition-all"
            style={{ background:"rgba(255,255,255,0.04)", border:"1px solid rgba(255,255,255,0.1)", color:"rgba(176,210,240,0.78)" }}>
            View Our Work
          </a>
        </div>

        {/* 3D stats bar */}
        <TiltCard strength={5}
          className="fade-5 flex flex-wrap justify-center rounded-2xl overflow-hidden backdrop-blur-xl border border-sky-400/12"
          style={{ background:"rgba(7,20,40,0.72)", boxShadow:"0 24px 60px rgba(0,0,0,0.35),0 0 0 1px rgba(56,189,248,0.05)" }}>
          {[{val:"50+",lbl:"Projects Delivered"},{val:"100%",lbl:"Custom Built"},{val:"48h",lbl:"First Prototype"},{val:"∞",lbl:"Scalability"}].map((s,i,arr) => (
            <div key={s.lbl} className={`px-10 py-5 text-center ${i<arr.length-1?"border-r border-sky-400/10":""}`} style={{ minWidth:130 }}>
              <div className="font-syne font-black text-[30px] leading-none mb-1.5 grad-text">{s.val}</div>
              <div className="text-[11px] font-medium tracking-[0.05em] text-[#6b8aad]">{s.lbl}</div>
            </div>
          ))}
        </TiltCard>
      </section>

      {/* ══════════════════════════════════════
          SOLUTIONS
      ══════════════════════════════════════ */}
      <section id="solutions" className="relative z-10 py-28">
        <div className="max-w-[1160px] mx-auto px-6">
          <div className="text-center mb-16 reveal">
            <span className="block text-[11px] font-bold tracking-[0.2em] uppercase text-sky-400 mb-3">What We Build</span>
            <h2 className="font-syne font-black text-[clamp(28px,4vw,52px)] leading-none tracking-tight text-white mb-4">One partner.<br/><span className="grad-text">Every digital need.</span></h2>
            <p className="text-[16px] mx-auto max-w-[500px] leading-[1.75]" style={{ color:"rgba(176,210,240,0.5)" }}>Whether you need a storefront, an internal tool, or a full AI workflow — we design and build it around your specific business needs.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {SOLUTIONS.map((s) => (
              <TiltCard key={s.title} strength={10}
                className="tilt-card shine reveal rounded-[22px] p-8 cursor-default border border-sky-400/10 hover:border-sky-400/25"
                style={{ background:"linear-gradient(135deg,rgba(7,20,40,0.9),rgba(10,28,56,0.6))", boxShadow:"0 0 0 1px rgba(56,189,248,0.04)" }}>
                <div className={`top-line bg-gradient-to-r ${s.accent}`}/>
                <div className="w-[52px] h-[52px] rounded-[14px] flex items-center justify-center text-2xl mb-5 border border-white/8" style={{ background:s.glow }}>{s.icon}</div>
                <h3 className="font-syne font-bold text-[18px] text-white mb-2.5 tracking-tight">{s.title}</h3>
                <p className="text-[13.5px] leading-[1.75]" style={{ color:"rgba(176,210,240,0.5)" }}>{s.desc}</p>
                <span className={`inline-block mt-4 text-[11px] font-bold tracking-[0.07em] px-2.5 py-1 rounded-full ${s.tagColor}`}>{s.tag}</span>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          PROJECTS  ← NEW 3D SECTION
      ══════════════════════════════════════ */}
      <section id="projects" className="relative z-10 py-28 overflow-hidden" style={{ background:"rgba(3,11,24,0.7)" }}>

        {/* Decorative iso grid bg */}
        <div className="absolute inset-0 pointer-events-none flex items-center justify-center opacity-[0.02]">
          <div className="iso-grid w-[800px] h-[800px]"
            style={{ backgroundImage:"linear-gradient(rgba(56,189,248,0.5) 1px,transparent 1px),linear-gradient(90deg,rgba(56,189,248,0.5) 1px,transparent 1px)", backgroundSize:"42px 42px" }}/>
        </div>

        <div className="max-w-[1200px] mx-auto px-6">

          {/* Header */}
          <div className="reveal text-center mb-4">
            <span className="block text-[11px] font-bold tracking-[0.2em] uppercase text-sky-400 mb-3">Our Work</span>
            <h2 className="font-syne font-black text-[clamp(28px,4vw,52px)] leading-none tracking-tight text-white mb-4">
              Real projects.<br/><span className="grad-text">Real results.</span>
            </h2>
            <p className="text-[16px] mx-auto max-w-[500px] leading-[1.75]" style={{ color:"rgba(176,210,240,0.5)" }}>
              Hover for depth. Click to flip a card and reveal the full story behind each project.
            </p>
          </div>

          {/* ── 3D FLIP CARDS GRID ── */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-14">
            {PROJECTS.map((p) => {
              const rgb = p.color.replace("#","").match(/.{2}/g)!.map((x) => parseInt(x,16)).join(",");
              return (
                <div key={p.id} className="reveal flip-scene hover-3d" style={{ height:320 }}
                  onClick={() => setFlipped(flipped === p.id ? null : p.id)}>
                  <div className={`flip-card ${flipped === p.id ? "is-flipped" : ""}`}>

                    {/* ─ FRONT ─ */}
                    <div className="flip-front border border-white/8" style={{ background:"linear-gradient(140deg,rgba(7,20,40,0.97),rgba(10,28,56,0.82))" }}>
                      {/* Colour bar top */}
                      <div className={`absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r ${p.grad}`}/>
                      {/* Scanline */}
                      <div className="absolute inset-0 overflow-hidden rounded-[22px] pointer-events-none">
                        <div className="scanline absolute left-0 right-0 h-px opacity-[0.08]" style={{ background:`linear-gradient(90deg,transparent,${p.color},transparent)` }}/>
                      </div>

                      <div className="p-7 h-full flex flex-col">
                        <div className="flex items-start justify-between mb-4">
                          <div className="w-12 h-12 rounded-[12px] flex items-center justify-center text-2xl border border-white/8"
                            style={{ background:`rgba(${rgb},0.12)` }}>
                            {p.icon}
                          </div>
                          <span className="text-[11px] font-bold tracking-[0.1em] px-2.5 py-1 rounded-full border"
                            style={{ color:p.color, background:`rgba(${rgb},0.1)`, borderColor:`rgba(${rgb},0.28)` }}>
                            {p.year}
                          </span>
                        </div>

                        <div className="flex-1">
                          <p className="text-[11px] font-semibold tracking-[0.08em] uppercase mb-2" style={{ color:p.color }}>{p.category}</p>
                          <h3 className="font-syne font-bold text-[19px] text-white mb-3 tracking-tight leading-snug">{p.title}</h3>
                          <p className="text-[13px] leading-[1.7]" style={{ color:"rgba(176,210,240,0.5)" }}>{p.desc}</p>
                        </div>

                        <div className="mt-4 pt-4 border-t border-white/6 flex items-center justify-between">
                          <span className="text-[12px] font-semibold" style={{ color:p.color }}>📈 {p.metric}</span>
                          <span className="text-[11px] font-medium" style={{ color:"rgba(56,189,248,0.5)" }}>Flip card →</span>
                        </div>
                      </div>
                    </div>

                    {/* ─ BACK ─ */}
                    <div className="flip-back p-7 flex flex-col justify-between border border-white/8"
                      style={{ background:`linear-gradient(140deg,rgba(5,10,22,0.98),rgba(8,16,36,0.96))` }}>
                      <div className={`absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r ${p.grad}`}/>

                      <div>
                        <p className="text-[11px] font-bold tracking-[0.1em] uppercase mb-2" style={{ color:p.color }}>Tech Stack</p>
                        <div className="flex flex-wrap gap-2 mb-5">
                          {p.stack.map((t) => <span key={t} className="stack-chip">{t}</span>)}
                        </div>

                        <p className="text-[11px] font-bold tracking-[0.1em] uppercase mb-2" style={{ color:p.color }}>Key Result</p>
                        <div className="flex items-center gap-2.5 p-3 rounded-[10px] mb-4"
                          style={{ background:`rgba(${rgb},0.1)`, border:`1px solid rgba(${rgb},0.22)` }}>
                          <span className="text-lg">📈</span>
                          <span className="font-syne font-bold text-[16px] text-white">{p.metric}</span>
                        </div>

                        <p className="text-[13px] leading-[1.7]" style={{ color:"rgba(176,210,240,0.5)" }}>{p.desc}</p>
                      </div>

                      <a href="#cta"
                        className="mt-4 inline-flex items-center gap-2 px-4 py-2.5 rounded-[9px] text-[13px] font-bold text-white no-underline hover:opacity-90 transition-all"
                        style={{ background:`linear-gradient(135deg,${p.color},${p.color}99)`, boxShadow:`0 6px 20px rgba(${rgb},0.28)` }}
                        onClick={(e) => e.stopPropagation()}>
                        Start Similar Project
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2 6h8M6 2l4 4-4 4" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
                      </a>
                    </div>

                  </div>
                </div>
              );
            })}
          </div>

          {/* ── 3D FLOATING METRICS SHOWCASE ── */}
          <div className="reveal mt-20">
            <p className="text-center text-[12px] font-medium tracking-[0.1em] mb-8" style={{ color:"rgba(176,210,240,0.35)" }}>
              — Trusted across industries —
            </p>

            <div className="showcase-3d depth-glow rounded-[24px] border border-sky-400/12 overflow-hidden"
              style={{ background:"linear-gradient(135deg,rgba(7,20,40,0.92),rgba(10,28,56,0.82))" }}>
              {/* Beam top */}
              <div className="relative overflow-hidden h-[2px]">
                <div className="beam absolute top-0 left-0 w-[55%] h-full" style={{ background:"linear-gradient(90deg,transparent,rgba(56,189,248,0.8),transparent)" }}/>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-sky-400/8">
                {[
                  { val:"50+",  lbl:"Projects Shipped",       icon:"🚀" },
                  { val:"15+",  lbl:"Industries Served",      icon:"🌐" },
                  { val:"34%",  lbl:"Avg Conversion Lift",    icon:"📈" },
                  { val:"2–4w", lbl:"Average Delivery Time",  icon:"⚡" },
                ].map((m) => (
                  <div key={m.lbl} className="p-7 text-center group">
                    <div className="text-2xl mb-2 group-hover:scale-110 transition-transform duration-300">{m.icon}</div>
                    <div className="font-syne font-black text-[32px] leading-none grad-text mb-1.5">{m.val}</div>
                    <div className="text-[12px] font-medium tracking-wide" style={{ color:"rgba(176,210,240,0.42)" }}>{m.lbl}</div>
                  </div>
                ))}
              </div>

              {/* Beam bottom */}
              <div className="relative overflow-hidden h-[2px]">
                <div className="beam absolute top-0 left-0 w-[55%] h-full" style={{ background:"linear-gradient(90deg,transparent,rgba(168,85,247,0.8),transparent)", animationDelay:"1.4s" }}/>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          PROCESS
      ══════════════════════════════════════ */}
      <section id="process" className="relative z-10 py-28" style={{ background:"rgba(5,14,30,0.55)" }}>
        <div className="max-w-[1160px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div>
              <span className="reveal block text-[11px] font-bold tracking-[0.2em] uppercase text-sky-400 mb-3">How We Work</span>
              <h2 className="reveal font-syne font-black text-[clamp(28px,4vw,50px)] leading-none tracking-tight text-white mb-4">From idea to<br/><span className="grad-text">live product.</span></h2>
              <p className="reveal text-[15px] leading-[1.75] mb-10" style={{ color:"rgba(176,210,240,0.5)" }}>Every project starts with understanding your business deeply. Then we build, test, and launch — with you in the loop the entire way.</p>
              <div>
                {STEPS.map((step) => (
                  <div key={step.num} className="step-row reveal flex gap-5 py-7 group">
                    <span className="font-syne font-black text-[13px] tracking-[0.08em] grad-text flex-shrink-0 pt-0.5 w-8">{step.num}</span>
                    <div>
                      <div className="font-syne font-bold text-[17px] text-white mb-1.5 tracking-tight group-hover:text-sky-300 transition-colors">{step.title}</div>
                      <div className="text-[14px] leading-[1.65]" style={{ color:"rgba(176,210,240,0.46)" }}>{step.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <TiltCard strength={7}
              className="reveal hidden lg:flex flex-col rounded-[26px] p-9 border border-sky-400/10 relative overflow-hidden"
              style={{ background:"linear-gradient(135deg,rgba(7,20,40,0.97),rgba(10,28,56,0.82))", boxShadow:"0 40px 80px rgba(0,0,0,0.5),0 0 60px rgba(56,189,248,0.04)" }}>
              <div className="absolute top-[-60px] right-[-60px] w-[200px] h-[200px] rounded-full pointer-events-none" style={{ background:"radial-gradient(circle,rgba(56,189,248,0.1),transparent 70%)" }}/>
              <div className="text-[11px] font-bold tracking-[0.15em] uppercase text-sky-400 mb-5">Project Overview · Active</div>
              <div className="flex flex-col gap-2.5">
                {LIVE_PROJECTS.map((p) => (
                  <div key={p.label} className="flex items-center gap-3 px-3.5 py-3 rounded-[11px] border border-sky-400/8 hover:border-sky-400/20 transition-all cursor-default" style={{ background:"rgba(56,189,248,0.04)" }}>
                    <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background:p.dot, boxShadow:`0 0 8px ${p.dot}` }}/>
                    <span className="text-[13.5px] font-medium flex-1" style={{ color:"rgba(176,210,240,0.8)" }}>{p.label}</span>
                    <span className="text-[11px] font-bold px-2 py-0.5 rounded-full" style={{ background:p.bg, color:p.color }}>{p.status}</span>
                  </div>
                ))}
              </div>
              <div className="mt-6 pt-5 border-t border-sky-400/10">
                <div className="text-[12px] mb-2 tracking-[0.04em]" style={{ color:"#6b8aad" }}>Avg. delivery time</div>
                <div className="font-syne font-black text-[28px] grad-text leading-none">2–4 Weeks</div>
              </div>
            </TiltCard>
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
            <h2 className="font-syne font-black text-[clamp(28px,4vw,50px)] leading-none tracking-tight text-white mb-4">Built for your business,<br/><span className="grad-text">not a template.</span></h2>
            <p className="text-[16px] leading-[1.75] max-w-[480px]" style={{ color:"rgba(176,210,240,0.5)" }}>We don't sell packages. We listen to your problems and build solutions that actually fit.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {WHY.map((w) => (
              <TiltCard key={w.title} strength={8}
                className="reveal shine rounded-[18px] p-7 border border-sky-400/10 hover:border-sky-400/20 cursor-default"
                style={{ background:"rgba(7,20,40,0.6)" }}>
                <div className="text-[28px] mb-4">{w.icon}</div>
                <div className="font-syne font-bold text-[16px] text-white mb-2 tracking-tight">{w.title}</div>
                <div className="text-[13.5px] leading-[1.65]" style={{ color:"rgba(176,210,240,0.46)" }}>{w.desc}</div>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          INDUSTRIES
      ══════════════════════════════════════ */}
      <section id="industries" className="relative z-10 py-20" style={{ background:"rgba(5,14,30,0.5)" }}>
        <div className="max-w-[1160px] mx-auto px-6">
          <div className="reveal text-center mb-12">
            <span className="block text-[11px] font-bold tracking-[0.2em] uppercase text-sky-400 mb-3">Industries We Serve</span>
            <h2 className="font-syne font-black text-[clamp(28px,4vw,50px)] leading-none tracking-tight text-white mb-4">We've worked with<br/><span className="grad-text">businesses like yours.</span></h2>
            <p className="text-[16px] mx-auto max-w-[480px] leading-[1.75]" style={{ color:"rgba(176,210,240,0.5)" }}>Doesn't matter if you're a startup or an established operation — if you have a process, we can improve it.</p>
          </div>
          <div className="reveal flex flex-wrap gap-3 justify-center">
            {INDUSTRIES.map((ind, i) => (
              <button key={ind} onClick={() => setActivePill(i)}
                className="px-5 py-2.5 rounded-full text-[14px] font-medium border transition-all"
                style={{
                  background:   activePill===i ? "linear-gradient(135deg,rgba(56,189,248,0.15),rgba(168,85,247,0.12))" : "rgba(7,20,40,0.8)",
                  borderColor:  activePill===i ? "rgba(56,189,248,0.4)"  : "rgba(56,189,248,0.1)",
                  color:        activePill===i ? "white" : "rgba(176,210,240,0.65)",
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
            <h2 className="font-syne font-black text-[clamp(28px,4vw,50px)] leading-none tracking-tight text-white">What our clients say</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {TESTIMONIALS.map((t) => (
              <TiltCard key={t.name} strength={7}
                className="reveal shine rounded-[22px] p-7 border border-sky-400/10 hover:border-sky-400/22"
                style={{ background:"linear-gradient(135deg,rgba(7,20,40,0.85),rgba(10,28,56,0.55))" }}>
                <div className="flex gap-0.5 mb-4">{[...Array(5)].map((_,i) => <span key={i} className="text-amber-400 text-sm">★</span>)}</div>
                <p className="text-[14px] leading-[1.75] mb-5 italic" style={{ color:"rgba(176,210,240,0.66)" }}>"{t.quote}"</p>
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-[10px] flex items-center justify-center font-syne font-black text-[13px] text-white bg-gradient-to-br ${t.grad}`}>{t.initials}</div>
                  <div>
                    <div className="text-[14px] font-semibold text-white">{t.name}</div>
                    <div className="text-[12px]" style={{ color:"#6b8aad" }}>{t.role}</div>
                  </div>
                </div>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          CTA
      ══════════════════════════════════════ */}
      <section id="cta" className="relative z-10 py-28">
        <div className="max-w-[1160px] mx-auto px-6">
          <TiltCard strength={4}
            className="reveal rounded-[30px] p-16 text-center border relative overflow-hidden"
            style={{ background:"linear-gradient(135deg,rgba(7,20,40,0.97),rgba(10,28,56,0.82))", borderColor:"rgba(56,189,248,0.18)", boxShadow:"0 60px 120px rgba(0,0,0,0.5),0 0 80px rgba(56,189,248,0.04)" }}>
            <div className="absolute top-[-80px] left-1/2 -translate-x-1/2 w-[500px] h-[500px] rounded-full pointer-events-none" style={{ background:"radial-gradient(circle,rgba(56,189,248,0.07),transparent 70%)" }}/>
            <div className="absolute bottom-[-80px] right-[-80px] w-[350px] h-[350px] rounded-full pointer-events-none" style={{ background:"radial-gradient(circle,rgba(168,85,247,0.07),transparent 70%)" }}/>
            <div className="absolute top-0 left-0 right-0 overflow-hidden h-[2px]">
              <div className="beam absolute top-0 h-full w-1/2" style={{ background:"linear-gradient(90deg,transparent,rgba(56,189,248,0.7),transparent)" }}/>
            </div>

            <span className="relative z-10 block text-[11px] font-bold tracking-[0.2em] uppercase text-sky-400 mb-3">Let's Build Together</span>
            <h2 className="relative z-10 font-syne font-black text-[clamp(28px,4vw,56px)] leading-none tracking-tight text-white mb-4">Tell us what you need.<br/><span className="grad-text">We'll build it.</span></h2>
            <p className="relative z-10 text-[17px] max-w-[460px] mx-auto mb-10 leading-[1.75]" style={{ color:"rgba(176,210,240,0.5)" }}>
              Book a free 30-minute consultation. No commitment, no sales pressure — just a real conversation about your business and what's possible.
            </p>

            <div className="relative z-10 flex max-w-[480px] mx-auto gap-2.5 flex-col sm:flex-row">
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="your@email.com"
                className="flex-1 px-5 py-[14px] rounded-[11px] text-[14px] outline-none border border-sky-400/15 focus:border-sky-400/4 transition-colors"
                style={{ background:"rgba(7,20,40,0.9)", color:"white" }}/>
              <a href="mailto:hello@zyraflow.com"
                className="whitespace-nowrap inline-flex items-center gap-2 px-6 py-[14px] rounded-[11px] text-[14px] font-bold text-white no-underline hover:-translate-y-0.5 transition-all"
                style={{ background:"linear-gradient(135deg,#38bdf8,#818cf8 50%,#a855f7)", boxShadow:"0 8px 30px rgba(56,189,248,0.28)" }}>
                Book Free Call
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2 7h10M8 3l4 4-4 4" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </a>
            </div>
            <p className="relative z-10 text-[12px] mt-3" style={{ color:"rgba(176,210,240,0.28)" }}>No spam. We'll reply within 24 hours.</p>
          </TiltCard>
        </div>
      </section>

      {/* ══════════════════════════════════════
          FOOTER
      ══════════════════════════════════════ */}
      <footer className="relative z-10 border-t border-sky-400/10 pt-14 pb-8">
        <div className="max-w-[1160px] mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            <div>
              <a href="#" className="flex items-center gap-2.5 no-underline mb-4">
                <div className="w-9 h-9 rounded-[10px] flex items-center justify-center font-syne font-black text-sm text-white" style={{ background:"linear-gradient(135deg,#38bdf8,#a855f7)" }}>Z</div>
                <span className="font-syne text-[18px] font-bold text-white"><span className="grad-text">Zyra</span>Flow</span>
              </a>
              <p className="text-[13.5px] leading-[1.7] max-w-[240px] mb-5" style={{ color:"rgba(176,210,240,0.35)" }}>AI-powered digital solutions tailored to each business's needs. Websites, web apps, automation, and more.</p>
              <div className="flex gap-2">
                {["in","𝕏","ig"].map((s) => (
                  <a key={s} href="#" className="w-[34px] h-[34px] rounded-[8px] flex items-center justify-center text-[13px] no-underline border transition-all hover:text-sky-400"
                    style={{ background:"rgba(56,189,248,0.07)", border:"1px solid rgba(56,189,248,0.14)", color:"#6b8aad" }}>{s}</a>
                ))}
              </div>
            </div>
            <div>
              <div className="font-syne text-[12px] font-bold tracking-[0.1em] uppercase text-sky-400 mb-4">Solutions</div>
              {["Websites","Web Apps","Mobile Apps","AI Integration","Automation"].map((l) => (
                <a key={l} href="#solutions" className="block text-[13.5px] no-underline mb-2.5 hover:text-white transition-colors" style={{ color:"rgba(176,210,240,0.4)" }}>{l}</a>
              ))}
            </div>
            <div>
              <div className="font-syne text-[12px] font-bold tracking-[0.1em] uppercase text-sky-400 mb-4">Company</div>
              {[["About","#why"],["Projects","#projects"],["Process","#process"],["Clients","#testimonials"],["Contact","#cta"]].map(([l,h]) => (
                <a key={l} href={h} className="block text-[13.5px] no-underline mb-2.5 hover:text-white transition-colors" style={{ color:"rgba(176,210,240,0.4)" }}>{l}</a>
              ))}
            </div>
            <div>
              <div className="font-syne text-[12px] font-bold tracking-[0.1em] uppercase text-sky-400 mb-4">Contact</div>
              {[["hello@zyraflow.com","mailto:hello@zyraflow.com"],["Book a Call","#cta"],["WhatsApp","#"]].map(([l,h]) => (
                <a key={l} href={h} className="block text-[13.5px] no-underline mb-2.5 hover:text-white transition-colors" style={{ color:"rgba(176,210,240,0.4)" }}>{l}</a>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap justify-between items-center gap-3 pt-6 border-t border-sky-400/7 text-[12.5px]" style={{ color:"rgba(176,210,240,0.25)" }}>
            <span>© 2025 ZyraFlow. All rights reserved.</span>
            <span>
              <a href="#" className="hover:text-sky-400 transition-colors no-underline" style={{ color:"rgba(56,189,248,0.42)" }}>Privacy Policy</a>
              <span className="mx-2">·</span>
              <a href="#" className="hover:text-sky-400 transition-colors no-underline" style={{ color:"rgba(56,189,248,0.42)" }}>Terms of Service</a>
            </span>
          </div>
        </div>
      </footer>
    </>
  );
}