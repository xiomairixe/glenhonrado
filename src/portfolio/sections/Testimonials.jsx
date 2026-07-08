import { TESTIMONIALS } from "../data";
import { Icon } from "../icons";

export default function Testimonials() {
  return (
    <section className="sec sec-dark">
      <style>{`
        .testi-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 22px; }
        @media (max-width: 900px) { .testi-grid { grid-template-columns: 1fr; } }
        .testi-card {
          background: var(--dark2); border: 1px solid var(--dark-line);
          border-radius: 18px; padding: 26px; display: flex; flex-direction: column;
        }
        .testi-stars { display: flex; gap: 3px; color: var(--accent); margin-bottom: 16px; }
        .testi-quote { font-size: 15px; line-height: 1.7; color: var(--dark-text); margin-bottom: 20px; flex: 1; }
        .testi-name { font-size: 14px; font-weight: 700; }
        .testi-role { font-size: 12.5px; color: var(--dark-muted); }
      `}</style>

      <div className="wrap">
        <div className="sec-head">
          <div className="eyebrow">Client Feedback</div>
          <h2 className="sec-title">What people say after working together.</h2>
        </div>

        <div className="testi-grid">
          {TESTIMONIALS.map((t) => (
            <div key={t.name} className="testi-card">
              <div className="testi-stars">
                {[...Array(5)].map((_, i) => <Icon key={i} name="star" size={14} />)}
              </div>
              <p className="testi-quote">"{t.quote}"</p>
              <div>
                <div className="testi-name">{t.name}</div>
                <div className="testi-role">{t.role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
