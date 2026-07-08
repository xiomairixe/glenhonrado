import { Link } from "react-router-dom";

const GALLERY_SLOTS = [
  { id: 1, src: null, label: "Photo 1" },
  { id: 2, src: null, label: "Photo 2" },
  { id: 3, src: null, label: "Photo 3" },
  { id: 4, src: null, label: "Photo 4" },
];

const STORY_PARAGRAPHS = [
  "I'm Glen Honrado, a newly graduated BS Information Technology student from Bestlink College of the Philippines. I've spent the last four years learning — not just in classrooms, but by building real things for real people.",
  "My path started with simple curiosity about how websites work. That curiosity grew into a full-stack skill set spanning React, Laravel, Node.js, Vue, and Docker — technologies I chose because they're what the real world demands, not just what the curriculum covered.",
  "During my internship at VRTSystems Technologies Corp., I shipped a production attendance system that integrated physical hardware — Raspberry Pi with RFID and fingerprint sensors — into a polished web interface. That experience taught me how software lives in the real world, where requirements change and the user experience actually matters.",
  "Now I'm focused on growing into cybersecurity — specifically web application security, cloud infrastructure hardening, and network analysis. I believe the best security engineers are those who first understand how systems are built.",
];

const INFO_CARDS = [
  { icon: "🎓", label: "Degree", value: "BS Information Technology — Bestlink College of the Philippines (2022–2026)", big: true },
  { icon: "📍", label: "Location", value: "Caloocan, NCR · Remote-friendly · Open to relocation" },
  { icon: "💼", label: "Seeking", value: "Full-time roles & freelance projects in web dev or cybersecurity" },
  { icon: "🔐", label: "Growing Into", value: "Web app security, cloud infra hardening, network analysis" },
  { icon: "⚡", label: "Availability", value: "Immediately available · Can start ASAP", big: true },
];

const VALUES = [
  { num: "01", icon: "🚢", title: "Ship it.", desc: "Working software in users' hands matters more than endless planning. I bias toward action." },
  { num: "02", icon: "🔍", title: "Understand it deeply.", desc: "I don't copy-paste until something works. I need to know why it works." },
  { num: "03", icon: "🛡️", title: "Secure it properly.", desc: "Security isn't an afterthought. It's the reason I'm moving toward cybersecurity." },
  { num: "04", icon: "🤝", title: "Work with people.", desc: "The best code is written in teams. I communicate clearly and document my decisions." },
  { num: "05", icon: "📚", title: "Keep learning.", desc: "Technology evolves constantly. I've built 7 different tech stacks in 4 years — on purpose." },
  { num: "06", icon: "🎯", title: "Build with purpose.", desc: "Every system I've built solved a real problem for real users. That's what drives me." },
];

