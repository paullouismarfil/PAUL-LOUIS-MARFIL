import { useState, useEffect, useRef } from "react";
import {
  MapPin, Mail, ArrowUpRight, Moon, Sun, MessageSquare,
  ShieldCheck, Cpu, Monitor, Code, Database, Award, Star, X, Send, Sparkles,
  Download, Calendar
} from "lucide-react";
import lightPic from './assets/e.jpg'; 
import darkPic from './assets/w.jpg';
// 💡 MAG-IMPORT KA NG PICTURE NG PROJECT MO RITO, HALIMBAWA:
// import swracmsPic from './assets/swracms.jpg'; 

// ═══════════════════════════════════════════════════════════════════
// ✏️  YOUR DATA — Edit everything in this block
// ═══════════════════════════════════════════════════════════════════
const ME = {
  name: "Paul Louis G. Marfil",
  title: "Junior Full-Stack Developer",
  location: "Alangan, Sibalom, Antique, Philippines",
  email: "paullouismarfil27@gmail.com",
  resumeUrl: "src/assets/paul-louis-marfil.pdf", // 💡 Ilagay ang iyong resume PDF file sa 'public' folder at pangalanan ito ng ganito.

  lightPhoto: lightPic,
  darkPhoto: darkPic,

  badge: {
    text: "TESDA NC II Certified · Computer Systems Servicing",
    href: "https://www.tesda.gov.ph/Gallery/Details/12375",
  },

  about: [
    "I am an Information Technology graduate specializing in AI-assisted full-stack web development and computer systems infrastructure. By combining theoretical IT foundations with modern AI-driven development workflows, I efficiently architect, build, and deploy end-to-end digital applications.",
    "With dual expertise in software solutions and hardware maintenance — backed by a TESDA NC II Certification and Cisco Academy training — I confidently bridge the gap between frontend user experiences, secure backend systems, and stable network infrastructure.",
  ],

  techStack: {
    Frontend: ["React", "Vite", "Tailwind", "JavaScript", "HTML", "CSS"],
    "Backend & DB": ["Node.js", "Supabase", "PostgreSQL", "MySQL", "REST APIs"],
    "Auth": ["Supabase Auth", "Google Auth"],
    "Tools & AI": [ "Git", "GitHub", "ChatGPT", "Gemini AI"],
  },

  services: [
    { title: "Full-Stack Dev", desc: "Building responsive web apps with React and cloud databases.", icon: "code" },
    { title: "IT Systems", desc: "Diagnosing and optimizing hardware and OS environments.", icon: "monitor" },
    { title: "Database Design", desc: "Architecting structured relational databases for scale.", icon: "db" },
  ],

  projects: [
    {
      title: "SWRaCMS",
      subtitle: "Smart Waste Recording & Collection Management System",
      desc: "A comprehensive full-stack capstone web platform designed to streamline, track, and automate waste collection records and scheduling operations.",
      tech: ["React", "Tailwind CSS", "Supabase", "PostgreSQL", "Vite", "Vercel"],
      url: "https://capstone-swracms.vercel.app/",
      date: "Jan 2026 – Dec 2026", // 💡 Petsa kung kailan ginawa at natapos
      img: "src/assets/gg.png", // 💡 Ipalit mo rito yung inimport mong variable (ex: swracmsPic) kapag meron na.
    },
  ],

  experience: [
    { role: "Hardware & Help Desk Support", company: "ICTU – University of Antique", period: "Aug 2025 – Sep 2025", type: "Immersion" },
    { role: "BS Information Technology", company: "University of Antique", period: "2023 – 2027", type: "Education" },
    { role: "Hello World! 👋", company: "First line of code written", period: "2023", type: "Milestone" },
  ],

  certifications: [
    { title: "Computer Systems Servicing NC II", issuer: "TESDA", icon: "monitor" },
    { title: "Introduction to Cybersecurity", issuer: "Cisco Networking Academy", icon: "shield" },
    { title: "Introduction to IoT & Digital Transformation", issuer: "Cisco Networking Academy", icon: "cpu" },
  ],

  recommendations: [
    {
      quote: "Paul is a dedicated IT professional who consistently delivers quality work. His ability to bridge hardware and software challenges makes him an invaluable team member.",
      name: "Mark Anthony Moises",
      role: "ICTU Director – University of Antique",
    },
  ],

  socials: {
    GitHub: "https://github.com/paullouismarfil",
    LinkedIn: "https://www.linkedin.com/feed/",
    Facebook: "https://www.facebook.com/poollowis",
  },
};

