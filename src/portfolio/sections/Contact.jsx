import { Icon } from "../icons";

export default function Contact({ formData, setFormData, submitted, sending, sendError, onSubmit }) {
  return (
    <section className="sec" id="contact">
      <style>{`
        .contact-grid { display: grid; grid-template-columns: 1fr 1.2fr; gap: 50px; }
        @media (max-width: 860px) { .contact-grid { grid-template-columns: 1fr; gap: 32px; } }
        .contact-info-item { display: flex; align-items: center; gap: 12px; font-size: 15px; margin-bottom: 16px; color: var(--ink-soft); }
        .contact-info-item svg { color: var(--accent); flex-shrink: 0; }

        .form-field { margin-bottom: 16px; }
        .form-label { display: block; font-size: 13px; font-weight: 600; margin-bottom: 7px; }
        .form-input, .form-textarea {
          width: 100%; padding: 13px 15px; border-radius: 10px; border: 1px solid var(--line);
          background: var(--paper2); font-family: inherit; font-size: 14.5px; color: var(--ink);
          box-sizing: border-box; transition: border-color 0.15s;
        }
        .form-input:focus, .form-textarea:focus { outline: none; border-color: var(--accent); }
        .form-textarea { resize: vertical; min-height: 120px; }
        .form-error { font-size: 13px; color: #dc2626; margin-top: 8px; }
        .form-success { font-size: 14px; color: #16a34a; font-weight: 600; margin-top: 8px; }
      `}</style>

      <div className="wrap contact-grid">
        <div>
          <div className="eyebrow">Get In Touch</div>
          <h2 className="sec-title">Let's build something together.</h2>
          <p className="sec-sub" style={{ marginBottom: 28 }}>
            Whether it's a full product, a quick freelance project, or just an idea — I'd love to hear about it.
          </p>

          <div className="contact-info-item"><Icon name="mail" size={18} /> glenhonrado282004@gmail.com </div>
          <div className="contact-info-item"><Icon name="location" size={18} /> Philippines · Remote-friendly</div>
        </div>

        <form
          className="card"
          style={{ padding: 30 }}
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

          <button type="submit" className="btn-solid" disabled={sending} style={{ width: "100%", justifyContent: "center" }}>
            {sending ? "Sending..." : "Send Message"} <Icon name="arrow" size={14} />
          </button>

          {sendError && <div className="form-error">{sendError}</div>}
          {submitted && <div className="form-success">Message sent! I'll get back to you soon.</div>}
        </form>
      </div>
    </section>
  );
}
