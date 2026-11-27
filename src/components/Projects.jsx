import { useState } from "react";
import Section from "./Section";

export function ProductIcon({ type }) {
  const paths = {
    drawing: (
      <>
        <path d="m8 6 18 18-6 3L5 12Z" />
        <path d="m23 5 4 4L10 26l-6 2 2-6Z" />
      </>
    ),
    notes: (
      <>
        <rect x="6" y="5" width="20" height="22" rx="5" />
        <path d="M12 11v10m8-10v10" />
      </>
    ),
    recto: (
      <>
        <path d="M9 4h10l6 6v18H9Z" />
        <path d="M19 4v6h6M13 16h8M13 21h6" />
      </>
    ),
    physio: (
      <>
        <circle cx="19" cy="6" r="3" />
        <path d="m10 28 5-9 5 3 1 6M15 19l2-7 6 3 4-2M17 12l-6 2-3 5" />
      </>
    ),
  };
  return (
    <span className={`product-icon icon-${type}`} aria-hidden="true">
      <svg
        viewBox="0 0 32 32"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {paths[type]}
      </svg>
    </span>
  );
}

function WindowBar({ children, right }) {
  return (
    <div className="window-bar">
      <span className="window-dots" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
      <span className="window-url">{children}</span>
      <span className="window-bar-right">{right}</span>
    </div>
  );
}

function DrawingPreview() {
  const [color, setColor] = useState("#a4dfb7");
  const swatches = [
    ["#a4dfb7", "green"],
    ["#f6c69d", "peach"],
    ["#b9b0e9", "purple"],
  ];
  return (
    <div className="drawing-preview product-preview">
      <WindowBar right="↗">hellodrawing.com</WindowBar>
      <div className="drawing-board">
        <div className="drawing-toolbar" aria-hidden="true">
          <span>↖</span>
          <span>▢</span>
          <span>○</span>
          <span>↗</span>
          <span>T</span>
          <span className="tool-selected">✎</span>
        </div>
        <svg
          className="drawing-art"
          viewBox="0 0 600 320"
          role="img"
          aria-label="A hand-drawn idea map: what if, make it, ship it"
        >
          <defs>
            <marker id="arrow" markerWidth="10" markerHeight="10" refX="6" refY="3" orient="auto">
              <path d="m0 0 6 3-6 3" fill="none" stroke="#656b61" strokeWidth="1.5" />
            </marker>
          </defs>
          <g fill="none" stroke="#656b61" strokeWidth="1.5" markerEnd="url(#arrow)">
            <path className="draw-path" d="M196 160c35-12 42-10 70-2" />
            <path className="draw-path" d="M389 160c30-12 39-8 63 3" />
          </g>
          <g stroke="#494f47" strokeWidth="1.6">
            <rect x="52" y="117" width="139" height="89" rx="14" fill="#f9edc3" transform="rotate(-6 120 160)" />
            <rect x="263" y="111" width="124" height="100" rx="45" fill={color} style={{ transition: "fill .4s" }} />
            <rect x="454" y="121" width="108" height="82" rx="12" fill="#d9d2f2" transform="rotate(5 508 160)" />
          </g>
          <g fill="#38453a" textAnchor="middle" fontFamily="Georgia, serif" fontSize="23" fontStyle="italic">
            <text x="121" y="156">what if…</text>
            <text x="325" y="169">make it.</text>
            <text x="508" y="171">ship it ↗</text>
          </g>
          <g fill="#77786a" textAnchor="middle" fontFamily="Georgia, serif" fontSize="14" fontStyle="italic">
            <text x="124" y="235">a little curiosity</text>
            <text x="329" y="246">a rough first sketch</text>
            <text x="504" y="234">something real</text>
            <text x="310" y="63" fontSize="23" fill="#515447">Big ideas start here.</text>
          </g>
          <path className="draw-path" d="M237 73q83 11 161-4" stroke="#afbe9c" strokeWidth="2" fill="none" />
        </svg>
        <div className="preview-bottom">
          <div className="color-picker">
            {swatches.map(([c, name]) => (
              <button
                key={c}
                aria-label={`Use ${name} in sketch`}
                aria-pressed={color === c}
                style={{ background: c }}
                onClick={() => setColor(c)}
              />
            ))}
          </div>
          <span>TAP A COLOR · ONE CANVAS, ENDLESS IDEAS</span>
        </div>
      </div>
    </div>
  );
}

function NotesPreview() {
  const [text, setText] = useState(
    "A small idea can go a long way.\nLet’s build something together.",
  );
  return (
    <div className="notes-preview product-preview">
      <WindowBar
        right={
          <>
            <span className="pulse-dot" /> 2 here
          </>
        }
      >
        realtimenote.com/room/hello
      </WindowBar>
      <div className="notes-workspace">
        <div className="note-mini-label">
          <span className="note-avatar">M</span> YOUR SIDE
          <span className="live-label">TRY TYPING</span>
        </div>
        <textarea
          aria-label="Type here to see the live sync demo"
          value={text}
          maxLength={150}
          onChange={(event) => setText(event.target.value)}
          spellCheck={false}
        />
        <div className="note-sync">
          <span />
          SYNCING LIVE
          <span />
        </div>
        <div className="note-mini-label">
          <span className="note-avatar friend">Y</span> THEIR SIDE
          <span className="synced">✓ In sync</span>
        </div>
        <div className="mirrored-note" aria-live="polite">
          {text || "Your words will appear here…"}
          <span className="note-cursor" />
        </div>
      </div>
    </div>
  );
}

