import { useState, useEffect, useRef } from "react";
import { NAV_LINKS } from "../data";
import { Icon } from "../icons";

export default function Nav({ navOpen, setNavOpen, onContactClick }) {
  const [scrolled, setScrolled] = useState(false);
  const tickingRef = useRef(false);

  useEffect(() => {
    const handleScroll = () => {
      if (!tickingRef.current) {
        window.requestAnimationFrame(() => {
          setScrolled(window.scrollY > 24);
          tickingRef.current = false;
        });
        tickingRef.current = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleContactClick = () => {
    setNavOpen(false);
    onContactClick();
  };

  return (
    <header className={`nav ${scrolled ? "nav-scrolled" : ""}`}>
      <style>{`
        .nav {
          position: sticky;
          top: 0;
          z-index: 50;
          background: transparent;
          border-bottom: 1px solid transparent;
          transition: background 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease;
        }
        .nav-scrolled {
          background: color-mix(in srgb, var(--paper) 75%, transparent);
          backdrop-filter: blur(14px);
          -webkit-backdrop-filter: blur(14px);
          border-bottom: 1px solid var(--line);
          box-shadow: 0 4px 24px rgba(0, 0, 0, 0.06);
        }
        .nav-inner { width: 100%; margin: 0; padding: 20px clamp(24px, 4vw, 64px); display: flex; align-items: center; justify-content: space-between; box-sizing: border-box; transition: padding 0.3s ease; }
        .nav-scrolled .nav-inner { padding-top: 14px; padding-bottom: 14px; }
        @media (max-width: 480px) { .nav-inner { padding: 18px 20px; } }
        .nav-logo { display: inline-flex; align-items: center; gap: 8px; font-weight: 700; font-size: 16px; letter-spacing: 0.02em; }
        .nav-logo .accent { color: var(--accent); }
        .nav-links { display: flex; align-items: center; gap: 34px; }
        .nav-links a { font-size: 14.5px; font-weight: 500; color: var(--ink-soft); transition: color 0.15s; }
        .nav-links a:hover { color: var(--ink); }
        .nav-right { display: flex; align-items: center; gap: 34px; }
        .nav-cta { display: none; }
        @media (min-width: 941px) { .nav-cta { display: inline-flex; } }
        @media (max-width: 940px) { .nav-links { display: none; } }
        .nav-burger { display: none; background: none; border: none; cursor: pointer; color: var(--ink); }
        @media (max-width: 940px) { .nav-burger { display: inline-flex; } }

        .nav-mobile { display: ${navOpen ? "flex" : "none"}; flex-direction: column; gap: 4px; padding: 8px 20px 20px; background: var(--paper); border-top: 1px solid var(--line); }
        .nav-mobile a { padding: 12px 4px; font-size: 15px; font-weight: 500; color: var(--ink); border-bottom: 1px solid var(--line); }
        .nav-mobile .btn-solid { margin-top: 12px; justify-content: center; width: 100%; }
      `}</style>

      <div className="nav-inner">
        <a href="#top" className="nav-logo">
          <Icon name="code" size={16} className="accent" />
          GLEN
        </a>

        <nav className="nav-right">
          <div className="nav-links">
            {NAV_LINKS.map((l) => (
              <a key={l.href} href={l.href}>{l.label}</a>
            ))}
          </div>

          <button className="nav-cta btn-solid" onClick={handleContactClick}>
            Let's Work Together
          </button>
        </nav>

        <button
          className="nav-burger"
          onClick={() => setNavOpen(!navOpen)}
          aria-label="Toggle menu"
        >
          <Icon name={navOpen ? "close" : "menu"} size={22} />
        </button>
      </div>

      <div className="nav-mobile">
        {NAV_LINKS.map((l) => (
          <a key={l.href} href={l.href} onClick={() => setNavOpen(false)}>{l.label}</a>
        ))}
        <button className="btn-solid" onClick={handleContactClick}>
          Let's Work Together
        </button>
      </div>
    </header>
  );
}