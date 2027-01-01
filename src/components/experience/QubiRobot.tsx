import './QubiRobot.css';
import type { Mood } from './qubiScript';

/** Qubi, full body. Arms and face change with the mood; the jet fires while the page moves. */
export function QubiRobot({ mood, talking, flying }: { mood: Mood; talking: boolean; flying: boolean }) {
  return (
    <svg className="qr" viewBox="0 0 120 150" data-mood={mood} data-talking={talking} data-flying={flying} aria-hidden="true">
      <ellipse className="qr-shadow" cx="60" cy="144" rx="28" ry="5" />
      <g className="qr-float">
        <g className="qr-jet">
          <path d="M48 118 Q60 150 72 118 Z" fill="#ff6a13" />
          <path d="M53 118 Q60 136 67 118 Z" fill="#ffd23f" />
        </g>
        <g className="qr-arm qr-left">
          <rect x="18" y="84" width="14" height="30" rx="7" fill="#164e33" />
          <circle cx="25" cy="114" r="8" fill="#f4efe6" stroke="#0c3823" strokeWidth="2.5" />
        </g>
        <g className="qr-arm qr-right">
          <rect x="88" y="84" width="14" height="30" rx="7" fill="#164e33" />
          <circle cx="95" cy="114" r="8" fill="#f4efe6" stroke="#0c3823" strokeWidth="2.5" />
        </g>
        <path d="M34 84 H86 V102 Q86 122 60 122 Q34 122 34 102 Z" fill="#f4efe6" stroke="#0c3823" strokeWidth="3" />
        <circle className="qr-core" cx="60" cy="101" r="8" fill="#ccff00" stroke="#0c3823" strokeWidth="2" />
        <g className="qr-head">
          <path d="M60 22 V10" stroke="#0c3823" strokeWidth="4" strokeLinecap="round" />
          <circle className="qr-bulb" cx="60" cy="9" r="6" fill="#ccff00" stroke="#0c3823" strokeWidth="2.5" />
          <rect x="10" y="40" width="12" height="24" rx="6" fill="#e8c48a" stroke="#0c3823" strokeWidth="2.5" />
          <rect x="98" y="40" width="12" height="24" rx="6" fill="#e8c48a" stroke="#0c3823" strokeWidth="2.5" />
          <rect x="17" y="20" width="86" height="66" rx="32" fill="#f4efe6" stroke="#0c3823" strokeWidth="3" />
          <rect x="27" y="31" width="66" height="44" rx="21" fill="#0b1f16" />
          <g className="qr-face">
            <g className="qr-eyes">
              <ellipse cx="46" cy="50" rx="7" ry="9" fill="#ccff00" />
              <ellipse cx="74" cy="50" rx="7" ry="9" fill="#ccff00" />
              <circle cx="48.5" cy="46" r="2.5" fill="#fff" />
              <circle cx="76.5" cy="46" r="2.5" fill="#fff" />
            </g>
            <path className="qr-happy" d="M39 53 q7 -11 14 0 M67 53 q7 -11 14 0" fill="none" stroke="#ccff00" strokeWidth="4.5" strokeLinecap="round" />
            <path className="qr-smile" d="M52 63 q8 7 16 0" fill="none" stroke="#ccff00" strokeWidth="3.5" strokeLinecap="round" />
            <ellipse className="qr-mouth" cx="60" cy="66" rx="6" ry="5" fill="#ccff00" />
          </g>
        </g>
      </g>
    </svg>
  );
}
