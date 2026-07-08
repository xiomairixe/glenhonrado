import { useEffect, useRef, useState } from "react";
import { EXPERIENCE } from "../data";
import { Icon } from "../icons";

export default function Experience() {
  const sectionRef = useRef(null);
  const itemRefs = useRef([]);
  const [visibleItems, setVisibleItems] = useState([]);
  const [headerVisible, setHeaderVisible] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      setHeaderVisible(true);
      setVisibleItems(EXPERIENCE.map((_, i) => i));
      return;
    }

    const headerObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHeaderVisible(true);
          headerObserver.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) headerObserver.observe(sectionRef.current);

    const itemObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.dataset.index);
            setVisibleItems((prev) =>
              prev.includes(idx) ? prev : [...prev, idx]
            );
            itemObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
    );
    itemRefs.current.forEach((el) => el && itemObserver.observe(el));

    return () => {
      headerObserver.disconnect();
      itemObserver.disconnect();
    };
  }, []);

  return (
    <section id="experience" className="exp" ref={sectionRef}>
      <style>{`
        .exp { padding: clamp(80px, 10vw, 140px) clamp(16px, 2.5vw, 40px); }
        .exp-inner { max-width: 1180px; margin: 0 auto; }

        .exp-header { opacity: 0; transform: translateY(16px); transition: opacity 0.6s ease, transform 0.6s ease; }
        .exp-header.visible { opacity: 1; transform: translateY(0); }
        .exp-eyebrow { font-size: 13px; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase; color: var(--accent); margin-bottom: 10px; }
        .exp-title { font-size: clamp(28px, 4vw, 40px); font-weight: 700; color: var(--ink); margin-bottom: 10px; }
        .exp-sub { font-size: 15.5px; color: var(--ink-soft); max-width: 560px; line-height: 1.6; margin-bottom: 56px; }

        .exp-timeline { position: relative; display: flex; flex-direction: column; gap: 48px; }
        .exp-timeline::before {
          content: ""; position: absolute; left: 15px; top: 8px; bottom: 8px;
          width: 1px; background: var(--line);
        }
        @media (max-width: 640px) { .exp-timeline::before { left: 11px; } }

        .exp-item { position: relative; padding-left: 52px; opacity: 0; transform: translateY(20px); transition: opacity 0.6s ease, transform 0.6s ease; }
        .exp-item.visible { opacity: 1; transform: translateY(0); }
        @media (max-width: 640px) { .exp-item { padding-left: 38px; } }

        .exp-dot {
          position: absolute; left: 6px; top: 4px; width: 20px; height: 20px;
          border-radius: 50%; background: var(--paper); border: 1px solid var(--line);
          display: flex; align-items: center; justify-content: center; color: var(--accent);
          z-index: 1;
        }
        @media (max-width: 640px) { .exp-dot { left: 2px; width: 18px; height: 18px; } }

        .exp-card {
          background: var(--paper); border: 1px solid var(--line); border-radius: 14px;
          padding: clamp(24px, 3vw, 36px); transition: border-color 0.2s ease, box-shadow 0.2s ease;
        }
        .exp-card:hover { border-color: var(--accent); box-shadow: 0 8px 24px -12px rgba(0,0,0,0.12); }

        .exp-card-top { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 8px; margin-bottom: 4px; }
        .exp-org { font-size: 18px; font-weight: 700; color: var(--ink); }
        .exp-period { font-size: 13px; font-weight: 500; color: var(--ink-soft); white-space: nowrap; }
        .exp-role { font-size: 15px; font-weight: 600; color: var(--accent); margin-bottom: 2px; }
        .exp-meta { font-size: 13px; color: var(--ink-soft); margin-bottom: 16px; }

        .exp-desc { font-size: 14.5px; line-height: 1.7; color: var(--ink-soft); margin-bottom: 18px; max-width: 760px; }

        .exp-highlights { list-style: none; padding: 0; margin: 0 0 20px; display: flex; flex-direction: column; gap: 8px; }
        .exp-highlights li { position: relative; padding-left: 18px; font-size: 14px; line-height: 1.6; color: var(--ink-soft); max-width: 760px; }
        .exp-highlights li::before { content: ""; position: absolute; left: 0; top: 8px; width: 5px; height: 5px; border-radius: 50%; background: var(--accent); }

        .exp-stack { display: flex; flex-wrap: wrap; gap: 8px; }
        .exp-tag { font-size: 12px; font-weight: 500; padding: 5px 11px; border-radius: 999px; background: var(--tag-bg, rgba(0,0,0,0.04)); color: var(--ink-soft); border: 1px solid var(--line); }
      `}</style>

      <div className="exp-inner">
        <div className={`exp-header ${headerVisible ? "visible" : ""}`}>
          <div className="exp-eyebrow">Experience</div>
          <h2 className="exp-title">Where I've worked</h2>
          <p className="exp-sub">
            Real-world experience shipping production software as part of a professional team.
          </p>
        </div>

        <div className="exp-timeline">
          {EXPERIENCE.map((item, i) => (
            <div
              key={item.org}
              ref={(el) => (itemRefs.current[i] = el)}
              data-index={i}
              className={`exp-item ${visibleItems.includes(i) ? "visible" : ""}`}
              style={{ transitionDelay: `${i * 120}ms` }}
            >
              <div className="exp-dot">
                <Icon name={item.type === "work" ? "briefcase" : "graduation-cap"} size={11} />
              </div>

              <div className="exp-card">
                <div className="exp-card-top">
                  <span className="exp-org">{item.org}</span>
                  <span className="exp-period">{item.period}</span>
                </div>
                <div className="exp-role">{item.role}</div>
                {item.meta && <div className="exp-meta">{item.meta}</div>}

                <p className="exp-desc">{item.description}</p>

                {item.highlights.length > 0 && (
                  <ul className="exp-highlights">
                    {item.highlights.map((h, idx) => (
                      <li key={idx}>{h}</li>
                    ))}
                  </ul>
                )}

                <div className="exp-stack">
                  {item.stack.map((tech) => (
                    <span key={tech} className="exp-tag">{tech}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}