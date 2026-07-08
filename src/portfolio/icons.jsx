const PATHS = {
  arrow: "M5 12h14M13 6l6 6-6 6",
  play: "M6 4l14 8-14 8V4z",
  menu: "M3 6h18M3 12h18M3 18h18",
  close: "M6 6l12 12M18 6L6 18",
  mail: "M4 4h16v16H4V4zm0 0l8 8 8-8",
  external: "M7 17L17 7M7 7h10v10",
  check: "M5 12l5 5L20 7",
  star: "M12 2l2.9 6.6 7.1.6-5.4 4.7 1.7 7L12 17.3 5.7 20.9l1.7-7L2 9.2l7.1-.6L12 2z",
  quote: "M7 17c-2 0-3-1.5-3-3.5C4 9 6.5 6 10 5l1 2c-2 1-3.3 2.7-3.5 4.5.3-.1.7-.1 1-.1 1.7 0 3 1.3 3 3s-1.3 3-3 3-3-1.5-1.5-.4zm10 0c-2 0-3-1.5-3-3.5 0-4.5 2.5-7.5 6-8.5l1 2c-2 1-3.3 2.7-3.5 4.5.3-.1.7-.1 1-.1 1.7 0 3 1.3 3 3s-1.3 3-3 3-3-1.5-1.5-.4z",
  code: "M9 8l-4 4 4 4M15 8l4 4-4 4",
  location: "M12 21s7-6.5 7-11.5A7 7 0 0 0 5 9.5C5 14.5 12 21 12 21zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
};

export function Icon({ name, size = 18, strokeWidth = 2, className = "" }) {
  const d = PATHS[name];
  if (!d) return null;

  if (name === "star") {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="currentColor"
        className={className}
      >
        <path d={d} />
      </svg>
    );
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d={d} />
    </svg>
  );
}