// ═══════════════════════════════════════════════════════════════════
// AI CHATBOT SYSTEM KNOWLEDGE
// ═══════════════════════════════════════════════════════════════════
const getAIResponse = (input) => {
  const query = input.toLowerCase();
  if (query.includes("swracms") || query.includes("project") || query.includes("capstone")) {
    return "Paul developed SWRaCMS (Smart Waste Recording & Collection Management System). It's a full-stack platform built using React, Tailwind CSS, Vite, and Supabase (PostgreSQL) to handle real-time automated waste reporting.";
  }
  if (query.includes("skills") || query.includes("tech") || query.includes("stack") || query.includes("languages")) {
    return "Paul's core stack includes React, Tailwind CSS, Node.js, Supabase, PostgreSQL, and MySQL. He is also proficient in AI prompt workflows and hardware systems diagnosis.";
  }
  if (query.includes("experience") || query.includes("work") || query.includes("immersion")) {
    return "Paul worked as a Hardware & Help Desk Support assistant during his Immersion at the ICTU – University of Antique. He has been coding since 2023!";
  }
  if (query.includes("tesda") || query.includes("cert") || query.includes("cisco")) {
    return "He is TESDA NC II Certified in Computer Systems Servicing. He also holds professional Cisco Networking Academy certificates in Cybersecurity, IoT, and Digital Transformation.";
  }
  if (query.includes("contact") || query.includes("email") || query.includes("hire") || query.includes("resume")) {
    return `You can message Paul straight at ${ME.email}, pitch a project via email, or download his tech resume directly using the 'Download Resume' button at the top header!`;
  }
  return "I can answer specific questions regarding Paul's SWRaCMS project, his technical skills, TESDA credentials, or educational timeline. What would you like to know?";
};

// ═══════════════════════════════════════════════════════════════════
// THEME TOKENS
// ═══════════════════════════════════════════════════════════════════
const DARK = {
  bg: "#09090b", card: "#0d0d0f", cardAlt: "#111113",
  border: "#27272a", sub: "#1e1e21", text: "#e4e4e7", semi: "#f4f4f5", strong: "#ffffff", muted: "#a1a1aa", tag: "#18181b",
  accBg: "rgba(59, 130, 246, 0.15)", accBorder: "rgba(59, 130, 246, 0.4)", accText: "#60a5fa", dot: "#ffffff", shadow: "rgba(0,0,0,0.60)", shadowHover: "rgba(0,0,0,0.80)", solidBlackText: "#ffffff"
};

const LIGHT = {
  bg: "#ffffff", card: "#f4f4f5", cardAlt: "#e4e4e7", border: "#e4e4e7", sub: "#d4d4d8", text: "#27272a", semi: "#000000", strong: "#000000", muted: "#71717a", tag: "#e4e4e7",
  accBg: "#eff6ff", accBorder: "#bfdbfe", accText: "#1d4ed8", dot: "#000000", shadow: "rgba(0,0,0,0.02)", shadowHover: "rgba(0,0,0,0.08)", solidBlackText: "#000000"
};

// ═══════════════════════════════════════════════════════════════════
// HELPER COMPONENTS
// ═══════════════════════════════════════════════════════════════════
function CustomSocialIcon({ name, color }) {
  const lowercaseName = name.toLowerCase();
  if (lowercaseName === "facebook") {
    return <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>;
  }
  if (lowercaseName === "linkedin") {
    return <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>;
  }
  if (lowercaseName === "github") {
    return <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>;
  }
  return null;
}