/** A real screenshot of a product's homepage inside a browser frame. */
function screenshotPreview({ domain, url, src, alt, right }) {
  return function ScreenshotPreview() {
    return (
      <div className="screenshot-preview product-preview">
        <WindowBar right={right}>{domain}</WindowBar>
        <a href={url} target="_blank" rel="noreferrer" tabIndex={-1}>
          <img src={src} alt={alt} width="1600" height="1000" loading="lazy" decoding="async" />
        </a>
      </div>
    );
  };
}

const RectoPreview = screenshotPreview({
  domain: "rectocv.live",
  url: "https://rectocv.live/",
  src: "/products/rectocv.webp",
  alt: "Recto homepage: The resume builder that never sees your data, above the live resume editor",
  right: "A4 · PDF",
});

const PhysioPreview = screenshotPreview({
  domain: "physiowithmonica.online",
  url: "https://physiowithmonica.online/",
  src: "/products/physiowithmonica.webp",
  alt: "Physio with Monica homepage: Recovery, one movement at a time, with an illustrated Box Landing exercise card",
  right: "EN / हिंदी",
});

const products = [
  {
    id: "recto",
    type: "recto",
    name: "Recto",
    headline: (
      <>
        A resume builder that
        <br />
        <em>never sees your data.</em>
      </>
    ),
    description:
      "Pick one of six hand-set templates, write in a live-preview editor, and export a print-ready A4 PDF. No account, no watermark, no upload. Everything stays in your browser and works offline. Built with Nitin Kumar.",
    features: ["6 templates", "ATS-safe Classic", "Offline-ready", "Free & open source"],
    url: "https://rectocv.live/",
    cta: "Build your resume",
    domain: "rectocv.live",
    Preview: RectoPreview,
  },
  {
    id: "physio-with-monica",
    type: "physio",
    name: "Physio with Monica",
    headline: (
      <>
        Recovery,
        <br />
        <em>one movement at a time.</em>
      </>
    ),
    description:
      "Free illustrated home-exercise guides by physiotherapist Monica Singh, written for patients and the families who help them, in English and हिंदी. Six guides, from knee replacement to tennis elbow, with clear safety gates and voice-guided sessions.",
    features: ["6 guides · 78 exercises", "English + हिंदी", "Voice-guided", "Printable PDFs"],
    url: "https://physiowithmonica.online/",
    cta: "Start a guide",
    domain: "physiowithmonica.online",
    Preview: PhysioPreview,
  },
  {
    id: "hello-drawing",
    type: "drawing",
    name: "Hello Drawing",
    headline: (
      <>
        Less setup.
        <br />
        More <em>scribbling.</em>
      </>
    ),
    description:
      "A blank canvas for your next big idea. Sketch, draw, and think visually in a free online whiteboard that gets out of your way.",
    features: ["No sign-up", "Saved in your browser", "Infinite canvas"],
    url: "https://hellodrawing.com/",
    cta: "Make your first mark",
    domain: "hellodrawing.com",
    Preview: DrawingPreview,
  },
  {
    id: "realtime-note",
    type: "notes",
    name: "RealTimeNote",
    headline: (
      <>
        Your words.
        <br />
        <em>Same page.</em>
      </>
    ),
    description:
      "Paste text, share a link, and see it together instantly. A simple live room for notes and snippets, across devices and across the world.",
    features: ["Live text sharing", "No accounts", "Timed rooms"],
    url: "https://realtimenote.com/",
    cta: "Open a live room",
    domain: "realtimenote.com",
    Preview: NotesPreview,
  },
];

export { products };

export default function Projects() {
  return (
    <Section id="work" title="Products" aside={`${products.length} products · all live`}>
      <div className="project-list">
        {products.map(({ Preview, ...product }) => (
          <article className={`project project-${product.type}`} key={product.id} id={product.id}>
            <div className="project-visual">
              <Preview />
            </div>
            <div className="project-information">
              <div className="product-name">
                <ProductIcon type={product.type} />
                <h3>{product.name}</h3>
                <span className="live-badge">
                  <span className="live-dot" /> Live
                </span>
              </div>
              <p className="project-headline">{product.headline}</p>
              <p className="project-description">{product.description}</p>
              <ul className="chip-list">
                {product.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
              <div className="project-links">
                <a className="btn btn-dark btn-sm" href={product.url} target="_blank" rel="noreferrer">
                  {product.cta} ↗
                </a>
                <span className="project-domain">{product.domain}</span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
