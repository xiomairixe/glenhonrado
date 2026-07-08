import { useEffect, useRef } from "react";
import { TECH_STACK } from "../data";

/**
 * Maps a tech name (as it appears in your data.js) to its Simple Icons slug.
 * https://cdn.simpleicons.org/{slug}/ffffff  -> white/monochrome version (default state)
 * https://cdn.simpleicons.org/{slug}         -> brand-colored version (hover state)
 *
 * If a name has no entry here, it's treated as icon-less (e.g. soft skills like
 * "Critical Thinking" or umbrella terms like "REST APIs", "WSL") and rendered as
 * a plain text pill instead of a broken image.
 */
const SLUG_MAP = {
  "html5": "html5",
  "html": "html5",
  "css3": "css3",
  "css": "css3",
  "javascript": "javascript",
  "js": "javascript",
  "typescript": "typescript",
  "ts": "typescript",
  "react": "react",
  "react native": "react",
  "next.js": "nextdotjs",
  "nextjs": "nextdotjs",
  "vue.js": "vuedotjs",
  "vue": "vuedotjs",
  "quasar": "quasar",
  "node.js": "nodedotjs",
  "node": "nodedotjs",
  "express": "express",
  "express.js": "express",
  "php": "php",
  "laravel": "laravel",
  "mysql": "mysql",
  "postgresql": "postgresql",
  "postgres": "postgresql",
  "mongodb": "mongodb",
  "sqlite": "sqlite",
  "supabase": "supabase",
  "tailwind css": "tailwindcss",
  "tailwind": "tailwindcss",
  "git": "git",
  "github": "github",
  "gitlab": "gitlab",
  "kali linux": "kalilinux",
  "postman": "postman",
  "vercel": "vercel",
  "render": "render",
  "chatgpt": "openai",
  "github copilot": "githubcopilot",
  "claude ai": "claude",
  "claude": "claude",
  "vite": "vite",
  "expo": "expo",
  "figma": "figma",
  "docker": "docker",
  "cloudinary": "cloudinary",
  "firebase": "firebase",
};

function getSlug(name) {
  const key = name.trim().toLowerCase();
  return SLUG_MAP[key] || null;
}

const TECH_ITEMS = TECH_STACK.flatMap((g) => g.items).map((name) => ({
  name,
  slug: getSlug(name),
}));

const NORMAL_SPEED = 0.55; // px per frame
const SLOW_SPEED = 0.15;   // px per frame while hovered (never 0 — keeps moving)
const EASE = 0.06;         // how quickly current speed approaches target (smoothness)

