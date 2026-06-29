// Abstract SVG logos — generics corporate shapes, no real brand names
const LOGOS = [
  // Diamond
  <svg key="1" width="80" height="32" viewBox="0 0 80 32" fill="none">
    <path d="M16 4L28 16L16 28L4 16Z" stroke="white" strokeWidth="1.5" fill="none"/>
    <path d="M28 16H52" stroke="white" strokeWidth="1.5" opacity="0.4"/>
    <path d="M52 10H68V22H52V10Z" stroke="white" strokeWidth="1.5" fill="none" opacity="0.7"/>
  </svg>,
  // Hexagon + text
  <svg key="2" width="96" height="32" viewBox="0 0 96 32" fill="none">
    <path d="M16 5L26 10.5V21.5L16 27L6 21.5V10.5Z" stroke="white" strokeWidth="1.5" fill="none"/>
    <path d="M34 14H64" stroke="white" strokeWidth="2" strokeLinecap="round"/>
    <path d="M34 22H56" stroke="white" strokeWidth="2" strokeLinecap="round" opacity="0.4"/>
  </svg>,
  // Circle + mark
  <svg key="3" width="72" height="32" viewBox="0 0 72 32" fill="none">
    <circle cx="16" cy="16" r="12" stroke="white" strokeWidth="1.5" fill="none"/>
    <path d="M10 16L14 20L22 12" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M36 10H60" stroke="white" strokeWidth="2" strokeLinecap="round"/>
    <path d="M36 16H68" stroke="white" strokeWidth="2" strokeLinecap="round" opacity="0.5"/>
    <path d="M36 22H52" stroke="white" strokeWidth="2" strokeLinecap="round" opacity="0.3"/>
  </svg>,
  // Triangle
  <svg key="4" width="88" height="32" viewBox="0 0 88 32" fill="none">
    <path d="M16 6L28 26H4L16 6Z" stroke="white" strokeWidth="1.5" fill="none"/>
    <circle cx="16" cy="19" r="2" fill="white" opacity="0.6"/>
    <path d="M38 13H76" stroke="white" strokeWidth="2" strokeLinecap="round"/>
    <path d="M38 22H60" stroke="white" strokeWidth="2" strokeLinecap="round" opacity="0.4"/>
  </svg>,
  // Two overlapping squares
  <svg key="5" width="80" height="32" viewBox="0 0 80 32" fill="none">
    <rect x="4" y="8" width="16" height="16" stroke="white" strokeWidth="1.5" fill="none"/>
    <rect x="12" y="8" width="16" height="16" stroke="white" strokeWidth="1.5" fill="none"/>
    <path d="M36 10H68" stroke="white" strokeWidth="2" strokeLinecap="round"/>
    <path d="M36 22H56" stroke="white" strokeWidth="2" strokeLinecap="round" opacity="0.4"/>
  </svg>,
  // Arc logo
  <svg key="6" width="76" height="32" viewBox="0 0 76 32" fill="none">
    <path d="M4 24C4 13.5 8 6 16 6C24 6 28 13.5 28 24" stroke="white" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
    <circle cx="16" cy="6" r="2" fill="#D63F5E"/>
    <path d="M36 12H68" stroke="white" strokeWidth="2" strokeLinecap="round"/>
    <path d="M36 22H56" stroke="white" strokeWidth="2" strokeLinecap="round" opacity="0.4"/>
  </svg>,
];

export default function SocialProofLogos() {
  return (
    <div className="social-proof">
      <p className="social-proof-label">
        Utilisé par des entreprises en Romandie
      </p>
      <div className="social-logos-track">
        {/* Duplicated for seamless loop */}
        {[...LOGOS, ...LOGOS].map((logo, i) => (
          <div key={i} className="social-logo-item">
            {logo}
          </div>
        ))}
      </div>
    </div>
  );
}
