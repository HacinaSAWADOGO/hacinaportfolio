export default function RotatingBadge() {
  return (
    <div
      className="rotating-stamp-badge"
      title="SAWADOGO Hacina Djamilatou — Ingénieure des travaux en Réseaux et Systèmes Informatiques"
    >
      <svg viewBox="0 0 160 160" className="rotating-stamp-svg" aria-hidden="true">
        <defs>
          <path
            id="stampCirclePath"
            d="M 80, 80 m -56, 0 a 56,56 0 1,1 112,0 a 56,56 0 1,1 -112,0"
            fill="none"
          />
        </defs>
        <text className="stamp-text">
          <textPath href="#stampCirclePath" xlinkHref="#stampCirclePath" startOffset="0%">
            ✦ SAWADOGO HACINA DJAMILATOU ✦ RESEAUX &amp; IA
          </textPath>
        </text>
      </svg>
      <div className="stamp-center-icon" aria-hidden="true">
        <span>✦</span>
      </div>
    </div>
  );
}
