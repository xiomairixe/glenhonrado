import { YOUR_FIRST, NAV_LINKS } from "../data";
import { Icon } from "../icons";

const SERVICES = [
  "Web Development",
  "Web Design",
  "E-Commerce",
  "Web Applications",
  "Website Maintenance",
  "Layout Design",
  "UI/UX Design",
  "Existing Website Enhancement",
  "Official Portfolio Website",
];

const RESOURCES = [
  { label: "Blog", href: "#blog" },
  { label: "FAQs", href: "#faqs" },
  { label: "Privacy Policy", href: "#privacy-policy" },
  { label: "Terms of Service", href: "#terms-of-service" },
];

const SOCIALS = [
  { name: "github", href: "https://github.com/xiomairixe", label: "GitHub" },
  { name: "linkedin", href: "https://www.linkedin.com/in/glen-honrado-8694b4322", label: "LinkedIn" },
  { name: "dribbble", href: "#", label: "Dribbble" },
];

const CONTACT = {
  email: "glenhonrado282004@gmail.com",
  phone: "+63 916 706 0932",
  location: "Bulacan, Philippines",
};

export default function Footer() {
  return (
    <footer className="footer" id="contact">
      <style>{`
        .footer {
          background: var(--dark, #0a0a0a);
          color: var(--dark-text, #f5f5f5);
          overflow-x: hidden; /* safety net against any narrow-screen overflow */
        }

        .footer-cta {
          padding: 64px 0 48px;
          border-bottom: 1px solid var(--dark-line, rgba(245,245,245,0.12));
        }
        .footer-cta-inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 24px;
        }
        .footer-cta h2 {
          font-size: 32px;
          font-weight: 700;
          line-height: 1.2;
          margin: 0 0 8px;
          color: var(--dark-text, #f5f5f5);
        }
        .footer-cta p {
          color: var(--dark-muted, rgba(245,245,245,0.6));
          font-size: 15px;
          margin: 0;
        }
        .footer-cta-actions {
          display: flex;
          align-items: center;
          gap: 16px;
          flex-wrap: wrap;
        }
        .footer-talk-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          background: var(--dark-text, #f5f5f5);
          color: var(--dark, #0a0a0a) !important;
          padding: 12px 20px;
          border-radius: 999px;
          font-weight: 600;
          font-size: 14px;
          white-space: nowrap;
          transition: opacity 0.2s ease, transform 0.2s ease;
        }
        .footer-talk-btn:hover { opacity: 0.85; transform: translateY(-1px); }
        .footer-talk-btn svg,
        .footer-talk-btn * {
          color: var(--dark, #0a0a0a);
        }
        .footer-email {
          display: flex;
          align-items: center;
          gap: 12px;
          min-width: 0; /* lets the text column shrink/wrap instead of pushing width */
        }
        .footer-email-icon {
          width: 40px;
          height: 40px;
          border-radius: 10px;
          background: var(--dark-line, rgba(245,245,245,0.1));
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          color: var(--dark-text, #f5f5f5);
        }
        .footer-email-text {
          min-width: 0;
        }
        .footer-email-text strong {
          display: block;
          font-size: 14px;
          font-weight: 600;
          color: var(--dark-text, #f5f5f5);
          overflow-wrap: anywhere; /* long email never causes horizontal scroll on narrow phones */
        }
        .footer-email-text span {
          font-size: 12.5px;
          color: var(--dark-muted, rgba(245,245,245,0.6));
        }

        .footer-main {
          padding: 48px 0 32px;
          display: grid;
          grid-template-columns: 1.4fr 1fr 1fr 1fr 1fr;
          gap: 32px;
        }
        .footer-brand-logo {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-weight: 700;
          font-size: 16px;
          margin-bottom: 12px;
          color: var(--dark-text, #f5f5f5);
        }
        .footer-brand-logo .accent { color: var(--accent, #e8792c); }
        .footer-brand-desc {
          font-size: 13.5px;
          color: var(--dark-muted, rgba(245,245,245,0.6));
          line-height: 1.6;
          margin: 0 0 16px;
          max-width: 260px;
        }
        .footer-socials {
          display: flex;
          gap: 10px;
        }
        .footer-social-btn {
          width: 34px;
          height: 34px;
          border-radius: 8px;
          background: var(--dark-line, rgba(245,245,245,0.1));
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--dark-text, #f5f5f5);
          transition: background 0.2s ease, color 0.2s ease;
        }
        .footer-social-btn:hover { background: var(--accent, #e8792c); color: var(--dark, #0a0a0a); }

        .footer-col h4 {
          font-size: 14px;
          font-weight: 700;
          margin: 0 0 16px;
          color: var(--dark-text, #f5f5f5);
        }
        .footer-col ul {
          list-style: none;
          margin: 0;
          padding: 0;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .footer-col a,
        .footer-col span.footer-plain {
          font-size: 13.5px;
          color: var(--dark-muted, rgba(245,245,245,0.6));
        }
        .footer-col a:hover { color: var(--dark-text, #f5f5f5); }
        .footer-contact-item {
          display: flex;
          align-items: flex-start;
          gap: 8px;
          font-size: 13.5px;
          color: var(--dark-muted, rgba(245,245,245,0.6));
          overflow-wrap: anywhere; /* email/phone text wraps instead of overflowing */
        }
        .footer-contact-item:hover { color: var(--dark-text, #f5f5f5); }

        .footer-bottom {
          border-top: 1px solid var(--dark-line, rgba(245,245,245,0.12));
          padding: 20px 0;
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 8px;
        }
        .footer-copy {
          font-size: 12.5px;
          color: var(--dark-muted, rgba(245,245,245,0.6));
        }

        /* ===== Mobile ===== */

        @media (max-width: 900px) {
          .footer-main { grid-template-columns: 1fr 1fr; }
        }

        @media (max-width: 700px) {
          .footer-cta { padding: 48px 0 36px; }
          .footer-cta h2 { font-size: 26px; }
          .footer-cta p { font-size: 14px; }
        }

        @media (max-width: 560px) {
          .footer-main { grid-template-columns: 1fr; gap: 36px; }

          .footer-cta-inner { flex-direction: column; align-items: stretch; text-align: left; }

          /* Stack CTA actions full-width so the button and email block both stay legible */
          .footer-cta-actions { flex-direction: column; align-items: stretch; width: 100%; gap: 14px; }
          .footer-talk-btn { width: 100%; padding: 13px 20px; }
          .footer-email { width: 100%; }

          /* Comfortable tap targets for socials on touch screens */
          .footer-social-btn { width: 40px; height: 40px; }

          /* Bottom bar reads better stacked and centered on narrow phones */
          .footer-bottom { flex-direction: column; text-align: center; gap: 6px; padding: 18px 0; }

          /* Explicit side padding so content never sits flush against the screen edge,
             regardless of how much (or little) padding the global .wrap class provides */
          .footer-cta-inner,
          .footer-main,
          .footer-bottom {
            padding-left: 20px;
            padding-right: 20px;
            box-sizing: border-box;
          }
        }

        @media (max-width: 380px) {
          .footer-cta h2 { font-size: 22px; }
          .footer-brand-desc { max-width: 100%; }

          .footer-cta-inner,
          .footer-main,
          .footer-bottom {
            padding-left: 16px;
            padding-right: 16px;
          }
        }
      `}</style>

      {/* CTA */}
      <div className="wrap footer-cta">
        <div className="footer-cta-inner">
          <div>
            <h2>Ready to build something amazing?</h2>
            <p>Let's work together and bring your ideas to life.</p>
          </div>
          <div className="footer-cta-actions">
            <a href="#contact-form" className="footer-talk-btn">
              Let's Talk <Icon name="arrow-right" size={16} />
            </a>
            <div className="footer-email">
              <div className="footer-email-icon">
                <Icon name="mail" size={18} />
              </div>
              <div className="footer-email-text">
                <strong>{CONTACT.email}</strong>
                <span>Drop me an email</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main grid */}
      <div className="wrap footer-main">
        <div>
          <a href="#top" className="footer-brand-logo">
            <Icon name="code" size={15} className="accent" /> {YOUR_FIRST.toUpperCase()}
          </a>
          <p className="footer-brand-desc">
            I build digital products that help businesses grow.
          </p>
          <div className="footer-socials">
            {SOCIALS.map((s) => (
              <a
                key={s.name}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="footer-social-btn"
                aria-label={s.label}
              >
                <Icon name={s.name} size={16} />
              </a>
            ))}
          </div>
        </div>

        <div className="footer-col">
          <h4>Navigation</h4>
          <ul>
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href}>{l.label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <h4>Services</h4>
          <ul>
            {SERVICES.map((s) => (
              <li key={s}>
                <span className="footer-plain">{s}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <h4>Resources</h4>
          <ul>
            {RESOURCES.map((r) => (
              <li key={r.href}>
                <a href={r.href}>{r.label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <h4>Let's Connect</h4>
          <ul>
            <li>
              <a href={`mailto:${CONTACT.email}`} className="footer-contact-item">
                <Icon name="mail" size={15} /> {CONTACT.email}
              </a>
            </li>
            <li>
              <a href={`tel:${CONTACT.phone.replace(/\s+/g, "")}`} className="footer-contact-item">
                <Icon name="phone" size={15} /> {CONTACT.phone}
              </a>
            </li>
            <li>
              <span className="footer-contact-item">
                <Icon name="map-pin" size={15} /> {CONTACT.location}
              </span>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="wrap footer-bottom">
        <span className="footer-copy">
          © {new Date().getFullYear()} {YOUR_FIRST} Honrado. All rights reserved.
        </span>
        <span className="footer-copy">Built with ❤ and ☕</span>
      </div>
    </footer>
  );
}