export default function AboutPage() {
  return (
    <section className="about-page">
      <style>{`
        .about-page {
          position: relative;
          min-height: 100vh;
          background: #0c0c0c;
          color: #f5f5f5;
          padding: 130px clamp(24px, 6vw, 80px) 140px;
          box-sizing: border-box;
          overflow: hidden;
        }
        .about-page::before {
          content: "";
          position: absolute;
          top: -220px;
          left: -180px;
          width: 620px;
          height: 620px;
          background: radial-gradient(circle, rgba(232,121,44,0.10) 0%, transparent 70%);
          pointer-events: none;
          z-index: 0;
        }
        .about-page::after {
          content: "";
          position: absolute;
          bottom: -260px;
          right: -200px;
          width: 560px;
          height: 560px;
          background: radial-gradient(circle, rgba(232,121,44,0.06) 0%, transparent 70%);
          pointer-events: none;
          z-index: 0;
        }

        .page-inner {
          position: relative;
          z-index: 1;
          max-width: 1100px;
          margin: 0 auto;
        }

        /* ---- Header ---- */
        .back-link {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: 13px;
          font-weight: 600;
          color: rgba(245, 245, 245, 0.5);
          text-decoration: none;
          margin-bottom: 40px;
          transition: color 0.2s ease, gap 0.2s ease;
        }
        .back-link:hover {
          color: #f5a56a;
          gap: 12px;
        }
        .back-link svg { width: 14px; height: 14px; }

        /* ---- Gallery ---- */
        .gallery-block {
          padding-bottom: 88px;
          border-bottom: 1px solid rgba(245, 245, 245, 0.1);
          margin-bottom: 88px;
        }
        .gallery-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 14px;
        }
        @media (max-width: 780px) {
          .gallery-grid { grid-template-columns: 1fr 1fr; }
        }
        .gallery-slot {
          position: relative;
          aspect-ratio: 3 / 4;
          border-radius: 16px;
          border: 1.5px dashed rgba(245, 245, 245, 0.16);
          background: rgba(245, 245, 245, 0.02);
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          transition: border-color 0.2s ease, background 0.2s ease;
        }
        .gallery-slot:hover {
          border-color: rgba(232, 121, 44, 0.5);
          background: rgba(232, 121, 44, 0.04);
        }
        .gallery-slot img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }
        .gallery-slot-placeholder {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
          color: rgba(245, 245, 245, 0.28);
        }
        .gallery-slot-placeholder svg { width: 26px; height: 26px; }
        .gallery-slot-placeholder span {
          font-size: 10.5px;
          font-weight: 600;
          letter-spacing: 0.04em;
        }

        .page-header {
          max-width: 720px;
          margin-bottom: 96px;
        }
        .page-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: rgba(245, 245, 245, 0.55);
          margin-bottom: 24px;
        }
        .page-eyebrow::before {
          content: "";
          width: 22px;
          height: 1.5px;
          background: #e8792c;
          display: inline-block;
        }
        .page-title {
          font-family: "Inter", "Manrope", -apple-system, sans-serif;
          font-weight: 800;
          font-size: clamp(36px, 5vw, 58px);
          line-height: 1.08;
          letter-spacing: -1.6px;
          color: #fff;
          margin-bottom: 22px;
        }
        .page-title span {
          color: rgba(245, 245, 245, 0.38);
          font-style: italic;
        }
        .page-sub {
          font-size: 15.5px;
          line-height: 1.85;
          color: rgba(245, 245, 245, 0.58);
          max-width: 520px;
        }

        /* ---- Story: numbered rail + pull quote ---- */
        .story-block {
          display: grid;
          grid-template-columns: 56px 1fr;
          gap: 0 40px;
          padding-bottom: 88px;
          border-bottom: 1px solid rgba(245, 245, 245, 0.1);
          margin-bottom: 88px;
        }
        @media (max-width: 780px) {
          .story-block { grid-template-columns: 36px 1fr; gap: 0 20px; }
        }

        .story-rail { position: relative; }
        .story-rail::before {
          content: "";
          position: absolute;
          top: 6px;
          bottom: 6px;
          left: 17px;
          width: 1px;
          background: rgba(245, 245, 245, 0.12);
        }
        @media (max-width: 780px) {
          .story-rail::before { left: 12px; }
        }

        .story-narrative { display: flex; flex-direction: column; max-width: 640px; }

        .story-para-block { position: relative; padding-bottom: 40px; }
        .story-para-num {
          position: relative;
          z-index: 1;
          width: 36px;
          height: 36px;
          margin-bottom: 14px;
          border-radius: 10px;
          border: 1px solid rgba(245, 245, 245, 0.14);
          background: #0c0c0c;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 11px;
          font-weight: 700;
          color: rgba(245, 245, 245, 0.4);
        }
        @media (max-width: 780px) {
          .story-para-num { width: 28px; height: 28px; font-size: 9.5px; margin-bottom: 10px; }
        }
        .story-para-text {
          font-size: 15px;
          line-height: 1.85;
          color: rgba(245, 245, 245, 0.6);
        }

        .story-quote-block {
          padding: 4px 0 4px 22px;
          border-left: 2px solid #e8792c;
          margin-bottom: 40px;
        }
        .story-quote-text {
          font-size: 22px;
          line-height: 1.5;
          font-weight: 600;
          letter-spacing: -0.4px;
          color: #fff;
        }

        /* ---- Snapshot: bento grid ---- */
        .section-label {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: rgba(245, 245, 245, 0.4);
          margin-bottom: 32px;
        }
        .section-label::before {
          content: "";
          width: 22px;
          height: 1.5px;
          background: #e8792c;
          display: inline-block;
        }

        .snapshot-block {
          padding-bottom: 88px;
          border-bottom: 1px solid rgba(245, 245, 245, 0.1);
          margin-bottom: 88px;
        }
        .snapshot-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 14px;
        }
        @media (max-width: 780px) {
          .snapshot-grid { grid-template-columns: 1fr 1fr; }
        }
        @media (max-width: 520px) {
          .snapshot-grid { grid-template-columns: 1fr; }
        }
        .snap-card {
          border: 1px solid rgba(245, 245, 245, 0.1);
          border-radius: 16px;
          padding: 22px;
          transition: border-color 0.2s ease, background 0.2s ease, transform 0.2s ease;
        }
        .snap-card:hover {
          border-color: #e8792c;
          background: rgba(232, 121, 44, 0.06);
          transform: translateY(-2px);
        }
        .snap-card.big { grid-column: span 2; }
        @media (max-width: 520px) {
          .snap-card.big { grid-column: span 1; }
        }
        .snap-icon {
          font-size: 17px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 36px;
          height: 36px;
          border-radius: 10px;
          background: rgba(245, 245, 245, 0.04);
          margin-bottom: 16px;
        }
        .snap-label {
          font-size: 10.5px;
          font-weight: 700;
          letter-spacing: 0.09em;
          text-transform: uppercase;
          color: rgba(245, 245, 245, 0.4);
          margin-bottom: 8px;
        }
        .snap-value {
          font-size: 13.5px;
          line-height: 1.6;
          color: rgba(245, 245, 245, 0.88);
        }

        /* ---- Values ---- */
        .values-list { display: flex; flex-direction: column; }
        .value-row {
          display: grid;
          grid-template-columns: 64px 40px 1fr;
          align-items: baseline;
          gap: 22px;
          padding: 24px 14px;
          margin: 0 -14px;
          border-top: 1px solid rgba(245, 245, 245, 0.08);
          border-radius: 12px;
          transition: padding-left 0.25s ease, background 0.25s ease;
        }
        .value-row:first-child { border-top: none; }
        .value-row:hover {
          padding-left: 20px;
          background: rgba(245, 245, 245, 0.03);
        }
        @media (max-width: 640px) {
          .value-row { grid-template-columns: 36px 28px 1fr; gap: 12px; padding: 20px 8px; margin: 0 -8px; }
        }
        .value-num { font-size: 12px; font-weight: 700; color: rgba(245, 245, 245, 0.35); letter-spacing: 0.05em; }
        .value-emoji { font-size: 19px; }
        .value-row-title { font-size: 15.5px; font-weight: 700; color: #fff; margin-bottom: 5px; letter-spacing: -0.2px; }
        .value-row-desc { font-size: 13px; line-height: 1.65; color: rgba(245, 245, 245, 0.5); max-width: 480px; }
      `}</style>

      <div className="page-inner">
        <Link to="/" className="back-link">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="19" y1="12" x2="5" y2="12" />
            <polyline points="12 19 5 12 12 5" />
          </svg>
          Back to home
        </Link>

        <div className="page-header">
          <div className="page-eyebrow">About Me</div>
          <h1 className="page-title">
            The developer <span>behind</span> the work.
          </h1>
          <p className="page-sub">
            A newly graduated BS Information Technology student who learns by
            shipping — not just studying. Here's the story so far.
          </p>
        </div>

        {/* Gallery — swap `src: null` for an actual image path per slot */}
        <div className="gallery-block">
          <div className="section-label">Gallery</div>
          <div className="gallery-grid">
            {GALLERY_SLOTS.map((slot) =>
              slot.src ? (
                <div className="gallery-slot" key={slot.id}>
                  <img src={slot.src} alt={slot.label} />
                </div>
              ) : (
                <div className="gallery-slot" key={slot.id}>
                  <div className="gallery-slot-placeholder">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                      <rect x="3" y="3" width="18" height="18" rx="2" />
                      <circle cx="9" cy="9" r="1.8" />
                      <path d="M21 15l-5-5-11 11" />
                    </svg>
                    <span>{slot.label}</span>
                  </div>
                </div>
              )
            )}
          </div>
        </div>

        {/* Story */}
        <div className="story-block">
          <div className="story-rail" />
          <div className="story-narrative">
            {STORY_PARAGRAPHS.slice(0, 2).map((p, i) => (
              <div className="story-para-block" key={i}>
                <div className="story-para-num">{String(i + 1).padStart(2, "0")}</div>
                <p className="story-para-text">{p}</p>
              </div>
            ))}

            <div className="story-quote-block">
              <p className="story-quote-text">
                "I don't just write code — I build systems that actually get
                used. That's the part that matters to me."
              </p>
            </div>

            {STORY_PARAGRAPHS.slice(2).map((p, i) => (
              <div className="story-para-block" key={i + 2}>
                <div className="story-para-num">{String(i + 3).padStart(2, "0")}</div>
                <p className="story-para-text">{p}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Snapshot */}
        <div className="snapshot-block">
          <div className="section-label">Snapshot</div>
          <div className="snapshot-grid">
            {INFO_CARDS.map((c) => (
              <div key={c.label} className={`snap-card ${c.big ? "big" : ""}`}>
                <span className="snap-icon">{c.icon}</span>
                <div className="snap-label">{c.label}</div>
                <div className="snap-value">{c.value}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Values */}
        <div>
          <div className="section-label">What I Value</div>
          <div className="values-list">
            {VALUES.map((v) => (
              <div className="value-row" key={v.num}>
                <span className="value-num">{v.num}</span>
                <span className="value-emoji">{v.icon}</span>
                <div>
                  <div className="value-row-title">{v.title}</div>
                  <div className="value-row-desc">{v.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}