/** Flat version of Qubi for small spots where a WebGL canvas would be wasteful. */
export function QubiFace({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <path d="M32 12V6" stroke="#164E33" strokeWidth="3" strokeLinecap="round" />
      <rect x="28" y="1" width="8" height="8" rx="2" fill="#CCFF00" />
      <rect x="2" y="27" width="8" height="18" rx="4" fill="#164E33" />
      <rect x="54" y="27" width="8" height="18" rx="4" fill="#164E33" />
      <rect x="7" y="12" width="50" height="46" rx="15" fill="#F6F3EA" stroke="#164E33" strokeWidth="1.5" />
      <rect x="13" y="20" width="38" height="28" rx="9" fill="#06170F" />
      <g className="qubi-blink" fill="#CCFF00">
        <rect x="21" y="26" width="6" height="11" rx="3" />
        <rect x="37" y="26" width="6" height="11" rx="3" />
      </g>
      <path d="M28 41q4 3.5 8 0" stroke="#CCFF00" strokeWidth="2" fill="none" strokeLinecap="round" />
    </svg>
  );
}
