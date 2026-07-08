import { YOUR_FIRST } from "../data";
import { Icon } from "../icons";

export default function Hero() {
  return (
    <section className="hero" id="top">
      <style>{`
        .hero {
          position: relative;
          width: 100%;
          min-height: 100vh;
          min-height: 100dvh;
          display: grid;
          grid-template-columns: 1fr 1fr;
          grid-template-rows: 1fr;
          box-sizing: border-box;
          background: linear-gradient(
            115deg,
            rgba(0, 0, 0, 0.06) 0%,
            rgba(0, 0, 0, 0.02) 22%,
            transparent 45%
          );
        }
        @media (max-width: 940px) {
          .hero { grid-template-columns: 1fr; grid-template-rows: auto auto; }
        }

        /* --- Entrance keyframes --- */
        @keyframes heroFadeUp {
          from { opacity: 0; transform: translateY(26px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes heroImageIn {
          from { opacity: 0; transform: translateY(40px) scale(0.94) rotate(1.5deg); }
          to { opacity: 1; transform: translateY(0) scale(1) rotate(0deg); }
        }
        @keyframes heroShine {
          0% { transform: translateX(-120%) skewX(-20deg); }
          100% { transform: translateX(220%) skewX(-20deg); }
        }

        /* --- Text column --- */
        .hero-col {
          grid-column: 1;
          grid-row: 1;
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding: 64px clamp(24px, 5vw, 64px) 64px clamp(24px, 6vw, 100px);
          box-sizing: border-box;
        }
        @media (max-width: 940px) {
          .hero-col { grid-row: 1; padding: 44px 20px 8px; }
        }

        .hero-eyebrow {
          display: inline-flex; align-items: center; gap: 8px;
          font-size: 14px; font-weight: 600; color: var(--ink-soft);
          margin-bottom: 20px;
          opacity: 0;
          animation: heroFadeUp 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          animation-delay: 0.05s;
        }

        /* --- Bold sans-serif heading --- */
        .hero-title {
          font-family: "Inter", "Manrope", -apple-system, sans-serif;
          font-weight: 800;
          font-size: clamp(44px, 5vw, 68px);
          line-height: 1.06;
          letter-spacing: -1.8px;
          color: var(--ink);
          margin-bottom: 22px;
          max-width: 640px;
          opacity: 0;
          animation: heroFadeUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          animation-delay: 0.16s;
        }
        .hero-title em {
          font-style: italic;
          font-weight: 800;
          color: var(--ink);
        }

        .hero-desc {
          font-family: "Inter", -apple-system, sans-serif;
          font-size: 17px;
          line-height: 1.7;
          color: var(--ink-soft);
          max-width: 480px;
          margin-bottom: 34px;
          opacity: 0;
          animation: heroFadeUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          animation-delay: 0.28s;
        }

        .hero-actions {
          display: flex; align-items: center; gap: 14px; flex-wrap: wrap;
          opacity: 0;
          animation: heroFadeUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          animation-delay: 0.4s;
        }

        .btn-solid {
          font-family: "Inter", sans-serif;
          font-weight: 600;
          position: relative;
          overflow: hidden;
          transition: transform 0.25s ease, box-shadow 0.25s ease;
        }
        .btn-solid:hover {
          transform: translateY(-2px);
          box-shadow: 0 14px 26px -12px rgba(0,0,0,0.35);
        }
        .btn-solid::after {
          content: "";
          position: absolute;
          top: 0; left: 0;
          width: 40%; height: 100%;
          background: linear-gradient(120deg, transparent, rgba(255,255,255,0.35), transparent);
          transform: translateX(-120%) skewX(-20deg);
        }
        .btn-solid:hover::after {
          animation: heroShine 0.9s ease forwards;
        }

        .btn-ghost-play {
          display: inline-flex; align-items: center; gap: 11px;
          background: transparent; font-size: 14px; font-weight: 600;
          font-family: "Inter", sans-serif;
          padding: 4px 22px 4px 4px; border-radius: 99px; border: 1px solid var(--line);
          cursor: pointer; color: var(--ink);
          transition: border-color 0.18s ease, transform 0.18s ease, box-shadow 0.18s ease;
        }
        .btn-ghost-play:hover {
          border-color: var(--ink); transform: translateY(-1px);
          box-shadow: 0 8px 18px -10px rgba(0,0,0,0.2);
        }
        .btn-play-icon {
          width: 30px; height: 30px; border-radius: 50%; background: transparent;
          border: 1.5px solid var(--ink);
          color: var(--ink); display: flex; align-items: center; justify-content: center;
          flex-shrink: 0;
          transition: transform 0.3s ease, background 0.3s ease, color 0.3s ease;
        }
        .btn-ghost-play:hover .btn-play-icon {
          background: var(--ink);
          color: #fff;
          transform: scale(1.08);
        }

        /* --- Real photo mockup visual: now maxed out, fills the whole right half --- */
        .laptop-stage {
          position: relative;
          grid-column: 2;
          grid-row: 1;
          width: 100%;
          height: 100%;
          min-height: 480px;
          display: flex;
          align-items: center;
          justify-content: center;
          box-sizing: border-box;
          padding: 0;
          overflow: visible;
        }
        @media (max-width: 940px) {
          .laptop-stage { grid-row: 2; min-height: 340px; padding: 0 20px 24px; overflow: hidden; }
        }

        .hero-image {
          display: block;
          width: 128%;
          height: auto;
          max-width: 128%;
          object-fit: contain;
          object-position: center;
          opacity: 0;
          animation: heroImageIn 0.9s cubic-bezier(0.16, 1, 0.3, 1) forwards 0.2s;
        }
        @media (max-width: 940px) {
          .hero-image { width: 100%; max-width: 100%; }
        }

        @media (prefers-reduced-motion: reduce) {
          .hero-eyebrow, .hero-title, .hero-desc, .hero-actions, .hero-image {
            animation: none !important;
            opacity: 1 !important;
            transform: none !important;
          }
        }
      `}</style>

      <div className="hero-col">
        <div className="hero-eyebrow">Hi, I'm {YOUR_FIRST} 👋</div>
        <h1 className="hero-title">
          I build digital products that drive <em>real results.</em>
        </h1>
        <p className="hero-desc">
          Web developer focused on creating fast, modern, and high-converting
          websites and web applications for businesses and startups.
        </p>
        <div className="hero-actions">
          <a href="#work">
            <button className="btn-solid">
              View My Work <Icon name="arrow" size={14} />
            </button>
          </a>
          <a href="#work">
            <button className="btn-ghost-play">
              <span className="btn-play-icon"><Icon name="play" size={12} /></span>
              Watch Showreel
            </button>
          </a>
        </div>
      </div>

      <div className="laptop-stage">
        <img
          src="/desktop.png"
          alt="Portfolio preview on laptop"
          className="hero-image"
        />
      </div>
    </section>
  );
}