import { useState } from "react";
import { PROJECTS, WORK_CATEGORIES } from "../data";
import { Icon } from "../icons";
import ProjectMedia from "../ProjectMedia";

export default function Work({ onSelectProject }) {
  const [activeTab, setActiveTab] = useState("all");

  const filteredProjects =
    activeTab === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.type === activeTab);

  return (
    <section className="sec" id="work" style={{ background: "#FFFFFF" }}>
      <style>{`
        .work-wrap {
          --ink: #0A0A0A;
          --ink-soft: #5C5C5C;
          --line: #E7E7E7;
          --card: #FFFFFF;
          --tag-bg: #F5F5F5;
          --orange: #FF5E1A;
          --orange-soft: #FFF0E8;

          max-width: 1440px;
          margin: 0 auto;
          padding: 0 clamp(24px, 5vw, 72px);
          box-sizing: border-box;
        }

        @keyframes workFadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes workLineGrow {
          from { width: 0; }
          to { width: 100%; }
        }

        .work-head-row {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          margin-bottom: 28px;
          gap: 24px;
          opacity: 0;
          animation: workFadeUp 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        @media (max-width: 700px) {
          .work-head-row { flex-direction: column; align-items: flex-start; gap: 16px; }
        }

        .work-wrap .eyebrow {
          color: var(--orange);
          font-weight: 700;
          letter-spacing: 0.08em;
        }
        .work-wrap .sec-title {
          color: var(--ink);
          position: relative;
        }

        .work-view-all {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: 14px;
          font-weight: 600;
          color: var(--ink);
          text-decoration: none;
          white-space: nowrap;
          padding-bottom: 2px;
          border-bottom: 1px solid var(--ink);
          transition: gap 0.18s ease, color 0.18s ease, border-color 0.18s ease;
        }
        .work-view-all:hover {
          gap: 12px;
          color: var(--orange);
          border-color: var(--orange);
        }

        /* --- Filter tabs --- */
        .work-tabs {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          margin-bottom: 36px;
          opacity: 0;
          animation: workFadeUp 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          animation-delay: 0.08s;
        }

        .work-tab {
          font-family: "Inter", sans-serif;
          font-size: 13.5px;
          font-weight: 600;
          color: var(--ink-soft);
          background: var(--card);
          border: 1px solid var(--line);
          padding: 9px 18px;
          border-radius: 99px;
          cursor: pointer;
          transition: background 0.22s ease, color 0.22s ease, border-color 0.22s ease, transform 0.18s ease;
        }
        .work-tab:hover {
          border-color: var(--orange);
          color: var(--orange);
          transform: translateY(-1px);
        }
        .work-tab.work-tab-active {
          background: var(--ink);
          border-color: var(--ink);
          color: #fff;
        }
        .work-tab.work-tab-active:hover {
          background: var(--orange);
          border-color: var(--orange);
          color: #fff;
        }

        .work-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 28px;
          align-items: start;
        }
        @media (max-width: 1080px) {
          .work-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 700px) {
          .work-grid { grid-template-columns: 1fr; }
        }

        .work-empty {
          padding: 60px 0;
          text-align: center;
          color: var(--ink-soft);
          font-size: 14px;
        }

        .work-card {
          cursor: pointer;
          background: var(--card);
          border: 1px solid var(--line);
          border-radius: 16px;
          padding: 10px;
          opacity: 0;
          animation: workFadeUp 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.3s ease, border-color 0.3s ease;
          display: flex;
          flex-direction: column;
        }
        .work-card:nth-child(1) { animation-delay: 0.1s; }
        .work-card:nth-child(2) { animation-delay: 0.2s; }
        .work-card:nth-child(3) { animation-delay: 0.3s; }
        .work-card:nth-child(4) { animation-delay: 0.4s; }
        .work-card:nth-child(5) { animation-delay: 0.5s; }
        .work-card:nth-child(6) { animation-delay: 0.6s; }
        .work-card:nth-child(n+7) { animation-delay: 0.7s; }

        .work-card:hover {
          transform: translateY(-6px);
          border-color: var(--orange);
          box-shadow: 0 24px 44px -28px rgba(255, 94, 26, 0.35);
        }

        /* --- Media: ProjectMedia now sizes itself to the real image ratio,
           so nothing is cropped and there's no leftover empty space. --- */
        .work-card-media {
          position: relative;
          border-radius: 10px;
          overflow: hidden;
          width: 100%;
        }
        .work-card-media::after {
          content: "";
          position: absolute;
          inset: 0;
          pointer-events: none;
          box-shadow: inset 0 0 0 1px rgba(0,0,0,0.04);
          border-radius: 10px;
        }

        .work-card-body {
          padding: 20px 10px 12px;
        }

        .work-card-title {
          font-family: "Inter", "Manrope", -apple-system, sans-serif;
          font-weight: 700;
          font-size: 18px;
          letter-spacing: -0.2px;
          color: var(--ink);
          margin-bottom: 8px;
          transition: color 0.25s ease;
        }
        .work-card:hover .work-card-title {
          color: var(--orange);
        }

        .work-card-desc {
          font-size: 13.5px;
          line-height: 1.6;
          color: var(--ink-soft);
          margin-bottom: 18px;
        }

        .work-card-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
        }

        .work-card-tags {
          display: flex;
          gap: 8px;
          flex-wrap: wrap;
        }

        .work-tag {
          font-size: 12px;
          font-weight: 600;
          color: var(--ink-soft);
          background: var(--tag-bg);
          border: 1px solid var(--line);
          padding: 6px 12px;
          border-radius: 20px;
          transition: transform 0.2s ease, background 0.2s ease, color 0.2s ease, border-color 0.2s ease;
        }
        .work-card:hover .work-tag {
          background: var(--orange-soft);
          color: var(--orange);
          border-color: var(--orange);
        }

        .work-card-arrow {
          width: 34px;
          height: 34px;
          border-radius: 50%;
          border: 1px solid var(--line);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          color: var(--ink);
          transition: background 0.3s ease, transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), color 0.3s ease, border-color 0.3s ease;
        }
        .work-card:hover .work-card-arrow {
          background: var(--orange);
          border-color: var(--orange);
          color: #fff;
          transform: rotate(45deg);
        }

        @media (prefers-reduced-motion: reduce) {
          .work-head-row, .work-tabs, .work-card {
            animation: none !important;
            opacity: 1 !important;
            transform: none !important;
          }
        }
      `}</style>

      <div className="work-wrap">
        <div className="work-head-row">
          <div>
            <div className="eyebrow">My Work</div>
            <h2 className="sec-title" style={{ marginBottom: 0 }}>Selected Work</h2>
          </div>
          <a href="#work-all" className="work-view-all">
            View All Projects <Icon name="arrow" size={14} />
          </a>
        </div>

        <div className="work-tabs">
          {WORK_CATEGORIES.map((cat) => (
            <button
              key={cat.key}
              className={`work-tab${activeTab === cat.key ? " work-tab-active" : ""}`}
              onClick={() => setActiveTab(cat.key)}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {filteredProjects.length === 0 ? (
          <div className="work-empty">No projects in this category yet.</div>
        ) : (
          <div className="work-grid">
            {filteredProjects.map((p) => (
              <div key={p.id} className="work-card" onClick={() => onSelectProject(p)}>
                <div className="work-card-media">
                  <ProjectMedia project={p} fit="contain" />
                </div>
                <div className="work-card-body">
                  <div className="work-card-title">{p.title}</div>
                  <p className="work-card-desc">{p.description}</p>
                  <div className="work-card-footer">
                    <div className="work-card-tags">
                      {p.tags.map((t) => (
                        <span key={t} className="work-tag">{t}</span>
                      ))}
                    </div>
                    <div className="work-card-arrow">
                      <Icon name="arrow" size={14} />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}