function SLabel({ children, t }) {
  return <h2 style={{ fontSize: "1.25rem", fontWeight: 700, color: t.strong, marginBottom: "1rem", marginTop: 0, fontFamily: "Inter, sans-serif" }}>{children}</h2>;
}

function Chip({ label, t }) {
  return <span className="chip-effect" style={{ fontSize: "0.6875rem", padding: "4px 10px", background: t.tag, border: `1px solid ${t.border}`, borderRadius: "7px", color: t.text, fontWeight: 600, display: "inline-block", transition: "all 0.2s ease" }}>{label}</span>;
}

function HoverCard({ children, t, style = {}, noPadding = false }) {
  const [hov, setHov] = useState(false);
  return (
    <div
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      className="project-card-wrapper"
      style={{
        background: hov ? t.cardAlt : t.card, border: `1px solid ${t.border}`, borderRadius: "16px", padding: noPadding ? "0" : "1.1rem",
        boxShadow: hov ? `0 10px 25px -5px ${t.shadowHover}` : `0 1px 3px ${t.shadow}`,
        transform: hov ? "translateY(-4px)" : "translateY(0)",
        transition: "background 0.25s cubic-bezier(0.4, 0, 0.2, 1), transform 0.25s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.25s cubic-bezier(0.4, 0, 0.2, 1)",
        overflow: "hidden",
        ...style,
      }}
    >
      {children}
    </div>
  );
}

function IconBox({ type, t, size = 15 }) {
  const s = { color: t.text, strokeWidth: 2.5 };
  if (type === "code") return <Code size={size} style={s} />;
  if (type === "monitor") return <Monitor size={size} style={s} />;
  if (type === "shield") return <ShieldCheck size={size} style={s} />;
  if (type === "cpu") return <Cpu size={size} style={s} />;
  return <Database size={size} style={s} />;
}

function SmallIcon({ type, t }) {
  return (
    <div style={{ padding: "7px", background: t.tag, border: `1px solid ${t.border}`, borderRadius: "9px", display: "flex", alignItems: "center", flexShrink: 0 }}>
      <IconBox type={type} t={t} />
    </div>
  );
}

