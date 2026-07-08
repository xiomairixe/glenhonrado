export default function GlobalStyles() {
  return (
    <style>{`
      :root {
        --ink:#111111; --ink-soft:#5b5b5b; --ink-dim:#9a9a9a;
        --paper:#f4f4f2; --paper2:#ffffff; --line:rgba(0,0,0,0.09);
        --dark:#0b0b0b; --dark2:#151515; --dark-line:rgba(255,255,255,0.09);
        --dark-text:#f3f3f1; --dark-muted:#9a9a97;
        --accent:#d8531f;
      }
      .gh-root { font-family: var(--font-sans), system-ui, sans-serif; background: var(--paper); color: var(--ink); overflow-x: hidden; }
      .gh-root * { box-sizing: border-box; }
      .gh-root a { text-decoration: none; color: inherit; }
      .gh-serif { font-family: var(--font-serif), serif; }

      /* shared section shell */
      .wrap { max-width: 1180px; margin: 0 auto; padding: 0 40px; }
      @media (max-width: 480px) { .wrap { padding: 0 20px; } }
      .sec { padding: 84px 0; }
      .sec-dark { background: var(--dark); color: var(--dark-text); }
      .eyebrow { font-size: 11px; font-weight: 700; letter-spacing: 0.16em; text-transform: uppercase; color: var(--accent); margin-bottom: 12px; }
      .sec-title { font-family: var(--font-serif), serif; font-size: clamp(28px,3.4vw,40px); letter-spacing: -0.8px; line-height: 1.14; margin-bottom: 14px; }
      .sec-sub { font-size: 15px; line-height: 1.8; color: var(--ink-soft); max-width: 480px; }
      .sec-dark .sec-sub { color: var(--dark-muted); }
      .sec-head { margin-bottom: 48px; }

      /* shared buttons */
      .btn-solid { display: inline-flex; align-items: center; gap: 9px; background: var(--ink); color: #fff; font-size: 14px; font-weight: 600; padding: 14px 24px; border-radius: 99px; border: none; cursor: pointer; font-family: inherit; transition: opacity 0.18s, transform 0.18s; }
      .btn-solid:hover { opacity: 0.85; transform: translateY(-1px); }
      .btn-outline { display: inline-flex; align-items: center; gap: 9px; background: transparent; color: var(--ink); font-size: 14px; font-weight: 600; padding: 13px 22px; border-radius: 99px; border: 1px solid var(--line); cursor: pointer; font-family: inherit; transition: border-color 0.18s, transform 0.18s; }
      .btn-outline:hover { border-color: var(--accent); transform: translateY(-1px); }
      .sec-dark .btn-outline { border-color: var(--dark-line); color: var(--dark-text); }

      /* shared card */
      .card { background: var(--paper2); border: 1px solid var(--line); border-radius: 18px; }
    `}</style>
  );
}
