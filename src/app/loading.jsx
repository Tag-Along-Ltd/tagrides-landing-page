// Route-level loading state. Styled inline on purpose: it can render before
// the site's CSS arrives, and a theme preloader that depended on that CSS used
// to show a bare "TAGRIDE" in the top-left corner instead. Shows only the
// TagRides mark, centred, gently breathing; follows light/dark and respects
// reduced motion.
const css = `
.tr-loading{position:fixed;inset:0;display:flex;align-items:center;justify-content:center;
  background:#F7FAFA;z-index:9999}
@media (prefers-color-scheme: dark){.tr-loading{background:#0A0A0A}}
.tr-loading svg{width:72px;height:auto;animation:tr-breathe 1.4s ease-in-out infinite}
@keyframes tr-breathe{0%,100%{opacity:.45;transform:scale(.96)}50%{opacity:1;transform:scale(1)}}
@media (prefers-reduced-motion: reduce){.tr-loading svg{animation:none;opacity:.8}}
`;

export default function Loading() {
  return (
    <div className="tr-loading" role="status" aria-label="Loading TagRides">
      <style>{css}</style>
      <svg viewBox="0 0 100 60" fill="none" aria-hidden="true">
        <defs>
          <mask id="tr-loading-cut">
            <rect width="100" height="60" fill="white" />
            <circle cx="65" cy="30" r="22" fill="black" />
          </mask>
        </defs>
        <circle cx="35" cy="30" r="22" stroke="#008080" strokeWidth="6" />
        <g mask="url(#tr-loading-cut)">
          <circle cx="65" cy="30" r="22" stroke="#F59E0B" strokeWidth="6" />
        </g>
        <path d="M 56 17 A 22 22 0 0 1 56 43" stroke="#008080" strokeWidth="6" strokeLinecap="round" />
      </svg>
    </div>
  );
}
