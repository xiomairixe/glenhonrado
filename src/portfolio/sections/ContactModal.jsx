import { useEffect } from "react";
import { Icon } from "./icons";

export default function ContactModal({
  open,
  onClose,
  formData,
  setFormData,
  submitted,
  sending,
  sendError,
  onSubmit,
}) {
  // Escape-to-close + lock background scroll while the modal is open
  useEffect(() => {
    if (!open) return;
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
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <style>{`
        :root {
          --cm-ink: #0A0A0A;
          --cm-ink-soft: #5C5C5C;
          --cm-line: #E7E7E7;
          --cm-orange: #FF5E1A;
          --cm-orange-soft: #FFF0E8;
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

        .contact-modal-card {
          position: relative;
          background: #FFFFFF;
          border: 1px solid var(--cm-line);
          border-radius: 22px;
          max-width: 560px;
          width: 100%;
          max-height: 88vh;
          overflow-y: auto;
          overflow-x: hidden;
          padding: 0;
          box-shadow: 0 40px 80px -30px rgba(10, 10, 10, 0.45);
          animation: modalCardIn 0.45s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .contact-modal-card::-webkit-scrollbar { width: 8px; }
        .contact-modal-card::-webkit-scrollbar-thumb {
          background: var(--cm-line);
          border-radius: 20px;
        }

        .modal-close {
          position: absolute;
          top: 16px;
          right: 16px;
          background: #FFFFFF;
          border: 1px solid var(--cm-line);
          border-radius: 50%;
          width: 38px;
          height: 38px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          z-index: 2;
          color: var(--cm-ink);
          transition: background 0.25s ease, border-color 0.25s ease,
            color 0.25s ease, transform 0.35s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .modal-close:hover {
          background: var(--cm-orange);
          border-color: var(--cm-orange);
          color: #fff;
          transform: rotate(90deg);
        }

        .contact-modal-body {
          padding: 40px 32px 34px;
        }

        .contact-modal-top {
          margin-bottom: 22px;
          opacity: 0;
          animation: modalRise 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          animation-delay: 0.12s;
        }

        .contact-modal-title {
          font-family: var(--font-serif), serif;
          font-weight: 400;
          font-size: 26px;
          letter-spacing: -0.4px;
          color: var(--cm-ink);
          margin: 0 0 8px;
        }

        .contact-modal-sub {
          font-size: 14.5px;
          line-height: 1.7;
          color: var(--cm-ink-soft);
          margin: 0;
        }

        .contact-modal-form {
          opacity: 0;
          animation: modalRise 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          animation-delay: 0.2s;
        }

        .form-field { margin-bottom: 16px; }
        .form-label { display: block; font-size: 13px; font-weight: 600; margin-bottom: 7px; color: var(--cm-ink); }
        .form-input, .form-textarea {
          width: 100%; padding: 13px 15px; border-radius: 10px; border: 1px solid var(--cm-line);
          background: #fff; font-family: inherit; font-size: 14.5px; color: var(--cm-ink);
          box-sizing: border-box; transition: border-color 0.15s;
        }
        .form-input:focus, .form-textarea:focus { outline: none; border-color: var(--cm-orange); }
        .form-textarea { resize: vertical; min-height: 120px; }
        .form-error { font-size: 13px; color: #dc2626; margin-top: 8px; }
        .form-success { font-size: 14px; color: #16a34a; font-weight: 600; margin-top: 8px; }

        .contact-modal-submit {
          display: inline-flex; align-items: center; justify-content: center; gap: 9px;
          width: 100%; background: var(--cm-ink); color: #fff; font-size: 14px; font-weight: 600;
          padding: 14px 24px; border-radius: 99px; border: none; cursor: pointer; font-family: inherit;
          transition: opacity 0.18s, transform 0.18s;
        }
        .contact-modal-submit:hover { opacity: 0.85; transform: translateY(-1px); }
        .contact-modal-submit:disabled { opacity: 0.6; cursor: not-allowed; transform: none; }

        @media (max-width: 560px) {
          .contact-modal-title { font-size: 22px; }
          .contact-modal-body { padding: 30px 22px 26px; }
        }

        @media (prefers-reduced-motion: reduce) {
          .modal-overlay, .contact-modal-card, .contact-modal-top, .contact-modal-form {
            animation: none !important;
            opacity: 1 !important;
            transform: none !important;
          }
        }
      `}</style>

      <div className="contact-modal-card" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close">
          <Icon name="close" size={16} />
        </button>

        <div className="contact-modal-body">
          <div className="contact-modal-top">
            <h3 className="contact-modal-title">Let's build something together.</h3>
            <p className="contact-modal-sub">
              Whether it's a full product, a quick freelance project, or just an idea — I'd love to hear about it.
            </p>
          </div>

          <form
            className="contact-modal-form"
            onSubmit={(e) => { e.preventDefault(); onSubmit(); }}
          >
            <div className="form-field">
              <label className="form-label">Name</label>
              <input
                className="form-input"
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Juan Dela Cruz"
                required
              />
            </div>
            <div className="form-field">
              <label className="form-label">Email</label>
              <input
                className="form-input"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="you@company.com"
                required
              />
            </div>
            <div className="form-field">
              <label className="form-label">Message</label>
              <textarea
                className="form-textarea"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Tell me a bit about your project..."
                required
              />
            </div>

            <button type="submit" className="contact-modal-submit" disabled={sending}>
              {sending ? "Sending..." : "Send Message"} <Icon name="arrow" size={14} />
            </button>

            {sendError && <div className="form-error">{sendError}</div>}
            {submitted && <div className="form-success">Message sent! I'll get back to you soon.</div>}
          </form>
        </div>
      </div>
    </div>
  );
}