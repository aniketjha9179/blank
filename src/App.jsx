import { useState, useEffect, useRef } from "react";

// ─── REPLACE THIS with your actual girl image URL ───────────────────────────
// Option 1: Import local file → import girlImg from "./assets/girl.png";
// Option 2: Use a URL string like below
const GIRL_IMAGE = "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=800&q=90&fit=crop&crop=top";
// ────────────────────────────────────────────────────────────────────────────

const useScrollY = () => {
  const [y, setY] = useState(0);
  useEffect(() => {
    const h = () => setY(window.scrollY);
    window.addEventListener("scroll", h, { passive: true });
    return () => window.removeEventListener("scroll", h);
  }, []);
  return y;
};

const useInView = (threshold = 0.12) => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, visible];
};

// ─── Global Styles ───────────────────────────────────────────────────────────
const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;0,700;1,300;1,400;1,600;1,700&family=Outfit:wght@200;300;400;500;600;700&display=swap');
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    html { scroll-behavior: smooth; }
    body { background: #07070C; color: #f2eae0; font-family: 'Outfit', sans-serif; overflow-x: hidden; }
    ::-webkit-scrollbar { width: 3px; }
    ::-webkit-scrollbar-thumb { background: #E10600; border-radius: 2px; }
    .sf { font-family: 'Cormorant Garamond', serif; }

    @keyframes floatY {
      0%, 100% { transform: translateY(0px); }
      50% { transform: translateY(-16px); }
    }
    @keyframes shimmer {
      0% { background-position: -400% center; }
      100% { background-position: 400% center; }
    }
    @keyframes pulseGlow {
      0%, 100% { opacity: 0.5; box-shadow: 0 0 6px #E10600; }
      50% { opacity: 1; box-shadow: 0 0 14px #E10600; }
    }
    @keyframes particleDrift {
      0% { transform: translateY(0) translateX(0); opacity: 0; }
      15% { opacity: 1; }
      85% { opacity: 0.6; }
      100% { transform: translateY(-100px) translateX(15px); opacity: 0; }
    }
    @keyframes rotateSlow {
      from { transform: translate(-50%, -50%) rotate(0deg); }
      to { transform: translate(-50%, -50%) rotate(360deg); }
    }
    @keyframes breatheGlow {
      0%, 100% { opacity: 0.4; transform: scale(1); }
      50% { opacity: 0.8; transform: scale(1.04); }
    }
    @keyframes slideUp {
      from { opacity: 0; transform: translateY(40px); }
      to { opacity: 1; transform: translateY(0); }
    }

    .float-girl { animation: floatY 7s ease-in-out infinite; }
    .shimmer-txt {
      background: linear-gradient(90deg, #f2eae0 0%, #E10600 20%, #ff9080 50%, #E10600 80%, #f2eae0 100%);
      background-size: 400% auto;
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      animation: shimmer 5s linear infinite;
    }
    .glow-btn { transition: all 0.3s ease !important; }
    .glow-btn:hover {
      box-shadow: 0 0 35px rgba(225,6,0,0.75), 0 0 70px rgba(225,6,0,0.25) !important;
      transform: translateY(-2px) !important;
    }
    .glass {
      background: rgba(255,255,255,0.03);
      backdrop-filter: blur(14px);
      -webkit-backdrop-filter: blur(14px);
      border: 1px solid rgba(255,255,255,0.07);
    }
    .card-hover {
      transition: all 0.35s ease;
      cursor: default;
    }
    .card-hover:hover {
      background: rgba(225,6,0,0.05) !important;
      border-color: rgba(225,6,0,0.35) !important;
      transform: translateY(-5px);
      box-shadow: 0 16px 50px rgba(225,6,0,0.12);
    }

    /* Mobile responsive */
    @media (max-width: 768px) {
      .hero-grid { flex-direction: column !important; }
      .hero-girl { 
        position: relative !important; width: 100% !important; height: 70vw !important;
        right: auto !important; bottom: auto !important; max-width: 100% !important;
      }
      .hero-text { max-width: 100% !important; padding-top: 20px !important; }
      .feat-grid { grid-template-columns: 1fr !important; }
      .steps-grid { grid-template-columns: 1fr 1fr !important; }
      .reviews-grid { grid-template-columns: 1fr !important; }
    }
    @media (max-width: 480px) {
      .steps-grid { grid-template-columns: 1fr !important; }
    }
  `}</style>
);

// ─── Navbar ───────────────────────────────────────────────────────────────────
const Navbar = () => {
  const y = useScrollY();
  const solid = y > 60;
  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 300,
      background: solid ? "rgba(7,7,12,0.96)" : "transparent",
      backdropFilter: solid ? "blur(22px)" : "none",
      borderBottom: solid ? "1px solid rgba(225,6,0,0.14)" : "none",
      transition: "all 0.4s ease",
      padding: "18px 0"
    }}>
      <div style={{ maxWidth: 1380, margin: "0 auto", padding: "0 32px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div className="sf" style={{ fontSize: 22, fontWeight: 700, letterSpacing: "0.05em", color: "#f2eae0" }}>
          <span style={{ color: "#E10600" }}>É</span>LITE&nbsp;
          <span style={{ fontStyle: "italic", fontWeight: 300 }}>Séduction</span>
        </div>
        <div style={{ display: "flex", gap: 34, alignItems: "center" }}>
          {["Program", "Results", "Pricing"].map(l => (
            <a key={l} href="#" style={{ color: "rgba(242,234,224,0.5)", fontSize: 12, letterSpacing: "0.12em", textTransform: "uppercase", textDecoration: "none", transition: "color 0.3s", fontWeight: 400 }}
              onMouseEnter={e => e.target.style.color = "#E10600"}
              onMouseLeave={e => e.target.style.color = "rgba(242,234,224,0.5)"}
            >{l}</a>
          ))}
          <button className="glow-btn" style={{ background: "#E10600", color: "#fff", border: "none", padding: "11px 26px", borderRadius: 2, fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase", fontWeight: 700, cursor: "pointer" }}>
            Apply Now
          </button>
        </div>
      </div>
    </nav>
  );
};

// ─── HERO ─────────────────────────────────────────────────────────────────────
const Hero = () => {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => { const t = setTimeout(() => setLoaded(true), 150); return () => clearTimeout(t); }, []);

  return (
    <section style={{ minHeight: "100vh", position: "relative", overflow: "hidden", background: "#07070C", display: "flex", alignItems: "center" }}>

      {/* ── Atmosphere layers ── */}
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 85% 75% at 65% 45%, rgba(225,6,0,0.16) 0%, transparent 55%)" }} />
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 50% 60% at 85% 20%, rgba(130,0,50,0.12) 0%, transparent 50%)" }} />
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 45% 50% at 10% 80%, rgba(90,0,25,0.14) 0%, transparent 55%)" }} />
      {/* Left dark vignette so text is readable */}
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to right, rgba(7,7,12,0.88) 0%, rgba(7,7,12,0.55) 42%, rgba(7,7,12,0.1) 65%, transparent 100%)" }} />
      {/* Bottom fade */}
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 200, background: "linear-gradient(to top, #07070C 0%, transparent 100%)", zIndex: 10 }} />

      {/* ── Decorative lines ── */}
      <div style={{ position: "absolute", top: "22%", left: 0, right: 0, height: 1, background: "linear-gradient(90deg, transparent, rgba(225,6,0,0.18) 35%, rgba(225,6,0,0.35) 55%, rgba(225,6,0,0.1) 70%, transparent)", zIndex: 2 }} />
      <div style={{ position: "absolute", bottom: "20%", left: 0, right: 0, height: 1, background: "linear-gradient(90deg, transparent, rgba(225,6,0,0.12) 40%, rgba(225,6,0,0.25) 55%, transparent)", zIndex: 2 }} />

      {/* ── GIRL IMAGE — full height, right side, dominant ── */}
      <div
        className="float-girl"
        style={{
          position: "absolute",
          right: 0,
          bottom: 0,
          width: "58%",
          maxWidth: 780,
          height: "100%",
          zIndex: 5,
        }}
      >
        {/* Glow halo behind girl */}
        <div style={{
          position: "absolute", bottom: "5%", left: "50%",
          transform: "translateX(-50%)",
          width: "80%", height: "85%",
          background: "radial-gradient(ellipse 55% 70% at 50% 55%, rgba(225,6,0,0.22) 0%, transparent 65%)",
          filter: "blur(45px)",
          animation: "breatheGlow 4s ease-in-out infinite",
          zIndex: 1
        }} />
        {/* Ring decorations */}
        <div style={{
          position: "absolute", top: "50%", left: "50%",
          width: 560, height: 560, borderRadius: "50%",
          border: "1px solid rgba(225,6,0,0.1)",
          animation: "rotateSlow 30s linear infinite",
          zIndex: 2, pointerEvents: "none"
        }} />
        {/* Actual girl photo */}
        <img
          src={GIRL_IMAGE}
          alt="Elite Model"
          style={{
            position: "absolute",
            bottom: 0,
            left: "50%",
            transform: "translateX(-50%)",
            width: "90%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "top center",
            zIndex: 3,
            // Red tint + cinematic grade
            filter: "contrast(1.08) saturate(0.9) brightness(0.88)",
            // Mask: fade top & sides into background
            WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, black 12%, black 75%, transparent 100%), linear-gradient(to right, transparent 0%, black 15%, black 88%, transparent 100%)",
            WebkitMaskComposite: "destination-in",
            maskImage: "linear-gradient(to bottom, transparent 0%, black 12%, black 75%, transparent 100%), linear-gradient(to right, transparent 0%, black 15%, black 88%, transparent 100%)",
            maskComposite: "intersect",
          }}
        />
        {/* Red overlay on image for mood */}
        <div style={{
          position: "absolute", bottom: 0, left: "50%", transform: "translateX(-50%)",
          width: "90%", height: "100%",
          background: "linear-gradient(180deg, transparent 30%, rgba(225,6,0,0.06) 60%, rgba(130,0,30,0.18) 85%, rgba(7,7,12,0.9) 100%)",
          zIndex: 4, pointerEvents: "none",
          WebkitMaskImage: "linear-gradient(to right, transparent 0%, black 15%, black 88%, transparent 100%)",
          maskImage: "linear-gradient(to right, transparent 0%, black 15%, black 88%, transparent 100%)",
        }} />
      </div>

      {/* Floating red particles */}
      {[...Array(12)].map((_, i) => (
        <div key={i} style={{
          position: "absolute",
          width: i % 3 === 0 ? 5 : 3, height: i % 3 === 0 ? 5 : 3,
          borderRadius: "50%",
          background: i % 5 === 0 ? "rgba(255,180,130,0.9)" : "#E10600",
          boxShadow: "0 0 8px rgba(225,6,0,0.9)",
          left: `${12 + (i * 7) % 70}%`,
          top: `${10 + (i * 11) % 75}%`,
          animation: `particleDrift ${3.5 + i * 0.55}s ease-in-out infinite`,
          animationDelay: `${i * 0.38}s`,
          zIndex: 8, pointerEvents: "none"
        }} />
      ))}

      {/* ── TEXT CONTENT ── */}
      <div style={{ position: "relative", zIndex: 20, maxWidth: 1380, margin: "0 auto", padding: "0 48px 0 48px", width: "100%", paddingTop: 100 }}>
        <div className="hero-text" style={{ maxWidth: 500 }}>



          {/* Headline */}
          <h1 className="sf" style={{
            fontSize: "clamp(50px, 5.8vw, 84px)", fontWeight: 700,
            lineHeight: 1.02, letterSpacing: "-0.025em", marginBottom: 26,
            opacity: loaded ? 1 : 0,
            transform: loaded ? "translateY(0)" : "translateY(45px)",
            transition: "all 1.1s ease 0.25s"
          }}>
            <span style={{ display: "block" }}>She Will</span>
            <span className="shimmer-txt sf" style={{ display: "block", fontStyle: "italic", lineHeight: 1.1 }}>Come to You</span>
          </h1>

          <p style={{
            fontSize: 16, color: "rgba(242,234,224,0.48)", lineHeight: 1.9,
            fontWeight: 300, maxWidth: 400, marginBottom: 42,
            opacity: loaded ? 1 : 0, transition: "all 1.1s ease 0.45s"
          }}>
            Master the art of magnetism, attraction, and irresistible confidence. Become the man she can't stop thinking about.
          </p>

          {/* CTAs */}
          <div style={{
            display: "flex", gap: 14, flexWrap: "wrap",
            opacity: loaded ? 1 : 0, transition: "all 1.1s ease 0.65s"
          }}>
            <button className="glow-btn" style={{
              background: "linear-gradient(135deg, #E10600 0%, #8c0000 100%)",
              color: "#fff", border: "none", padding: "17px 38px",
              borderRadius: 2, fontSize: 12, letterSpacing: "0.14em",
              textTransform: "uppercase", fontWeight: 700, cursor: "pointer"
            }}>
              Start Your Transformation
            </button>
            <button
              className="glow-btn"
              style={{
                background: "transparent", color: "rgba(242,234,224,0.72)",
                border: "1px solid rgba(242,234,224,0.16)", padding: "17px 30px",
                borderRadius: 2, fontSize: 12, letterSpacing: "0.14em",
                textTransform: "uppercase", fontWeight: 400, cursor: "pointer",
                display: "flex", alignItems: "center", gap: 10
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(225,6,0,0.55)"; e.currentTarget.style.color = "#fff"; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(242,234,224,0.16)"; e.currentTarget.style.color = "rgba(242,234,224,0.72)"; }}
            >
              <span style={{ width: 30, height: 30, borderRadius: "50%", border: "1px solid rgba(225,6,0,0.55)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 9, color: "#E10600" }}>▶</span>
              Watch Preview
            </button>
          </div>

          {/* Stats */}
          <div style={{
            display: "flex", gap: 40, marginTop: 56, paddingTop: 38,
            borderTop: "1px solid rgba(255,255,255,0.07)",
            opacity: loaded ? 1 : 0, transition: "all 1.1s ease 0.85s"
          }}>
            {[["2.4K+", "Transformed"], ["97%", "Success Rate"], ["4.9★", "Rating"]].map(([n, l]) => (
              <div key={l}>
                <div className="sf" style={{ fontSize: 30, fontWeight: 700, color: "#E10600", lineHeight: 1 }}>{n}</div>
                <div style={{ fontSize: 10, color: "rgba(242,234,224,0.35)", letterSpacing: "0.1em", marginTop: 6, textTransform: "uppercase" }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div style={{ position: "absolute", bottom: 30, left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: 7, opacity: 0.45, zIndex: 20 }}>
        <div style={{ width: 1, height: 44, background: "linear-gradient(to bottom, transparent, #E10600)" }} />
        <span style={{ fontSize: 9, letterSpacing: "0.22em", textTransform: "uppercase" }}>Scroll</span>
      </div>
    </section>
  );
};

// ─── Feature / Value Section ──────────────────────────────────────────────────
const FeatureSection = () => {
  const [ref, visible] = useInView();
  const features = [
    { icon: "✦", label: "Magnetic Presence", desc: "Command any room the moment you walk in. Your energy speaks before your words do." },
    { icon: "◈", label: "Deep Attraction", desc: "Trigger genuine, uncontrollable desire through mastered psychology and body language." },
    { icon: "◉", label: "Unshakeable Confidence", desc: "Eliminate self-doubt permanently. Become the version of you that never second-guesses." },
  ];
  return (
    <section style={{ background: "#07070C", padding: "110px 0", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 1, background: "linear-gradient(90deg, transparent, rgba(225,6,0,0.5), transparent)" }} />
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 65% 55% at 50% 90%, rgba(225,6,0,0.06) 0%, transparent 65%)" }} />

      <div className="feat-grid" style={{ maxWidth: 1380, margin: "0 auto", padding: "0 48px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 72, alignItems: "center" }}>

        {/* Left — Girl image, tall portrait */}
        <div ref={ref} style={{
          position: "relative", height: 640,
          opacity: visible ? 1 : 0, transform: visible ? "translateX(0)" : "translateX(-45px)",
          transition: "all 1s ease"
        }}>
          {/* Glow behind */}
          <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 65% 75% at 50% 55%, rgba(225,6,0,0.22) 0%, transparent 60%)", filter: "blur(35px)", animation: "breatheGlow 4s ease-in-out infinite" }} />
          {/* Rotating ring */}
          <div style={{ position: "absolute", top: "50%", left: "50%", width: 440, height: 440, borderRadius: "50%", border: "1px dashed rgba(225,6,0,0.14)", animation: "rotateSlow 28s linear infinite", pointerEvents: "none" }} />
          <div style={{ position: "absolute", top: "50%", left: "50%", width: 360, height: 360, borderRadius: "50%", border: "1px solid rgba(225,6,0,0.08)", animation: "rotateSlow 18s linear infinite reverse", pointerEvents: "none" }} />

          {/* Girl image — tall, portrait framing */}
          <div style={{ position: "absolute", inset: "5% 12%", borderRadius: 4, overflow: "hidden" }} className="float-girl">
            <img
              src={GIRL_IMAGE}
              alt="Transformation"
              style={{
                width: "100%", height: "100%",
                objectFit: "cover", objectPosition: "top center",
                filter: "contrast(1.1) saturate(0.85) brightness(0.85)",
              }}
            />
            {/* Red cinematic overlay */}
            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(225,6,0,0.04) 0%, transparent 40%, rgba(7,7,12,0.7) 90%)" }} />
            {/* Left edge fade */}
            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(90deg, rgba(7,7,12,0.4) 0%, transparent 30%, transparent 70%, rgba(7,7,12,0.35) 100%)" }} />
          </div>

          {/* Floating label chips */}
          {[
            { text: "Irresistible", style: { top: "8%", left: "2%" } },
            { text: "Magnetic", style: { top: "46%", right: "0%" } },
            { text: "Powerful", style: { bottom: "14%", left: "4%" } },
          ].map(({ text, style: s }) => (
            <div key={text} style={{
              position: "absolute", ...s,
              background: "rgba(225,6,0,0.1)", border: "1px solid rgba(225,6,0,0.32)",
              backdropFilter: "blur(12px)", padding: "7px 17px", borderRadius: 20,
              fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase",
              color: "rgba(242,234,224,0.75)", whiteSpace: "nowrap",
              animation: "floatY 4s ease-in-out infinite",
              animationDelay: `${text.length * 0.15}s`, zIndex: 10
            }}>{text}</div>
          ))}
        </div>

        {/* Right — Feature cards */}
        <div>
          <p style={{ fontSize: 11, letterSpacing: "0.2em", textTransform: "uppercase", color: "#E10600", marginBottom: 14, fontWeight: 500 }}>What You Unlock</p>
          <h2 className="sf" style={{ fontSize: "clamp(34px, 3.5vw, 54px)", fontWeight: 700, letterSpacing: "-0.02em", lineHeight: 1.1, marginBottom: 48 }}>
            Three Pillars of<br /><em>Unrivaled Power</em>
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            {features.map((f, i) => {
              const [cRef, cVis] = useInView();
              return (
                <div key={i} ref={cRef} className="glass card-hover" style={{
                  padding: "26px 28px", borderRadius: 3,
                  display: "flex", gap: 18, alignItems: "flex-start",
                  opacity: cVis ? 1 : 0,
                  transform: cVis ? "translateX(0)" : "translateX(35px)",
                  transition: `all 0.75s ease ${i * 140}ms`
                }}>
                  <div style={{ width: 44, height: 44, borderRadius: "50%", background: "rgba(225,6,0,0.1)", border: "1px solid rgba(225,6,0,0.28)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, flexShrink: 0, color: "#E10600" }}>{f.icon}</div>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 16, marginBottom: 7 }}>{f.label}</div>
                    <div style={{ color: "rgba(242,234,224,0.45)", fontSize: 14, lineHeight: 1.75, fontWeight: 300 }}>{f.desc}</div>
                  </div>
                </div>
              );
            })}
          </div>
          <button className="glow-btn" style={{
            marginTop: 36, background: "linear-gradient(135deg,#E10600,#8c0000)",
            color: "#fff", border: "none", padding: "15px 36px", borderRadius: 2,
            fontSize: 12, letterSpacing: "0.14em", textTransform: "uppercase",
            fontWeight: 700, cursor: "pointer"
          }}>Begin Transformation →</button>
        </div>
      </div>
    </section>
  );
};

// ─── How It Works ─────────────────────────────────────────────────────────────
const HowItWorks = () => {
  const [ref, v] = useInView();
  const steps = [
    { n: "01", t: "Deep Discovery", d: "Uncover your hidden strengths and identify what has been blocking your natural magnetism." },
    { n: "02", t: "Identity Rewire", d: "Advanced psychological methods rebuild your self-concept — powerful, permanent, unshakeable." },
    { n: "03", t: "Embodied Mastery", d: "Real-world practice refines your body language, voice, and energy until it becomes instinct." },
    { n: "04", t: "Unstoppable You", d: "Integrate it all. Watch every relationship and social interaction transform completely." },
  ];
  return (
    <section style={{ padding: "110px 0", background: "linear-gradient(180deg,#07070C,#0c0810)", position: "relative" }}>
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 80% 50% at 50% 50%, rgba(225,6,0,0.05) 0%, transparent 65%)" }} />
      <div style={{ maxWidth: 1380, margin: "0 auto", padding: "0 48px" }}>
        <div ref={ref} style={{ textAlign: "center", marginBottom: 72, opacity: v ? 1 : 0, transition: "all 0.85s" }}>
          <p style={{ fontSize: 11, letterSpacing: "0.2em", textTransform: "uppercase", color: "#E10600", marginBottom: 14, fontWeight: 500 }}>The Process</p>
          <h2 className="sf" style={{ fontSize: "clamp(36px,4vw,58px)", fontWeight: 700, letterSpacing: "-0.02em" }}>
            Your Journey to <em>Total Transformation</em>
          </h2>
        </div>
        <div className="steps-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 2 }}>
          {steps.map((s, i) => {
            const [sRef, sv] = useInView();
            return (
              <div key={i} ref={sRef} style={{
                opacity: sv ? 1 : 0, transform: sv ? "translateY(0)" : "translateY(28px)",
                transition: `all 0.85s ease ${i * 160}ms`,
                padding: "36px 26px", position: "relative",
                borderTop: "2px solid rgba(225,6,0,0.2)"
              }}>
                <div style={{ position: "absolute", top: -2, left: 0, width: `${(i + 1) * 25}%`, height: 2, background: "#E10600" }} />
                <div className="sf" style={{ fontSize: 58, fontWeight: 700, color: "rgba(225,6,0,0.09)", lineHeight: 1, marginBottom: 18, letterSpacing: "-0.04em" }}>{s.n}</div>
                <div style={{ fontWeight: 600, fontSize: 17, marginBottom: 10 }}>{s.t}</div>
                <div style={{ color: "rgba(242,234,224,0.4)", fontSize: 14, lineHeight: 1.8, fontWeight: 300 }}>{s.d}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

// ─── Testimonials ─────────────────────────────────────────────────────────────
const Testimonials = () => {
  const [ref, v] = useInView();
  const reviews = [
    { n: "Isabella M.", r: "Marketing Director", t: "Within 6 weeks I became the most magnetic person in every room. Even my closest friends noticed immediately.", init: "IM" },
    { n: "Sophia R.", r: "Entrepreneur", t: "This rewired something fundamental in me. My dating life and career both transformed overnight. Absolutely life-changing.", init: "SR" },
    { n: "Camille D.", r: "Attorney", t: "Not surface-level tips — a total identity shift that makes the results feel effortless and permanent.", init: "CD" },
  ];
  return (
    <section style={{ padding: "110px 0", background: "#07070C" }}>
      <div style={{ maxWidth: 1380, margin: "0 auto", padding: "0 48px" }}>
        <div ref={ref} style={{ textAlign: "center", marginBottom: 62, opacity: v ? 1 : 0, transition: "all 0.85s" }}>
          <p style={{ fontSize: 11, letterSpacing: "0.2em", textTransform: "uppercase", color: "#E10600", marginBottom: 14, fontWeight: 500 }}>Real Results</p>
          <h2 className="sf" style={{ fontSize: "clamp(36px,4vw,58px)", fontWeight: 700, letterSpacing: "-0.02em" }}>Stories of <em>Radical Change</em></h2>
        </div>
        <div className="reviews-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 22 }}>
          {reviews.map((r, i) => {
            const [rRef, rv] = useInView();
            return (
              <div key={i} ref={rRef} className="glass" style={{
                padding: "34px 30px", borderRadius: 3,
                opacity: rv ? 1 : 0, transform: rv ? "translateY(0)" : "translateY(25px)",
                transition: `all 0.75s ease ${i * 140}ms`
              }}>
                <div style={{ color: "#E10600", fontSize: 15, letterSpacing: 4, marginBottom: 18 }}>★★★★★</div>
                <p style={{ color: "rgba(242,234,224,0.6)", lineHeight: 1.82, fontSize: 14, fontStyle: "italic", marginBottom: 26, fontWeight: 300 }}>"{r.t}"</p>
                <div style={{ display: "flex", alignItems: "center", gap: 13 }}>
                  <div style={{ width: 42, height: 42, borderRadius: "50%", background: "linear-gradient(135deg,#E10600,#7a0020)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 700, color: "#fff", flexShrink: 0 }}>{r.init}</div>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 14 }}>{r.n}</div>
                    <div style={{ fontSize: 11, color: "rgba(242,234,224,0.35)", marginTop: 2 }}>{r.r}</div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

// ─── Pricing ──────────────────────────────────────────────────────────────────
const Pricing = () => {
  const [ref, v] = useInView();
  return (
    <section style={{ padding: "110px 0", background: "linear-gradient(180deg,#07070C,#0c0810)", position: "relative" }}>
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 60% 60% at 50% 50%, rgba(225,6,0,0.07) 0%, transparent 62%)" }} />
      <div style={{ maxWidth: 1380, margin: "0 auto", padding: "0 48px", position: "relative" }}>
        <div ref={ref} style={{ textAlign: "center", marginBottom: 58, opacity: v ? 1 : 0, transition: "all 0.85s" }}>
          <p style={{ fontSize: 11, letterSpacing: "0.2em", textTransform: "uppercase", color: "#E10600", marginBottom: 14, fontWeight: 500 }}>Investment</p>
          <h2 className="sf" style={{ fontSize: "clamp(36px,4vw,58px)", fontWeight: 700, letterSpacing: "-0.02em" }}>One Decision. <em>Infinite Returns.</em></h2>
        </div>
        <div style={{ maxWidth: 460, margin: "0 auto" }}>
          <div className="glass" style={{
            borderColor: "rgba(225,6,0,0.3)",
            boxShadow: "0 0 60px rgba(225,6,0,0.18), 0 0 120px rgba(225,6,0,0.07)",
            padding: "50px 44px", borderRadius: 4, position: "relative"
          }}>
            <div style={{ position: "absolute", top: -15, left: "50%", transform: "translateX(-50%)", background: "linear-gradient(135deg,#E10600,#900000)", padding: "6px 22px", borderRadius: 20, fontSize: 10, letterSpacing: "0.14em", textTransform: "uppercase", fontWeight: 700, whiteSpace: "nowrap" }}>
              ⚡ Only 3 Spots Left This Month
            </div>
            <div style={{ textAlign: "center", marginBottom: 34 }}>
              <div className="sf" style={{ fontSize: 76, fontWeight: 700, lineHeight: 1, letterSpacing: "-0.04em" }}>$2,400</div>
              <div style={{ fontSize: 12, color: "rgba(242,234,224,0.3)", marginTop: 7, letterSpacing: "0.08em" }}>12-Week Complete Program</div>
            </div>
            {["12-Week Intensive Program", "Weekly 1-on-1 Coaching", "Body Language Mastery", "Voice & Energy Module", "Private Community Access", "Lifetime Resource Library"].map((f, i) => (
              <div key={i} style={{ display: "flex", gap: 13, alignItems: "center", padding: "10px 0", borderBottom: i < 5 ? "1px solid rgba(255,255,255,0.045)" : "none" }}>
                <span style={{ color: "#E10600", fontSize: 11, flexShrink: 0 }}>✓</span>
                <span style={{ fontSize: 14, color: "rgba(242,234,224,0.62)", fontWeight: 300 }}>{f}</span>
              </div>
            ))}
            <button className="glow-btn" style={{ width: "100%", marginTop: 34, background: "linear-gradient(135deg,#E10600,#8c0000)", color: "#fff", border: "none", padding: "18px", borderRadius: 2, fontSize: 12, letterSpacing: "0.14em", textTransform: "uppercase", fontWeight: 700, cursor: "pointer" }}>
              Claim Your Spot Now
            </button>
            <p style={{ textAlign: "center", fontSize: 11, color: "rgba(242,234,224,0.25)", marginTop: 15, fontWeight: 300 }}>30-day money-back guarantee · Secure checkout</p>
          </div>
        </div>
      </div>
    </section>
  );
};

// ─── Final CTA ────────────────────────────────────────────────────────────────
const FinalCTA = () => {
  const [ref, v] = useInView();
  return (
    <section style={{ padding: "120px 0", background: "#07070C", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 75% 65% at 50% 50%, rgba(225,6,0,0.1) 0%, transparent 60%)" }} />
      <div style={{ maxWidth: 820, margin: "0 auto", padding: "0 48px", textAlign: "center", position: "relative" }}>
        <div ref={ref} style={{ opacity: v ? 1 : 0, transform: v ? "translateY(0)" : "translateY(30px)", transition: "all 1s ease" }}>
          <h2 className="sf" style={{ fontSize: "clamp(42px,5vw,70px)", fontWeight: 700, letterSpacing: "-0.025em", lineHeight: 1.1, marginBottom: 24 }}>
            She's Already Waiting<br /><em style={{ color: "#E10600" }}>for You to Step Up.</em>
          </h2>
          <p style={{ color: "rgba(242,234,224,0.44)", fontSize: 17, lineHeight: 1.85, maxWidth: 500, margin: "0 auto 48px", fontWeight: 300 }}>
            The most magnetic version of you isn't distant. It starts with one decision — made right now.
          </p>
          <button className="glow-btn" style={{ background: "linear-gradient(135deg,#E10600,#8c0000)", color: "#fff", border: "none", padding: "20px 56px", borderRadius: 2, fontSize: 13, letterSpacing: "0.14em", textTransform: "uppercase", fontWeight: 700, cursor: "pointer" }}>
            Begin Your Transformation
          </button>
        </div>
      </div>
    </section>
  );
};

// ─── Footer ───────────────────────────────────────────────────────────────────
const Footer = () => (
  <footer style={{ background: "#040407", borderTop: "1px solid rgba(255,255,255,0.045)", padding: "42px 0" }}>
    <div style={{ maxWidth: 1380, margin: "0 auto", padding: "0 48px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 22 }}>
      <div className="sf" style={{ fontSize: 19, fontWeight: 700 }}>
        <span style={{ color: "#E10600" }}>É</span>LITE <em style={{ fontWeight: 300 }}>Séduction</em>
      </div>
      <div style={{ display: "flex", gap: 30 }}>
        {["About", "Privacy", "Terms", "Contact"].map(l => (
          <a key={l} href="#" style={{ color: "rgba(242,234,224,0.25)", fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", textDecoration: "none", transition: "color 0.3s" }}
            onMouseEnter={e => e.target.style.color = "rgba(242,234,224,0.65)"}
            onMouseLeave={e => e.target.style.color = "rgba(242,234,224,0.25)"}
          >{l}</a>
        ))}
      </div>
      <div style={{ fontSize: 11, color: "rgba(242,234,224,0.16)", fontWeight: 300 }}>© 2025 Élite Séduction. Adults 18+ only.</div>
    </div>
  </footer>
);

// ─── App ──────────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <>
      <GlobalStyles />
      <Navbar />
      <Hero />
      <FeatureSection />
      <HowItWorks />
      <Testimonials />
      {/* <Pricing /> */}
      {/* <FinalCTA /> */}
      <Footer />
    </>
  );
}