import { useEffect, useRef, useState } from "react";
import { PROCESS_STEPS } from "../data";
import { Icon } from "../icons";

/* ------------------------------------------------------------------
   This section explains the PROJECT LIFECYCLE — the phases a project
   goes through under your process, not a product's onboarding flow.
   Signature element = the center timeline rail: a thin track that
   fills in solid black as you scroll (continuous, not stepped), with
   a glowing tip and dots that pop solid + pulse the moment the fill
   reaches them. Each row reveals independently (fade + slide + tiny
   un-rotate on the mockup) the first time it enters the viewport,
   and each mockup plays its own small internal animation once
   revealed, matched to what that phase actually looks like day to
   day: a research board, a wireframe canvas with a feedback pin, a
   code editor with a terminal, a deploy checklist.

   Swap in a real <img> by adding an `image` field to a PROCESS_STEPS
   entry — see renderMockup().
------------------------------------------------------------------- */

const VARIANTS = ["discovery", "design", "development", "launch"];

function renderMockup(step, i, isRevealed) {
  if (step.image) {
    return <img src={step.image} alt={step.title} className="tl-mockup-img" />;
  }
  const variant = step.mockup || VARIANTS[i % VARIANTS.length];

  if (variant === "discovery") {
    const tags = ["Goals", "Users", "Competitors", "Constraints"];
    const notes = ["Define success metrics", "Map the user journey", "List technical constraints"];
    return (
      <div className="tl-frame">
        <div className="tl-frame-bar">
          <span /> <span /> <span />
        </div>
        <div className="tl-frame-body tl-frame-body--discovery">
          <div className="tl-disc-head">Project brief</div>
          <div className="tl-disc-tags">
            {tags.map((t, ti) => (
              <span
                key={t}
                className={`tl-tag-chip tl-stagger${isRevealed ? " is-in" : ""}`}
                style={{ "--i": ti }}
              >
                {t}
              </span>
            ))}
          </div>
          <div className="tl-disc-notes">
            {notes.map((n, ni) => (
              <div
                key={n}
                className={`tl-disc-note tl-stagger${isRevealed ? " is-in" : ""}`}
                style={{ "--i": ni + tags.length }}
              >
                <span className="tl-disc-note-dot" />
                <span>{n}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (variant === "design") {
    return (
      <div className="tl-frame">
        <div className="tl-frame-bar">
          <span /> <span /> <span />
        </div>
        <div className="tl-frame-body tl-frame-body--design">
          <div className="tl-wire-canvas">
            <span
              className={`tl-wire-block tl-wire-header tl-stagger${isRevealed ? " is-in" : ""}`}
              style={{ "--i": 0 }}
            />
            <span
              className={`tl-wire-block tl-wire-sidebar tl-stagger${isRevealed ? " is-in" : ""}`}
              style={{ "--i": 1 }}
            />
            <span
              className={`tl-wire-block tl-wire-content1 tl-stagger${isRevealed ? " is-in" : ""}`}
              style={{ "--i": 2 }}
            />
            <span
              className={`tl-wire-block tl-wire-content2 tl-stagger${isRevealed ? " is-in" : ""}`}
              style={{ "--i": 3 }}
            />
            <span className={`tl-wire-pin${isRevealed ? " is-in" : ""}`} />
          </div>
        </div>
      </div>
    );
  }

  if (variant === "development") {
    const lines = [90, 60, 75, 40, 80, 55];
    return (
      <div className="tl-frame">
        <div className="tl-frame-bar">
          <span /> <span /> <span />
        </div>
        <div className="tl-frame-body tl-frame-body--dev">
          <div className="tl-dev-tabs">
            <span className="tl-dev-tab is-active">index.jsx</span>
            <span className="tl-dev-tab">styles.css</span>
          </div>
          <div className="tl-dev-code">
            {lines.map((w, ci) => (
              <div key={ci} className={`tl-dev-line tl-stagger${isRevealed ? " is-in" : ""}`} style={{ "--i": ci }}>
                <span className="tl-dev-gutter">{ci + 1}</span>
                <span className="tl-dev-bar" style={{ width: `${w}%` }} />
              </div>
            ))}
          </div>
          <div className="tl-dev-term">
            <span className="tl-dev-prompt">$</span>
            <span className="tl-type-text">git commit -m "feat: add checkout flow"</span>
            <span className="tl-caret tl-caret--light" />
          </div>
        </div>
      </div>
    );
  }

  // launch
  const checklist = ["Run automated tests", "Deploy to production", "Verify DNS & SSL"];
  return (
    <div className="tl-frame">
      <div className="tl-frame-bar">
        <span /> <span /> <span />
      </div>
      <div className="tl-frame-body tl-frame-body--launch">
        <div className="tl-launch-head">
          <span>Deploying</span>
          <span className={`tl-launch-pill${isRevealed ? " is-live" : ""}`}>{isRevealed ? "Live" : "Pending"}</span>
        </div>
        <div className="tl-launch-bar-track">
          <div className={`tl-launch-bar-fill${isRevealed ? " is-in" : ""}`} />
        </div>
        <div className="tl-launch-checklist">
          {checklist.map((t, ti) => (
            <div key={t} className={`tl-launch-item tl-stagger${isRevealed ? " is-in" : ""}`} style={{ "--i": ti }}>
              <span className="tl-launch-check" />
              <span>{t}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Process() {
  const containerRef = useRef(null);
  const rowRefs = useRef([]);
  const [progress, setProgress] = useState(0);
  const [revealed, setRevealed] = useState(() => new Set());

  const total = PROCESS_STEPS.length;

  // Continuous scroll-linked fill for the center rail.
  useEffect(() => {
    let raf = null;
    const compute = () => {
      raf = null;
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const viewH = window.innerHeight;
      const start = viewH * 0.82;
      const end = viewH * 0.28;
      const span = rect.height + (start - end);
      const raw = start - rect.top;
      const p = Math.min(1, Math.max(0, raw / span));
      setProgress(p);
    };
    const onScroll = () => {
      if (raf == null) raf = requestAnimationFrame(compute);
    };
    compute();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  // One-time reveal per row as it enters the viewport.
  useEffect(() => {
    const rows = rowRefs.current.filter(Boolean);
    if (rows.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.dataset.index);
            setRevealed((prev) => {
              if (prev.has(idx)) return prev;
              const next = new Set(prev);
              next.add(idx);
              return next;
            });
          }
        });
      },
      { threshold: 0.28, rootMargin: "0px 0px -8% 0px" }
    );
    rows.forEach((r) => observer.observe(r));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="sec tl-sec" id="process">
      <style>{`
        .tl-sec {
          --mono-ink: #0a0a0a;
          --mono-bg: #ffffff;
          --mono-soft: #6f6f6f;
          --mono-dim: #a3a3a1;
          --mono-line: #e4e3e0;
          --mono-card: #f6f6f4;
          background: var(--mono-bg);
          color: var(--mono-ink);
          padding: clamp(64px, 10vh, 120px) clamp(20px, 5vw, 64px);
        }

        .tl-intro { max-width: 640px; margin: 0 auto clamp(56px, 9vh, 96px); text-align: center; }
        .tl-eyebrow {
          font-size: 12px; font-weight: 700; letter-spacing: 0.16em; text-transform: uppercase;
          color: var(--mono-soft); margin-bottom: 16px;
        }
        .tl-title { font-family: var(--font-serif), serif; font-size: clamp(28px, 4vw, 44px); font-weight: 700; letter-spacing: -0.6px; margin-bottom: 14px; }
        .tl-sub { font-size: 15.5px; line-height: 1.7; color: var(--mono-soft); }

        .tl-container { position: relative; max-width: 1040px; margin: 0 auto; }

        .tl-rail-track, .tl-rail-fill {
          position: absolute;
          left: 50%;
          top: 14px;
          bottom: 14px;
          width: 1px;
          transform: translateX(-50%);
        }
        .tl-rail-track { background: var(--mono-line); }
        .tl-rail-fill {
          background: var(--mono-ink);
          height: 0%;
          transition: height 0.05s linear;
        }
        .tl-rail-tip {
          position: absolute;
          left: 50%;
          top: 0;
          width: 10px;
          height: 10px;
          transform: translate(-50%, -50%);
          border-radius: 50%;
          background: var(--mono-ink);
          box-shadow: 0 0 0 6px rgba(10,10,10,0.08);
          opacity: 0;
          transition: opacity 0.3s ease;
        }
        .tl-container.has-progress .tl-rail-tip { opacity: 1; }
        @media (max-width: 780px) {
          .tl-rail-track, .tl-rail-fill, .tl-rail-tip { left: 20px; }
        }

        .tl-row {
          position: relative;
          display: grid;
          grid-template-columns: 1fr 56px 1fr;
          align-items: center;
          gap: 0 clamp(24px, 4vw, 56px);
          padding: clamp(28px, 5vh, 48px) 0;
        }
        .tl-row.side-right .tl-text { grid-column: 3; text-align: left; }
        .tl-row.side-right .tl-mockup { grid-column: 1; }
        .tl-row.side-left .tl-text { grid-column: 1; text-align: right; }
        .tl-row.side-left .tl-mockup { grid-column: 3; }
        .tl-dot-col { grid-column: 2; display: flex; align-items: center; justify-content: center; z-index: 2; }

        @media (max-width: 780px) {
          .tl-row { grid-template-columns: 1fr; padding-left: 52px; gap: 14px 0; }
          .tl-row .tl-text, .tl-row .tl-mockup { grid-column: 1 !important; text-align: left !important; }
          .tl-dot-col { position: absolute; left: 20px; top: clamp(28px, 5vh, 48px); grid-column: unset; }
        }

        .tl-dot {
          position: relative;
          width: 30px; height: 30px; border-radius: 50%;
          background: var(--mono-bg);
          border: 1.5px solid var(--mono-line);
          color: var(--mono-dim);
          font-family: var(--font-serif), serif;
          font-size: 12px; font-weight: 700;
          display: flex; align-items: center; justify-content: center;
          transition: background 0.4s ease, border-color 0.4s ease, color 0.4s ease, transform 0.4s cubic-bezier(0.34,1.56,0.64,1);
        }
        .tl-dot.is-passed {
          background: var(--mono-ink);
          border-color: var(--mono-ink);
          color: #fff;
          transform: scale(1.08);
        }
        .tl-dot.is-passed::after {
          content: "";
          position: absolute;
          inset: -6px;
          border-radius: 50%;
          border: 1.5px solid var(--mono-ink);
          opacity: 0;
          animation: tl-pulse 1.6s ease-out 0.1s 1;
        }
        @keyframes tl-pulse {
          0% { opacity: 0.6; transform: scale(0.8); }
          100% { opacity: 0; transform: scale(1.6); }
        }

        .tl-step-badge {
          display: inline-block;
          font-size: 11px; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase;
          color: var(--mono-soft);
          background: var(--mono-card);
          border: 1px solid var(--mono-line);
          padding: 5px 12px;
          border-radius: 999px;
          margin-bottom: 14px;
        }
        .tl-row-title { font-family: var(--font-serif), serif; font-size: clamp(19px, 2.2vw, 24px); font-weight: 700; letter-spacing: -0.3px; margin-bottom: 10px; }
        .tl-row-desc { font-size: 14.5px; line-height: 1.7; color: var(--mono-soft); max-width: 360px; }
        .tl-row.side-left .tl-row-desc { margin-left: auto; }
        @media (max-width: 780px) { .tl-row.side-left .tl-row-desc { margin-left: 0; } }

        .tl-text, .tl-mockup {
          opacity: 0;
          transform: translateY(22px);
          transition: opacity 0.7s cubic-bezier(0.16,1,0.3,1), transform 0.7s cubic-bezier(0.16,1,0.3,1);
        }
        .tl-row.side-left .tl-mockup { transform: translateY(22px) rotate(1.4deg); }
        .tl-row.side-right .tl-mockup { transform: translateY(22px) rotate(-1.4deg); }
        .tl-row.is-revealed .tl-text { opacity: 1; transform: translateY(0); transition-delay: 0.05s; }
        .tl-row.is-revealed .tl-mockup { opacity: 1; transform: translateY(0) rotate(0deg); transition-delay: 0.15s; }

        /* generic staggered-child utility, reused across every mockup variant */
        .tl-stagger {
          opacity: 0;
          transform: translateY(8px);
          transition: opacity 0.5s ease, transform 0.5s cubic-bezier(0.16,1,0.3,1);
          transition-delay: calc(var(--i) * 90ms);
        }
        .tl-stagger.is-in { opacity: 1; transform: translateY(0); }

        /* ---- mockup frame ---- */
        .tl-mockup { position: relative; transition: transform 0.5s cubic-bezier(0.16,1,0.3,1), opacity 0.7s ease; }
        .tl-mockup:hover { transform: translateY(-4px) !important; }
        .tl-mockup-img { width: 100%; border-radius: 14px; display: block; box-shadow: 0 18px 40px -18px rgba(0,0,0,0.25); }
        .tl-frame {
          border-radius: 14px;
          border: 1px solid var(--mono-line);
          background: #fff;
          box-shadow: 0 24px 48px -24px rgba(0,0,0,0.18);
          overflow: hidden;
          transition: box-shadow 0.4s ease;
        }
        .tl-mockup:hover .tl-frame { box-shadow: 0 30px 56px -22px rgba(0,0,0,0.24); }
        .tl-frame-bar {
          display: flex; gap: 6px;
          padding: 12px 14px;
          border-bottom: 1px solid var(--mono-line);
        }
        .tl-frame-bar span { width: 8px; height: 8px; border-radius: 50%; background: var(--mono-line); }
        .tl-frame-body { padding: 22px; }

        /* ---- phase 1: discovery / research board ---- */
        .tl-disc-head { font-family: var(--font-serif), serif; font-weight: 700; font-size: 15px; margin-bottom: 14px; }
        .tl-disc-tags { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 16px; }
        .tl-tag-chip {
          font-size: 11px; font-weight: 600; color: var(--mono-soft);
          background: var(--mono-card); border: 1px solid var(--mono-line);
          padding: 5px 11px; border-radius: 999px;
        }
        .tl-disc-notes { display: flex; flex-direction: column; gap: 10px; }
        .tl-disc-note { display: flex; align-items: center; gap: 9px; font-size: 12.5px; color: var(--mono-ink); }
        .tl-disc-note-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--mono-ink); flex-shrink: 0; }

        /* ---- phase 2: design / wireframe canvas ---- */
        .tl-wire-canvas {
          position: relative;
          display: grid;
          grid-template-columns: 64px 1fr;
          grid-template-rows: 26px 1fr 1fr;
          gap: 8px;
          height: 168px;
        }
        .tl-wire-block { border: 1.5px dashed var(--mono-dim); border-radius: 6px; background: var(--mono-card); }
        .tl-wire-header { grid-column: 1 / 3; grid-row: 1; }
        .tl-wire-sidebar { grid-column: 1; grid-row: 2 / 4; }
        .tl-wire-content1 { grid-column: 2; grid-row: 2; }
        .tl-wire-content2 { grid-column: 2; grid-row: 3; }
        .tl-wire-pin {
          position: absolute; top: 58px; right: 18px;
          width: 14px; height: 14px; border-radius: 50%;
          background: var(--mono-ink);
          opacity: 0; transition: opacity 0.4s ease; transition-delay: 0.55s;
        }
        .tl-wire-pin.is-in { opacity: 1; }
        .tl-wire-pin::after {
          content: ""; position: absolute; inset: -5px; border-radius: 50%;
          border: 1.5px solid var(--mono-ink);
          animation: tl-pulse 1.8s ease-out 0.6s infinite;
        }

        /* ---- phase 3: development / code editor ---- */
        .tl-dev-tabs { display: flex; gap: 14px; border-bottom: 1px solid var(--mono-line); margin-bottom: 14px; padding-bottom: 10px; }
        .tl-dev-tab { font-size: 11.5px; color: var(--mono-dim); font-family: monospace; }
        .tl-dev-tab.is-active { color: var(--mono-ink); font-weight: 600; }
        .tl-dev-code { display: flex; flex-direction: column; gap: 7px; margin-bottom: 14px; }
        .tl-dev-line { display: flex; align-items: center; gap: 9px; }
        .tl-dev-gutter { font-size: 10px; color: var(--mono-dim); width: 12px; text-align: right; font-family: monospace; }
        .tl-dev-bar { height: 8px; background: var(--mono-line); border-radius: 4px; }
        .tl-dev-line:nth-child(3n+1) .tl-dev-bar { background: var(--mono-dim); opacity: 0.55; }
        .tl-dev-term {
          background: var(--mono-ink); color: #fff; border-radius: 8px;
          padding: 10px 12px; font-family: monospace; font-size: 11px;
          display: flex; align-items: center; gap: 6px; overflow: hidden;
        }
        .tl-dev-prompt { color: #8f8f8f; }
        .tl-type-text { white-space: nowrap; }

        /* shared typing caret (auth field, terminal) */
        .tl-field--typing { display: flex; align-items: center; }
        .tl-caret { width: 1.5px; height: 13px; background: var(--mono-ink); margin-left: 2px; animation: tl-blink 1s step-end infinite; }
        .tl-caret--light { background: #fff; }
        @keyframes tl-blink { 50% { opacity: 0; } }

        /* ---- phase 4: launch / deploy checklist ---- */
        .tl-launch-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; font-size: 13px; font-weight: 600; }
        .tl-launch-pill {
          font-size: 10px; font-weight: 700; letter-spacing: 0.05em; text-transform: uppercase;
          color: var(--mono-soft); border: 1px solid var(--mono-line); border-radius: 999px; padding: 3px 10px;
          transition: background 0.4s ease, color 0.4s ease, border-color 0.4s ease;
        }
        .tl-launch-pill.is-live { background: var(--mono-ink); color: #fff; border-color: var(--mono-ink); }
        .tl-launch-bar-track { height: 6px; background: var(--mono-line); border-radius: 999px; overflow: hidden; margin-bottom: 16px; }
        .tl-launch-bar-fill {
          height: 100%; width: 0%; background: var(--mono-ink); border-radius: 999px;
          transition: width 1.1s cubic-bezier(0.16,1,0.3,1); transition-delay: 0.2s;
        }
        .tl-launch-bar-fill.is-in { width: 100%; }
        .tl-launch-checklist { display: flex; flex-direction: column; gap: 11px; }
        .tl-launch-item { display: flex; align-items: center; gap: 10px; font-size: 12.5px; }
        .tl-launch-check {
          position: relative; width: 16px; height: 16px; border-radius: 5px; flex-shrink: 0;
          border: 1.5px solid var(--mono-line);
          transition: background 0.3s ease, border-color 0.3s ease;
        }
        .tl-launch-item.is-in .tl-launch-check { background: var(--mono-ink); border-color: var(--mono-ink); }
        .tl-launch-item.is-in .tl-launch-check::after {
          content: ""; position: absolute; left: 4px; top: 1px; width: 4px; height: 8px;
          border: solid #fff; border-width: 0 2px 2px 0; transform: rotate(45deg);
        }

        @media (max-width: 780px) {
          .tl-frame { max-width: 340px; }
        }
      `}</style>

      <div className="tl-intro">
        <div className="tl-eyebrow">My Process</div>
        <h2 className="tl-title">From idea to launch, in four phases.</h2>
        <p className="tl-sub">This is the workflow I follow on every project — structured enough to stay organized, flexible enough to adapt as things change along the way.</p>
      </div>

      <div className={`tl-container${progress > 0.01 ? " has-progress" : ""}`} ref={containerRef}>
        <div className="tl-rail-track" />
        <div className="tl-rail-fill" style={{ height: `${progress * 100}%` }} />
        <div className="tl-rail-tip" style={{ top: `${progress * 100}%` }} />

        {PROCESS_STEPS.map((step, i) => {
          const isLeft = i % 2 === 0;
          const isRevealed = revealed.has(i);
          const dotThreshold = total > 1 ? i / (total - 1) : 0;
          const passed = progress >= dotThreshold - 0.02;

          return (
            <div
              key={step.title}
              ref={(el) => (rowRefs.current[i] = el)}
              data-index={i}
              className={`tl-row ${isLeft ? "side-left" : "side-right"}${isRevealed ? " is-revealed" : ""}`}
            >
              <div className="tl-text">
                <span className="tl-step-badge">Phase {String(i + 1).padStart(2, "0")}</span>
                <div className="tl-row-title">{step.title}</div>
                <p className="tl-row-desc">{step.desc}</p>
              </div>

              <div className="tl-dot-col">
                <div className={`tl-dot${passed ? " is-passed" : ""}`}>{i + 1}</div>
              </div>

              <div className="tl-mockup">{renderMockup(step, i, isRevealed)}</div>
            </div>
          );
        })}
      </div>
    </section>
  );
}