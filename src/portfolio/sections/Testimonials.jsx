import { useRef } from "react";
import { TESTIMONIALS } from "../data";
import { Icon } from "../icons";

export default function Testimonials() {
  const sectionRef = useRef(null);

  // Same technique as About/TechStack: update CSS vars directly via ref so
  // the glow tracks the cursor smoothly without triggering re-renders.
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
      className="sec sec-dark"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      style={{ position: "relative", overflow: "hidden", "--mx": "50%", "--my": "50%" }}
    >
      <style>{`
        /* --- Mouse-follow spotlight, same accent color as the rest of the site --- */
        .testi-mouse-glow {
          position: absolute;
          inset: 0;
          z-index: 0;
          pointer-events: none;
          background: radial-gradient(
            560px circle at var(--mx) var(--my),
            rgba(232, 121, 44, 0.14),
            rgba(232, 121, 44, 0.04) 32%,
            transparent 65%
          );
          opacity: 0;
          transition: opacity 0.4s ease;
        }
        .sec-dark:hover .testi-mouse-glow {
          opacity: 1;
        }
        @media (hover: none) {
          .testi-mouse-glow { display: none; }
        }
        @media (prefers-reduced-motion: reduce) {
          .testi-mouse-glow { display: none; }
        }

        .sec-dark .wrap { position: relative; z-index: 1; }

        .testi-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 22px; }
        @media (max-width: 900px) { .testi-grid { grid-template-columns: 1fr; } }
        .testi-card {
          background: var(--dark2); border: 1px solid var(--dark-line);
          border-radius: 18px; padding: 26px; display: flex; flex-direction: column;
          transition: border-color 0.3s ease, transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .testi-card:hover {
          border-color: rgba(232, 121, 44, 0.35);
          transform: translateY(-3px);
        }
        .testi-stars { display: flex; gap: 3px; color: var(--accent); margin-bottom: 16px; }
        .testi-quote { font-size: 15px; line-height: 1.7; color: var(--dark-text); margin-bottom: 20px; flex: 1; }
        .testi-name { font-size: 14px; font-weight: 700; }
        .testi-role { font-size: 12.5px; color: var(--dark-muted); }
      `}</style>

      <div className="testi-mouse-glow" />

      <div className="wrap">
        <div className="sec-head">
          <div className="eyebrow">Client Feedback</div>
          <h2 className="sec-title">What people say after working together.</h2>
        </div>

        <div className="testi-grid">
          {TESTIMONIALS.map((t) => (
            <div key={t.name} className="testi-card">
              <div className="testi-stars">
                {[...Array(5)].map((_, i) => <Icon key={i} name="star" size={14} />)}
              </div>
              <p className="testi-quote">"{t.quote}"</p>
              <div>
                <div className="testi-name">{t.name}</div>
                <div className="testi-role">{t.role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}