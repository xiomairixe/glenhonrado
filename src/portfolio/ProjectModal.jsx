import { useEffect } from "react";
import { Icon } from "./icons";
import ProjectMedia from "./ProjectMedia";

export default function ProjectModal({ project, onClose }) {
  // Escape-to-close + lock background scroll while the modal is open
  useEffect(() => {
    if (!project) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <style>{`
        :root {
          --pm-ink: #0A0A0A;
          --pm-ink-soft: #5C5C5C;
          --pm-line: #E7E7E7;
          --pm-orange: #FF5E1A;
          --pm-orange-soft: #FFF0E8;
        }

        @keyframes modalOverlayIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes modalCardIn {
          from { opacity: 0; transform: translateY(28px) scale(0.96); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes modalRise {
          from { opacity: 0; transform: translateY(14px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes modalTagIn {
          from { opacity: 0; transform: translateY(8px) scale(0.9); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }

        .modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(10, 10, 10, 0.6);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 24px;
          z-index: 100;
          backdrop-filter: blur(6px);
          -webkit-backdrop-filter: blur(6px);
          animation: modalOverlayIn 0.25s ease forwards;
        }

        .modal-card {
          position: relative;
          background: #FFFFFF;
          border: 1px solid var(--pm-line);
          border-radius: 22px;
          max-width: 640px;
          width: 100%;
          max-height: 88vh;
          overflow-y: auto;
          overflow-x: hidden;
          padding: 0;
          box-shadow: 0 40px 80px -30px rgba(10, 10, 10, 0.45);
          animation: modalCardIn 0.45s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .modal-card::-webkit-scrollbar { width: 8px; }
        .modal-card::-webkit-scrollbar-thumb {
          background: var(--pm-line);
          border-radius: 20px;
        }

        .modal-media-wrap {
          position: relative;
          border-bottom: 1px solid var(--pm-line);
        }

        .modal-close {
          position: absolute;
          top: 16px;
          right: 16px;
          background: #FFFFFF;
          border: 1px solid var(--pm-line);
          border-radius: 50%;
          width: 38px;
          height: 38px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          z-index: 2;
          color: var(--pm-ink);
          transition: background 0.25s ease, border-color 0.25s ease,
            color 0.25s ease, transform 0.35s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .modal-close:hover {
          background: var(--pm-orange);
          border-color: var(--pm-orange);
          color: #fff;
          transform: rotate(90deg);
        }

        .modal-body {
          padding: 28px 28px 32px;
        }

        .modal-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 16px;
          opacity: 0;
          animation: modalRise 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          animation-delay: 0.12s;
        }

        .modal-category {
          display: inline-flex;
          align-items: center;
          font-size: 11.5px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: var(--pm-orange);
          background: var(--pm-orange-soft);
          border: 1px solid rgba(255, 94, 26, 0.25);
          padding: 5px 12px;
          border-radius: 20px;
        }

        .modal-year {
          font-size: 12.5px;
          font-weight: 600;
          color: var(--pm-ink-soft);
        }

        .modal-title {
          font-family: "Inter", "Manrope", -apple-system, sans-serif;
          font-weight: 700;
          font-size: 28px;
          letter-spacing: -0.4px;
          color: var(--pm-ink);
          margin: 0 0 4px;
          opacity: 0;
          animation: modalRise 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          animation-delay: 0.18s;
        }

        .modal-rule {
          width: 44px;
          height: 3px;
          background: var(--pm-orange);
          border-radius: 4px;
          margin: 14px 0 18px;
          opacity: 0;
          animation: modalRise 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          animation-delay: 0.24s;
        }

        .modal-desc {
          font-size: 15px;
          line-height: 1.75;
          color: var(--pm-ink-soft);
          margin: 0 0 22px;
          opacity: 0;
          animation: modalRise 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          animation-delay: 0.3s;
        }

        .modal-tags {
          display: flex;
          gap: 8px;
          flex-wrap: wrap;
        }

        .modal-tag {
          font-size: 12px;
          font-weight: 600;
          color: var(--pm-ink-soft);
          background: #F5F5F5;
          border: 1px solid var(--pm-line);
          padding: 7px 13px;
          border-radius: 20px;
          opacity: 0;
          animation: modalTagIn 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          transition: background 0.2s ease, color 0.2s ease, border-color 0.2s ease, transform 0.2s ease;
        }
        .modal-tag:hover {
          background: var(--pm-orange-soft);
          color: var(--pm-orange);
          border-color: var(--pm-orange);
          transform: translateY(-2px);
        }
        .modal-tags .modal-tag:nth-child(1) { animation-delay: 0.38s; }
        .modal-tags .modal-tag:nth-child(2) { animation-delay: 0.44s; }
        .modal-tags .modal-tag:nth-child(3) { animation-delay: 0.5s; }
        .modal-tags .modal-tag:nth-child(4) { animation-delay: 0.56s; }
        .modal-tags .modal-tag:nth-child(n+5) { animation-delay: 0.62s; }

        @media (max-width: 560px) {
          .modal-title { font-size: 23px; }
          .modal-body { padding: 22px 20px 26px; }
        }

        @media (prefers-reduced-motion: reduce) {
          .modal-overlay, .modal-card, .modal-top, .modal-title,
          .modal-rule, .modal-desc, .modal-tag {
            animation: none !important;
            opacity: 1 !important;
            transform: none !important;
          }
        }
      `}</style>

      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-media-wrap">
          <button className="modal-close" onClick={onClose} aria-label="Close">
            <Icon name="close" size={16} />
          </button>
          <ProjectMedia project={project} fit="contain" />
        </div>
        <div className="modal-body">
          <div className="modal-top">
            <span className="modal-category">{project.category}</span>
            <span className="modal-year">{project.year}</span>
          </div>
          <h3 className="modal-title">{project.title}</h3>
          <div className="modal-rule" />
          <p className="modal-desc">{project.description}</p>
          <div className="modal-tags">
            {project.tags.map((t) => (
              <span key={t} className="modal-tag">{t}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}