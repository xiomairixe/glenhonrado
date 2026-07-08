import { useRef } from "react";
import { Link } from "react-router-dom";

const FEATURES = [
  {
    title: "Clean & Modern Design",
    desc: "Pixel-perfect, modern and user-focused designs.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="3" y="4" width="18" height="12" rx="2" />
        <line x1="8" y1="20" x2="16" y2="20" />
        <line x1="12" y1="16" x2="12" y2="20" />
      </svg>
    ),
  },
  {
    title: "Fast & Optimized",
    desc: "High performance websites built for speed.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <polygon points="13 2 3 14 11 14 9 22 21 10 13 10 13 2" />
      </svg>
    ),
  },
  {
    title: "Scalable & Secure",
    desc: "Clean, maintainable and secure code structure.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="4" y="10" width="16" height="10" rx="2" />
        <path d="M8 10V7a4 4 0 0 1 8 0v3" />
      </svg>
    ),
  },
  {
    title: "Client Focused",
    desc: "I listen, collaborate, and deliver beyond expectations.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <circle cx="9" cy="8" r="3.2" />
        <path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6" />
        <path d="M16 8.2a3 3 0 0 1 0 5.8" />
        <path d="M18.5 20c0-2.8-1.6-4.9-3.7-5.7" />
      </svg>
    ),
  },
];