export default function TechStack() {
  const loopItems = [...TECH_ITEMS, ...TECH_ITEMS];

  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const positionRef = useRef(0);
  const currentSpeedRef = useRef(NORMAL_SPEED);
  const targetSpeedRef = useRef(NORMAL_SPEED);
  const halfWidthRef = useRef(0);
  const rafRef = useRef(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const measure = () => {
      halfWidthRef.current = track.scrollWidth / 2;
    };
    measure();

    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(track);

    const tick = () => {
      currentSpeedRef.current +=
        (targetSpeedRef.current - currentSpeedRef.current) * EASE;

      positionRef.current += currentSpeedRef.current;

      if (halfWidthRef.current > 0 && positionRef.current >= halfWidthRef.current) {
        positionRef.current -= halfWidthRef.current;
      }

      track.style.transform = `translateX(${-positionRef.current}px)`;
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafRef.current);
      resizeObserver.disconnect();
    };
  }, []);

  const handleEnter = () => {
    targetSpeedRef.current = SLOW_SPEED;
  };
  const handleLeave = () => {
    targetSpeedRef.current = NORMAL_SPEED;
  };

  // Mouse-follow spotlight — same technique as the About section: CSS custom
  // properties updated directly via ref, so it tracks the cursor at 60fps
  // without triggering a React re-render (and without fighting the marquee's
  // own requestAnimationFrame loop).
  const handleSectionMouseMove = (e) => {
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
      id="skills"
      ref={sectionRef}
      onMouseMove={handleSectionMouseMove}
      style={{ position: "relative", overflow: "hidden", "--mx": "50%", "--my": "50%" }}
    >
      <style>{`
        /* --- Mouse-follow spotlight, same accent color as the rest of the site --- */
        .tech-mouse-glow {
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
        .sec-dark:hover .tech-mouse-glow {
          opacity: 1;
        }
        @media (hover: none) {
          .tech-mouse-glow { display: none; }
        }
        @media (prefers-reduced-motion: reduce) {
          .tech-mouse-glow { display: none; }
        }

        .sec-dark .wrap,
        .sec-dark .tech-marquee {
          position: relative;
          z-index: 1;
        }

        .tech-marquee {
          margin-top: 40px;
          padding: 16px 0 20px;
          overflow: hidden;
          -webkit-mask-image: linear-gradient(
            90deg,
            transparent 0%,
            #000 6%,
            #000 94%,
            transparent 100%
          );
          mask-image: linear-gradient(
            90deg,
            transparent 0%,
            #000 6%,
            #000 94%,
            transparent 100%
          );
        }

        .tech-track {
          display: flex;
          align-items: center;
          width: max-content;
          gap: 72px;
          will-change: transform;
        }

        .tech-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 12px;
          flex-shrink: 0;
          opacity: 0.7;
          transition: opacity 0.35s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .tech-item:hover { opacity: 1; }

        .tech-icon-wrap {
          position: relative;
          width: 46px;
          height: 46px;
        }

        .tech-icon {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: contain;
          display: block;
          transition: opacity 0.4s cubic-bezier(0.22, 1, 0.36, 1),
                      transform 0.4s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .tech-icon-mono {
          opacity: 1;
          transform: scale(1);
        }
        .tech-icon-color {
          opacity: 0;
          transform: scale(1.15);
        }

        .tech-item:hover .tech-icon-mono {
          opacity: 0;
          transform: scale(1.15);
        }
        .tech-item:hover .tech-icon-color {
          opacity: 1;
          transform: scale(1.25);
        }

        /* --- Icon-less items (soft skills, umbrella terms) --- */
        .tech-item-textonly {
          justify-content: center;
        }
        .tech-chip {
          display: flex;
          align-items: center;
          justify-content: center;
          height: 46px;
          padding: 0 18px;
          border-radius: 99px;
          border: 1px solid rgba(255, 255, 255, 0.16);
          white-space: nowrap;
          transition: border-color 0.35s cubic-bezier(0.22, 1, 0.36, 1),
                      background 0.35s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .tech-item-textonly:hover .tech-chip {
          border-color: rgba(255, 255, 255, 0.4);
          background: rgba(255, 255, 255, 0.06);
        }

        .tech-label {
          font-size: 13px;
          font-weight: 500;
          letter-spacing: 0.02em;
          color: var(--dark-muted);
          white-space: nowrap;
          transition: color 0.35s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .tech-item:hover .tech-label {
          color: var(--dark-text, #fff);
        }
        .tech-item-textonly .tech-label {
          font-weight: 600;
        }

        @media (max-width: 600px) {
          .tech-track { gap: 48px; }
          .tech-icon-wrap { width: 36px; height: 36px; }
          .tech-chip { height: 36px; padding: 0 14px; }
          .tech-label { font-size: 11.5px; }
        }
      `}</style>

      <div className="tech-mouse-glow" />

      <div className="wrap">
        <div className="sec-head">
          <div className="eyebrow">Skills & Tools</div>
          <h2 className="sec-title">What I bring to the table</h2>
        </div>
      </div>

      <div
        className="tech-marquee"
        onMouseEnter={handleEnter}
        onMouseLeave={handleLeave}
      >
        <div className="tech-track" ref={trackRef}>
          {loopItems.map((item, i) =>
            item.slug ? (
              <div className="tech-item" key={`${item.slug}-${i}`}>
                <div className="tech-icon-wrap">
                  <img
                    className="tech-icon tech-icon-mono"
                    src={`https://cdn.simpleicons.org/${item.slug}/ffffff`}
                    alt={item.name}
                    loading="lazy"
                  />
                  <img
                    className="tech-icon tech-icon-color"
                    src={`https://cdn.simpleicons.org/${item.slug}`}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                  />
                </div>
                <span className="tech-label">{item.name}</span>
              </div>
            ) : (
              <div className="tech-item tech-item-textonly" key={`text-${item.name}-${i}`}>
                <div className="tech-chip">
                  <span className="tech-label">{item.name}</span>
                </div>
              </div>
            )
          )}
        </div>
      </div>
    </section>
  );
}