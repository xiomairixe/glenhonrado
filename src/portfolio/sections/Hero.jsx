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
          overflow-x: hidden; /* safety net: nothing should ever cause side-scroll */
          background: linear-gradient(
            115deg,
            rgba(0, 0, 0, 0.06) 0%,
            rgba(0, 0, 0, 0.02) 22%,
            transparent 45%
          );
        }
        @media (max-width: 940px) {
          .hero {
            grid-template-columns: 1fr;
            grid-template-rows: auto; /* image row is gone, text is the only row now */
            min-height: auto; /* let content define height on mobile instead of forcing 100dvh */
          }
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
          .hero-col {
            grid-row: 1;
            padding: 64px 20px;
            text-align: center;
            align-items: center;
            min-height: 100dvh; /* image is gone, so the text column carries the full hero height */
            justify-content: center;
          }
        }
        @media (max-width: 480px) {
          .hero-col { padding: 48px 18px; }
        }

        .hero-eyebrow {
          display: inline-flex; align-items: center; gap: 8px;
          font-size: 14px; font-weight: 600; color: var(--ink-soft);
          margin-bottom: 14px;
          opacity: 0;
          animation: heroFadeUp 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          animation-delay: 0.05s;
        }
        @media (max-width: 940px) {
          .hero-eyebrow { margin-bottom: 12px; font-size: 13.5px; }
        }

        /* --- "Open to work" status badge --- */
        @keyframes heroDotPulse {
          0% { box-shadow: 0 0 0 0 rgba(34, 197, 94, 0.45); }
          70% { box-shadow: 0 0 0 7px rgba(34, 197, 94, 0); }
          100% { box-shadow: 0 0 0 0 rgba(34, 197, 94, 0); }
        }
        .hero-status-badge {
          display: inline-flex; align-items: center; gap: 8px;
          font-size: 12.5px; font-weight: 600; color: var(--ink);
          background: var(--paper2, rgba(0,0,0,0.03));
          border: 1px solid var(--line);
          padding: 6px 14px 6px 10px;
          border-radius: 999px;
          margin-bottom: 20px;
          opacity: 0;
          animation: heroFadeUp 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          animation-delay: 0s;
        }
        .hero-status-dot {
          width: 8px; height: 8px; border-radius: 50%;
          background: #22c55e;
          flex-shrink: 0;
          animation: heroDotPulse 2s ease-out infinite;
        }
        @media (max-width: 940px) {
          .hero-status-badge { margin-bottom: 16px; }
        }
        @media (prefers-reduced-motion: reduce) {
          .hero-status-dot { animation: none; }
        }

        /* --- Bold sans-serif heading --- */
        .hero-title {
          font-family: "Inter", "Manrope", -apple-system, sans-serif;
          font-weight: 800;
          font-size: clamp(38px, 8vw, 68px);
          line-height: 1.08;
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
        @media (max-width: 940px) {
          .hero-title { max-width: 560px; letter-spacing: -1px; margin-bottom: 18px; }
        }
        @media (max-width: 480px) {
          .hero-title { font-size: clamp(32px, 9.5vw, 40px); letter-spacing: -0.6px; }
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
        @media (max-width: 940px) {
          .hero-desc { font-size: 15.5px; margin-bottom: 28px; max-width: 460px; }
        }
        @media (max-width: 480px) {
          .hero-desc { font-size: 15px; margin-bottom: 26px; }
        }

        .hero-actions {
          display: flex; align-items: center; gap: 14px; flex-wrap: wrap;
          opacity: 0;
          animation: heroFadeUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          animation-delay: 0.4s;
        }
        @media (max-width: 940px) {
          .hero-actions { justify-content: center; }
        }
        @media (max-width: 420px) {
          /* Stack to full width so both CTAs stay comfortably tappable (44px+) */
          .hero-actions { flex-direction: column; width: 100%; gap: 12px; }
          .hero-actions a { width: 100%; }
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
        @media (max-width: 420px) {
          .btn-solid {
            width: 100%;
            justify-content: center;
            padding-top: 14px;
            padding-bottom: 14px;
          }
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
        @media (max-width: 420px) {
          .btn-ghost-play {
            width: 100%;
            justify-content: center;
            padding: 6px 20px 6px 6px;
          }
        }

        /* --- Real photo mockup visual: fills the right half on desktop --- */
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
          .laptop-stage {
            display: none; /* image removed entirely on mobile — text column carries the hero */
          }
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
        <div className="hero-status-badge">
          <span className="hero-status-dot" />
          Open to full-time roles &amp; freelance work
        </div>
        <div className="hero-eyebrow">Hi, I'm {YOUR_FIRST} 👋</div>
        <h1 className="hero-title">
          I build digital products that drive <em>real results.</em>
        </h1>
        <p className="hero-desc">
          Web developer focused on creating fast, modern, and high-converting
          websites and web applications — currently open to full-time
          opportunities as well as freelance projects with businesses and
          startups.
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