export default function About() {
  const sectionRef = useRef(null);

  // Update CSS custom properties directly via ref (not React state) so the
  // glow tracks the cursor smoothly at 60fps without re-rendering the section.
  const handleMouseMove = (e) => {
    const el = sectionRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    el.style.setProperty("--mx", `${x}%`);
    el.style.setProperty("--my", `${y}%`);
  };

  return (
    <section
      className="about-sec"
      id="about"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
    >
      <style>{`
        .about-sec {
          position: relative;
          background: #0c0c0c;
          color: #f5f5f5;
          padding: 110px clamp(24px, 5vw, 64px);
          box-sizing: border-box;
          overflow: hidden;
          --mx: 50%;
          --my: 50%;
        }

        .about-sec::before {
          content: "";
          position: absolute;
          top: -200px;
          left: -160px;
          width: 560px;
          height: 560px;
          background: radial-gradient(circle, rgba(232,121,44,0.10) 0%, transparent 70%);
          pointer-events: none;
          z-index: 0;
        }

        /* --- Mouse-follow spotlight, same orange accent as the rest of the section --- */
        .about-mouse-glow {
          position: absolute;
          inset: 0;
          z-index: 0;
          pointer-events: none;
          background: radial-gradient(
            560px circle at var(--mx) var(--my),
            rgba(232, 121, 44, 0.16),
            rgba(232, 121, 44, 0.05) 32%,
            transparent 65%
          );
          opacity: 0;
          transition: opacity 0.4s ease;
        }
        .about-sec:hover .about-mouse-glow {
          opacity: 1;
        }

        @media (hover: none) {
          /* No real cursor on touch devices — skip the effect entirely */
          .about-mouse-glow { display: none; }
        }
        @media (prefers-reduced-motion: reduce) {
          .about-mouse-glow { display: none; }
        }

        .about-grid {
          position: relative;
          z-index: 1;
          max-width: 1280px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1fr 0.85fr 1fr;
          gap: 56px;
          align-items: center;
        }
        @media (max-width: 980px) {
          .about-grid { grid-template-columns: 1fr; gap: 44px; }
        }

        .about-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: rgba(245, 245, 245, 0.55);
          margin-bottom: 22px;
        }
        .about-eyebrow::before {
          content: "";
          width: 22px;
          height: 1.5px;
          background: #e8792c;
          display: inline-block;
        }

        .about-title {
          font-family: "Inter", "Manrope", -apple-system, sans-serif;
          font-weight: 800;
          font-size: clamp(30px, 2.8vw, 39px);
          line-height: 1.18;
          letter-spacing: -1px;
          color: #fff;
          margin-bottom: 22px;
          max-width: 380px;
        }

        .about-desc {
          font-size: 14.5px;
          line-height: 1.8;
          color: rgba(245, 245, 245, 0.58);
          max-width: 360px;
          margin-bottom: 34px;
        }

        .about-cta {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          background: transparent;
          border: 1px solid rgba(245, 245, 245, 0.25);
          color: #fff;
          font-size: 13.5px;
          font-weight: 600;
          padding: 14px 24px;
          border-radius: 999px;
          cursor: pointer;
          transition: border-color 0.2s ease, transform 0.2s ease, background 0.2s ease;
        }
        .about-cta:hover {
          border-color: #e8792c;
          background: rgba(232, 121, 44, 0.08);
          color: #f5a56a;
          transform: translateY(-1px);
        }
        .about-cta svg { width: 13px; height: 13px; }

        .about-photo-wrap {
          position: relative;
          width: 100%;
          border-radius: 20px;
          overflow: hidden;
          background: #161616;
          aspect-ratio: 3 / 4;
          box-shadow: 0 30px 60px -28px rgba(0,0,0,0.65);
        }
        .about-photo-wrap::after {
          content: "";
          position: absolute;
          inset: 0;
          background: linear-gradient(180deg, transparent 55%, rgba(0,0,0,0.55) 100%);
          pointer-events: none;
        }
        .about-photo {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center top;
          display: block;
        }

        .about-badge {
          position: absolute;
          left: 18px;
          bottom: 18px;
          z-index: 1;
          background: rgba(12, 12, 12, 0.6);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          border: 1px solid rgba(245, 245, 245, 0.14);
          border-radius: 12px;
          padding: 14px 20px;
        }
        .about-badge-num { font-size: 27px; font-weight: 800; color: #fff; line-height: 1; margin-bottom: 4px; }
        .about-badge-label { font-size: 11.5px; color: rgba(245, 245, 245, 0.62); }

        .about-features { display: flex; flex-direction: column; gap: 28px; }
        .feature-item { display: flex; align-items: flex-start; gap: 16px; }
        .feature-icon {
          width: 44px; height: 44px; flex-shrink: 0;
          border-radius: 12px;
          border: 1px solid rgba(245, 245, 245, 0.16);
          background: rgba(245, 245, 245, 0.03);
          display: flex; align-items: center; justify-content: center;
          color: #fff;
          transition: border-color 0.2s ease, background 0.2s ease;
        }
        .feature-item:hover .feature-icon {
          border-color: rgba(232, 121, 44, 0.5);
          background: rgba(232, 121, 44, 0.08);
        }
        .feature-icon svg { width: 18px; height: 18px; }
        .feature-title { font-size: 14.5px; font-weight: 700; color: #fff; margin-bottom: 5px; }
        .feature-desc { font-size: 13px; line-height: 1.65; color: rgba(245, 245, 245, 0.5); max-width: 260px; }
      `}</style>

      <div className="about-mouse-glow" />

      <div className="about-grid">
        <div>
          <div className="about-eyebrow">About Me</div>
          <h2 className="about-title">
            I turn ideas into powerful digital experiences.
          </h2>
          <p className="about-desc">
            With a strong focus on clean and modern, user experience, and
            performance, I help businesses stand out in the digital world.
          </p>
          <Link to="/about">
            <button className="about-cta">
              More About Me
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </button>
          </Link>
        </div>

        <div className="about-photo-wrap">
          <img src="/me.png" alt="Portrait" className="about-photo" />
          <div className="about-badge">
            <div className="about-badge-num">2+</div>
            <div className="about-badge-label">Years of Experience</div>
          </div>
        </div>

        <div className="about-features">
          {FEATURES.map((f) => (
            <div key={f.title} className="feature-item">
              <div className="feature-icon">{f.icon}</div>
              <div>
                <div className="feature-title">{f.title}</div>
                <div className="feature-desc">{f.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}