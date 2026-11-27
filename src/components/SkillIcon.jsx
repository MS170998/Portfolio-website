import { brandIcons } from "../data/brandIcons";

// Generic line icons for skills that have no brand mark.
const LINE_ICONS = {
  api: <path d="M8 6 2 12l6 6M16 6l6 6-6 6M14 4l-4 16" />,
  layers: <path d="m12 3 9 5-9 5-9-5 9-5ZM3 13l9 5 9-5M3 17.5l9 5 9-5" />,
  cloud: <path d="M7 18a5 5 0 1 1 1-9.9A6 6 0 0 1 19.5 10 4 4 0 0 1 18 18H7Z" />,
  pipeline: (
    <>
      <circle cx="5" cy="12" r="2.5" />
      <circle cx="19" cy="12" r="2.5" />
      <path d="M7.5 12h9M12 5v14" />
    </>
  ),
  rocket: (
    <path d="M5 15c-1.5 1.3-2 5-2 5s3.7-.5 5-2m4-3-3-3a22 22 0 0 1 2-4A12.9 12.9 0 0 1 22 2c0 2.7-.8 7.5-6 11a22 22 0 0 1-4 2ZM9 12H4s.6-3 2-4c1.6-1.1 5 0 5 0m1 7v5s3-.6 4-2c1.1-1.6 0-5 0-5" />
  ),
  book: <path d="M4 19.5V5a2 2 0 0 1 2-2h14v15H6.5A2.5 2.5 0 0 0 4 20.5 2.5 2.5 0 0 0 6.5 23H20M8 7h8M8 11h6" />,
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </>
  ),
  database: (
    <>
      <ellipse cx="12" cy="5" rx="8" ry="3" />
      <path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" />
    </>
  ),
  activity: <path d="M22 12h-4l-3 9L9 3l-3 9H2" />,
  wrench: <path d="M14.7 6.3a4 4 0 0 0 5 5L21 13a7 7 0 0 1-8.6 1.5L6 21a2.1 2.1 0 0 1-3-3l6.5-6.4A7 7 0 0 1 11 3l1.7 1.3a4 4 0 0 0 2 2Z" />,
  target: (
    <>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="12" cy="12" r="1" />
    </>
  ),
};

// IBM asked Simple Icons to remove its logos, so watsonx gets an original
// IBM-blue badge here rather than a copy of IBM's artwork.
function WatsonxBadge() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
      <defs>
        <linearGradient id="wx-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#0f62fe" />
          <stop offset="1" stopColor="#8a3ffc" />
        </linearGradient>
      </defs>
      <rect x="1" y="1" width="22" height="22" rx="6" fill="url(#wx-grad)" />
      <text x="12" y="16" textAnchor="middle" fontFamily="Geist, system-ui, sans-serif" fontSize="10.5" fontWeight="700" fill="#fff">
        wx
      </text>
    </svg>
  );
}

export default function SkillIcon({ name }) {
  if (name === "watsonx") return <WatsonxBadge />;
  const brand = brandIcons[name];
  if (brand) {
    return (
      <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" className={brand.dark ? "brand-dark" : undefined}>
        <path d={brand.d} fill={brand.dark ? "currentColor" : brand.hex} />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 24 24"
      width="16"
      height="16"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="line-icon"
    >
      {LINE_ICONS[name]}
    </svg>
  );
}