function ProfilePic({ isDark }) {
  return (
    <div style={{ width: "100%", height: "100%", position: "relative" }}>
      <img src={ME.lightPhoto} alt="Light" style={{ width: "100%", height: "100%", objectFit: "cover", position: "absolute", opacity: isDark ? 0 : 1, transition: "opacity 0.5s ease" }} />
      <img src={ME.darkPhoto} alt="Dark" style={{ width: "100%", height: "100%", objectFit: "cover", position: "absolute", opacity: isDark ? 1 : 0, transition: "opacity 0.5s ease" }} />
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════
// MAIN APP COMPONENT
// ═══════════════════════════════════════════════════════════════════
export default function App() {
  const [isDark, setIsDark] = useState(() => {
    try { return window.matchMedia("(prefers-color-scheme: dark)").matches; } catch { return true; }
  });

  // Chatbot state logic
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [messages, setMessages] = useState([
    { sender: "bot", text: "Based on Paul's tech stack, I can tell you about his experience with Supabase or React. What would you like to know?" }
  ]);
  const [inputVal, setInputVal] = useState("");
  const chatEndRef = useRef(null);

  useEffect(() => {
    if (isChatOpen) chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isChatOpen]);

  const handleSendChat = (e) => {
    e.preventDefault();
    if (!inputVal.trim()) return;

    const currentMsg = inputVal;
    setMessages((prev) => [...prev, { sender: "user", text: currentMsg }]);
    setInputVal("");

    setTimeout(() => {
      const systemReply = getAIResponse(currentMsg);
      setMessages((prev) => [...prev, { sender: "bot", text: systemReply }]);
    }, 550);
  };

  const t = isDark ? DARK : LIGHT;
  const divider = { borderTop: `1px solid ${t.border}`, marginTop: "2.5rem", paddingTop: "2.5rem" };

  return (
    <div style={{ minHeight: "100vh", background: t.bg, color: t.text, fontFamily: "'Inter', sans-serif", transition: "background 0.5s cubic-bezier(0.4, 0, 0.2, 1)" }}>

      <style>{`
        .reveal-container { animation: revealUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        @keyframes revealUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        .grid-main { display: grid; grid-template-columns: 1fr 280px; gap: 3.5rem; align-items: start; }
        @media (max-width: 768px) { .grid-main { grid-template-columns: 1fr; gap: 2.5rem; } }
        .grid-services { display: grid; grid-template-columns: repeat(3, 1fr); gap: 0.6rem; }
        @media (max-width: 520px) { .grid-services { grid-template-columns: 1fr; } }
        .grid-tech { display: grid; grid-template-columns: 1fr 1fr; gap: 1.25rem; }
        @media (max-width: 460px) { .grid-tech { grid-template-columns: 1fr; } }
        .header-flex { display: flex; gap: 2rem; align-items: flex-start; flex-wrap: wrap; }
        
        .cta-btn {
          background: ${t.card}; border: 1px solid ${t.border}; color: ${t.text};
          padding: 8px 16px; border-radius: 10px; font-size: 0.85rem; font-weight: 600;
          display: inline-flex; align-items: center; gap: 6px; cursor: pointer; transition: all 0.2s ease;
          box-shadow: 0 1px 2px ${t.shadow};
          text-decoration: none;
        }
        .cta-btn:hover { background: ${t.cardAlt}; transform: translateY(-1px); box-shadow: 0 4px 12px ${t.shadowHover}; }
        
        .soc-link {
          display: flex; justify-content: space-between; align-items: center;
          padding: 10px 14px; background: ${t.card}; border: 1px solid ${t.border};
          border-radius: 11px; color: ${t.text}; font-size: 0.8rem; font-weight: 600; transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
          text-decoration: none;
        }
        .soc-link:hover { background: ${t.cardAlt}; transform: translateX(4px); }
        .soc-link:hover svg { transform: translate(1px, -1px); transition: transform 0.2s ease; }
        
        .badge-link { display: inline-flex; align-items: center; gap: 5px; padding: 5px 12px; background: ${t.accBg}; border: 1px solid ${t.accBorder}; border-radius: 7px; color: ${t.accText}; font-size: 0.75rem; font-weight: 700; transition: all 0.2s; text-decoration: none; }
        .badge-link:hover { opacity: 0.9; transform: translateY(-0.5px); }
        
        .profile-box { width: 120px; height: 120px; border-radius: 20px; overflow: hidden; border: 1px solid ${t.border}; flex-shrink: 0; box-shadow: 0 4px 15px ${t.shadow}; transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.3s; }
        .profile-box:hover { transform: scale(1.04) rotate(1deg); box-shadow: 0 8px 24px ${t.shadowHover}, 0 0 0 3px rgba(59, 130, 246, 0.2); }
        
        .chip-effect:hover { background: ${isDark ? "rgba(59, 130, 246, 0.12)" : "#eff6ff"} !important; color: #3b82f6 !important; border-color: rgba(59, 130, 246, 0.3) !important; transform: translateY(-1.5px); }
        
        /* Project Image Effects */
        .project-img-container { width: 100%; height: 180px; overflow: hidden; border-bottom: 1px solid ${t.border}; position: relative; }
        .project-img { width: 100%; height: 100%; object-fit: cover; filter: grayscale(20%); transition: transform 0.5s cubic-bezier(0.4, 0, 0.2, 1), filter 0.5s; }
        .project-card-wrapper:hover .project-img { transform: scale(1.03); filter: grayscale(0%); }

        /* Interactive Chat Glowing Pulse & Glass Effect */
        .chat-floating-panel {
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border: 1px solid ${isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.06)"} !important;
          box-shadow: 0 20px 40px -5px rgba(0,0,0,0.3), 0 0 0 1px rgba(59, 130, 246, 0.05) !important;
        }
        .pulse-glow { position: relative; }
        .pulse-glow::before {
          content: ''; position: absolute; top: 0; left: 0; right: 0; bottom: 0;
          border-radius: 50%; background: #3b82f6; opacity: 0.25; z-index: -1;
          animation: pulseRing 2s cubic-bezier(0.215, 0.610, 0.355, 1) infinite;
        }
        @keyframes pulseRing { 0% { transform: scale(0.95); opacity: 0.5; } 100% { transform: scale(1.3); opacity: 0; } }
      `}</style>

      <div className="reveal-container" style={{ maxWidth: "1000px", margin: "0 auto", padding: "4rem 1.5rem 6rem" }}>

        {/* ══ HEADER ══════════════════════════════════════════ */}
        <header style={{ marginBottom: "3.5rem" }}>
          <div className="header-flex">
            <div className="profile-box"><ProfilePic isDark={isDark} /></div>

            <div style={{ flex: 1, minWidth: "220px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", flexWrap: "wrap" }}>
                <h1 style={{ fontSize: "2rem", fontWeight: 800, color: t.strong, letterSpacing: "-0.04em", margin: 0 }}>{ME.name}</h1>
                <svg width="20" height="20" viewBox="0 0 24 24" style={{ fill: "#3b82f6" }}><path d="M22.5 12.5c0-1.58-.875-2.95-2.148-3.6.154-.435.238-.905.238-1.4 0-2.21-1.71-3.99-3.818-3.99-.48 0-.94.1-1.348.27C14.825 2.515 13.512 1.5 12 1.5s-2.825 1.015-3.422 2.28c-.406-.17-.866-.27-1.348-.27-2.108 0-3.818 1.78-3.818 3.99 0 .495.084.965.238 1.4-1.273.65-2.148 2.02-2.148 3.6 0 1.58.875 2.95 2.148 3.6-.154.435-.238.905-.238 1.4 0 2.21 1.71 3.99 3.818 3.99.48 0 .94-.1 1.348-.27.597 1.265 1.91 2.28 3.422 2.28s2.825-1.015 3.422-2.28c.406.17.866.27 1.348.27 2.108 0 3.818-1.78 3.818-3.99 0-.495-.084-.965-.238-1.4 1.273-.65 2.148-2.02 2.148-3.6zm-12.72 4.13l-3.32-3.41 1.42-1.43 1.9 1.96 5.42-5.58 1.43 1.43-6.85 7.03z" /></svg>
              </div>

              <p style={{ color: t.solidBlackText, fontSize: "0.8rem", margin: "0.5rem 0 0", display: "flex", alignItems: "center", gap: "6px", fontWeight: 600 }}>
                <MapPin size={14} style={{ strokeWidth: 2.5 }} /> {ME.location}
              </p>

              <div style={{ marginTop: "0.75rem" }}>
                <a href={ME.badge.href} target="_blank" rel="noreferrer" className="badge-link"><Award size={13} /> {ME.badge.text}</a>
              </div>

              <p style={{ color: t.text, fontSize: "1.05rem", fontWeight: 500, marginTop: "0.8rem" }}>{ME.title}</p>

              {/* ACTION BUTTONS (EMAIL & DOWNLOAD RESUME) */}
              <div style={{ display: "flex", gap: "0.6rem", marginTop: "1.25rem", flexWrap: "wrap" }}>
                <a href={`mailto:${ME.email}`} className="cta-btn" style={{ background: isDark ? "rgba(59,130,246,0.1)" : "#eff6ff", borderColor: isDark ? "rgba(59,130,246,0.3)" : "#bfdbfe" }}>
                  <Mail size={14} style={{ strokeWidth: 2.5, color: "#3b82f6" }} /> 
                  <span style={{ color: isDark ? "#fff" : "#1d4ed8", fontWeight: 700 }}>Send Email</span>
                </a>

                <a href={ME.resumeUrl} download="Paul_Louis_Marfil_Resume.pdf" className="cta-btn">
                  <Download size={14} style={{ strokeWidth: 2.5 }} />
                  <span>Download Resume</span>
                </a>
              </div>
            </div>

            <button onClick={() => setIsDark((d) => !d)} style={{ width: "50px", height: "26px", borderRadius: "9999px", background: isDark ? "#27272a" : "#e4e4e7", border: "none", position: "relative", padding: "3px", display: "flex", alignItems: "center", cursor: "pointer" }}>
              <div style={{ width: "20px", height: "20px", borderRadius: "50%", background: isDark ? "#09090b" : "#ffffff", position: "absolute", left: isDark ? "27px" : "3px", transition: "left 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)" }}>
                {isDark ? <Moon size={11} style={{ color: "#a1a1aa", margin: "4px" }} /> : <Sun size={11} style={{ color: "#000000", margin: "4px" }} />}
              </div>
            </button>
          </div>
        </header>

        {/* ══ TWO-COLUMN GRID ════════════════════════════════ */}
        <div className="grid-main">
          
          {/* LEFT INNER COLUMN */}
          <div style={{ display: "flex", flexDirection: "column", gap: "2.5rem" }}>
            
            {/* ABOUT SECTION */}
            <section>
              <SLabel t={t}>About</SLabel>
              {ME.about.map((p, i) => (
                <p key={i} style={{ color: t.text, fontSize: "0.95rem", lineHeight: 1.7, margin: "0 0 1rem", fontWeight: 400 }}>{p}</p>
              ))}
            </section>

            {/* WHAT I DO SECTION */}
            <section style={divider}>
              <SLabel t={t}>What I Do</SLabel>
              <div className="grid-services">
                {ME.services.map((svc, i) => (
                  <HoverCard key={i} t={t}>
                    <div style={{ width: "32px", height: "32px", background: t.tag, border: `1px solid ${t.border}`, borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "0.75rem" }}>
                      <IconBox type={svc.icon} t={t} />
                    </div>
                    <h3 style={{ color: t.strong, fontSize: "0.85rem", fontWeight: 700, margin: "0 0 0.3rem" }}>{svc.title}</h3>
                    <p style={{ color: t.text, fontSize: "0.75rem", lineHeight: 1.6, margin: 0 }}>{svc.desc}</p>
                  </HoverCard>
                ))}
              </div>
            </section>

            {/* SKILLS SECTION */}
            <section style={divider}>
              <SLabel t={t}>Skills & Tech Stack</SLabel>
              <div className="grid-tech">
                {Object.entries(ME.techStack).map(([cat, items]) => (
                  <div key={cat}>
                    <p style={{ fontSize: "0.7rem", fontWeight: 700, color: t.muted, letterSpacing: "0.05em", textTransform: "uppercase", margin: "0 0 0.6rem" }}>{cat}</p>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "0.35rem" }}>
                      {items.map((item) => <Chip key={item} label={item} t={t} />)}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* FEATURED PROJECTS */}
            <section style={divider}>
              <SLabel t={t}>Featured Projects</SLabel>
              <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
                {ME.projects.map((p, i) => (
                  <HoverCard key={i} t={t} noPadding={true}>
                    {p.img && (
                      <div className="project-img-container">
                        <img src={p.img} alt={p.title} className="project-img" />
                      </div>
                    )}
                    <div style={{ padding: "1.1rem" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "1rem" }}>
                        <div>
                          <h3 style={{ color: t.strong, fontSize: "1rem", fontWeight: 700, margin: 0 }}>{p.title}</h3>
                          <p style={{ color: t.muted, fontSize: "0.75rem", margin: "4px 0 0" }}>{p.subtitle}</p>
                          {p.date && (
                            <p style={{ color: t.accText, fontSize: "0.7rem", fontWeight: 600, marginTop: "6px", display: "flex", alignItems: "center", gap: "4px" }}>
                              <Calendar size={12} /> {p.date}
                            </p>
                          )}
                        </div>
                        <a href={p.url} target="_blank" rel="noreferrer" className="cta-btn" style={{ padding: "6px" }}><ArrowUpRight size={14} /></a>
                      </div>
                      <p style={{ color: t.text, fontSize: "0.85rem", lineHeight: 1.65, marginTop: "0.75rem" }}>{p.desc}</p>
                      <div style={{ display: "flex", flexWrap: "wrap", gap: "0.35rem", marginTop: "0.85rem" }}>
                        {p.tech.map((tech) => <Chip key={tech} label={tech} t={t} />)}
                      </div>
                    </div>
                  </HoverCard>
                ))}
              </div>
            </section>

          </div>

          {/* RIGHT INNER COLUMN */}
          <div style={{ display: "flex", flexDirection: "column", gap: "2.5rem" }}>
            
            {/* SOCIAL LINKS */}
            <section>
              <SLabel t={t}>Links</SLabel>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                {Object.entries(ME.socials).map(([name, url]) => (
                  <a key={name} href={url} target="_blank" rel="noreferrer" className="soc-link">
                    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                      <CustomSocialIcon name={name} color={t.text} />
                      <span>{name}</span>
                    </div>
                    <ArrowUpRight size={13} style={{ transition: "transform 0.2s ease" }} />
                  </a>
                ))}
              </div>
            </section>

            {/* TIMELINE EXPERIENCE */}
            <section style={divider}>
              <SLabel t={t}>Experience</SLabel>
              <div style={{ position: "relative", paddingLeft: "1.25rem", borderLeft: `2px solid ${t.border}` }}>
                {ME.experience.map((exp, i) => (
                  <div key={i} style={{ position: "relative", paddingBottom: "1.5rem" }}>
                    <div style={{ position: "absolute", width: "8px", height: "8px", background: t.dot, borderRadius: "50%", left: "-1.55rem", top: "5px", outline: `3px solid ${t.bg}` }} />
                    <span style={{ fontSize: "0.6rem", fontWeight: 700, textTransform: "uppercase", color: t.accText, background: t.accBg, padding: "2px 6px", borderRadius: "5px" }}>{exp.type}</span>
                    <h4 style={{ color: t.strong, fontSize: "0.85rem", fontWeight: 700, margin: "0.3rem 0 2px" }}>{exp.role}</h4>
                    <p style={{ color: t.text, fontSize: "0.75rem", margin: 0 }}>{exp.company}</p>
                    <p style={{ color: t.muted, fontSize: "0.65rem", margin: "2px 0 0" }}>{exp.period}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* CERTIFICATIONS SECTION */}
            <section style={divider}>
              <SLabel t={t}>Certifications</SLabel>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
                {ME.certifications.map((cert, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
                    <SmallIcon type={cert.icon} t={t} />
                    <div>
                      <h4 style={{ color: t.strong, fontSize: "0.75rem", fontWeight: 700, margin: 0 }}>{cert.title}</h4>
                      <p style={{ color: t.muted, fontSize: "0.65rem", margin: 0 }}>{cert.issuer}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* RECOMMENDATIONS SECTION */}
            <section style={divider}>
              <SLabel t={t}>Recommendations</SLabel>
              {ME.recommendations.map((rec, i) => (
                <div key={i} style={{ position: "relative" }}>
                  <div style={{ display: "flex", gap: "2px", marginBottom: "0.35rem" }}>
                    {[...Array(5)].map((_, sIdx) => <Star key={sIdx} size={10} style={{ fill: "#eab308", stroke: "none" }} />)}
                  </div>
                  <p style={{ color: t.text, fontSize: "0.75rem", fontStyle: "italic", lineHeight: 1.5, margin: "0 0 0.5rem" }}>"{rec.quote}"</p>
                  <p style={{ color: t.strong, fontSize: "0.7rem", fontWeight: 700, margin: 0 }}>{rec.name}</p>
                  <p style={{ color: t.muted, fontSize: "0.65rem", margin: 0 }}>{rec.role}</p>
                </div>
              ))}
            </section>

          </div>
        </div>

        {/* FOOTER */}
        <footer style={{ marginTop: "5rem", borderTop: `1px solid ${t.border}`, paddingTop: "2rem", display: "flex", justifyContent: "center" }}>
          <p style={{ color: t.solidBlackText, fontSize: "0.8rem", fontWeight: 600, margin: 0 }}>© 2026 Paul Louis G. Marfil · All rights reserved.</p>
        </footer>

      </div>

      {/* ══ FIXED CHATBOT FLOATING PANEL (BOTTOM RIGHT CORNER) ═════════ */}
      <div style={{ position: "fixed", bottom: "24px", right: "24px", zIndex: 9999 }}>
        
        {/* INTERACTIVE FLOATING BOX */}
        {isChatOpen && (
          <div className="chat-floating-panel" style={{ width: "340px", height: "420px", background: isDark ? "rgba(30, 30, 36, 0.85)" : "rgba(255, 255, 255, 0.9)", borderRadius: "16px", display: "flex", flexDirection: "column", overflow: "hidden", marginBottom: "12px", animation: "revealUp 0.25s cubic-bezier(0.34, 1.56, 0.64, 1)" }}>
            
            {/* PANEL HEADER */}
            <div style={{ padding: "12px 16px", background: isDark ? "rgba(20, 20, 22, 0.9)" : "rgba(244, 244, 245, 0.9)", borderBottom: `1px solid ${t.border}`, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <Sparkles size={16} style={{ color: "#3b82f6", fill: "#3b82f6" }} />
                <span style={{ fontWeight: 700, fontSize: "0.85rem", color: t.strong }}>Chat with IBOK</span>
              </div>
              <button onClick={() => setIsChatOpen(false)} style={{ background: "none", border: "none", color: t.muted, cursor: "pointer", display: "flex" }}><X size={16} /></button>
            </div>

            {/* CHAT MESSAGES PANEL */}
            <div style={{ flex: 1, padding: "16px", overflowY: "auto", display: "flex", flexDirection: "column", gap: "12px" }}>
              {messages.map((msg, i) => (
                <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: msg.sender === "user" ? "flex-end" : "flex-start" }}>
                  <span style={{ fontSize: "0.65rem", fontWeight: 600, color: t.muted, marginBottom: "3px" }}>
                    {msg.sender === "user" ? "User" : "Paul's AI"}
                  </span>
                  <div style={{ maxWidth: "85%", padding: "10px 12px", borderRadius: "12px", fontSize: "0.8rem", lineHeight: 1.4, background: msg.sender === "user" ? "#3b82f6" : (isDark ? "#27272a" : "#e4e4e7"), color: msg.sender === "user" ? "#ffffff" : t.strong }}>
                    {msg.text}
                  </div>
                </div>
              ))}
              <div ref={chatEndRef} />
            </div>

            {/* CHAT FORM INPUT BOX */}
            <form onSubmit={handleSendChat} style={{ padding: "10px", borderTop: `1px solid ${t.border}`, display: "flex", gap: "6px", background: isDark ? "#141416" : "#ffffff" }}>
              <input type="text" value={inputVal} onChange={(e) => setInputVal(e.target.value)} placeholder="Ask about projects, skills, CSS..." style={{ flex: 1, padding: "8px 12px", fontSize: "0.8rem", border: `1px solid ${t.border}`, borderRadius: "20px", background: isDark ? "#1e1e24" : "#f4f4f5", color: t.strong, outline: "none" }} />
              <button type="submit" style={{ background: "#3b82f6", color: "#ffffff", border: "none", width: "32px", height: "32px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}><Send size={14} /></button>
            </form>
          </div>
        )}

        {/* REUSABLE TOGGLE CHAT WIDGET ICON */}
        <button
          onClick={() => setIsChatOpen(!isChatOpen)}
          className={!isChatOpen ? "pulse-glow" : ""}
          style={{
            float: "right", width: "52px", height: "52px", borderRadius: "50%",
            background: "#3b82f6", border: "none", color: "#ffffff",
            display: "flex", alignItems: "center", justifyContent: "center",
            boxShadow: "0 4px 16px rgba(59, 130, 246, 0.4)", cursor: "pointer",
            transition: "transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1)"
          }}
          onMouseEnter={(e) => e.currentTarget.style.transform = "scale(1.08) rotate(5deg)"}
          onMouseLeave={(e) => e.currentTarget.style.transform = "scale(1) rotate(0deg)"}
        >
          {isChatOpen ? <X size={22} /> : <MessageSquare size={22} />}
        </button>

      </div>

    </div>
  );
}