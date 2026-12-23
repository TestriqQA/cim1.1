/**
 * Flat drawings for the four "What We Build" blocks: a website, an app, a
 * store and a dashboard. Decoration only, so they are hidden from readers.
 */
const FRAME = "block h-auto w-full";

function Website() {
  return (
    <svg viewBox="0 0 560 250" aria-hidden="true" className={FRAME}>
      <path d="M50 42a14 14 0 0 1 14-14h432a14 14 0 0 1 14 14v208H50z" fill="#111827" />
      <circle cx="74" cy="49" r="6" fill="#fab900" />
      <circle cx="94" cy="49" r="6" fill="#cbb2ee" />
      <circle cx="114" cy="49" r="6" fill="#ffffff" />
      <rect x="146" y="41" width="230" height="16" rx="8" fill="#374151" />
      <path d="M62 70h436v180H62z" fill="#ffffff" />
      <rect x="86" y="96" width="166" height="20" rx="3" fill="#4b277a" />
      <rect x="86" y="124" width="124" height="20" rx="3" fill="#4b277a" />
      <rect x="86" y="160" width="178" height="8" rx="4" fill="#cbb2ee" />
      <rect x="86" y="176" width="150" height="8" rx="4" fill="#cbb2ee" />
      <rect x="86" y="200" width="92" height="28" rx="5" fill="#fab900" />
      <rect x="300" y="96" width="174" height="132" rx="8" fill="#97288e" />
      <circle cx="432" cy="132" r="17" fill="#fab900" />
      <path d="M300 220v-28l44-46 40 42 26-26 64 58a8 8 0 0 1-8 8H308a8 8 0 0 1-8-8z" fill="#ffffff" />
    </svg>
  );
}

function MobileApp() {
  return (
    <svg viewBox="0 0 560 250" aria-hidden="true" className={FRAME}>
      <path d="M130 48a24 24 0 0 1 24-24h96a24 24 0 0 1 24 24v202H130z" fill="#17121f" />
      <path d="M140 50a16 16 0 0 1 16-16h92a16 16 0 0 1 16 16v200H140z" fill="#ffffff" />
      <rect x="184" y="42" width="36" height="7" rx="3.5" fill="#17121f" />
      <circle cx="202" cy="112" r="35" fill="none" stroke="#efeaf5" strokeWidth="14" />
      <circle cx="202" cy="112" r="35" fill="none" stroke="#97288e" strokeWidth="14" strokeLinecap="round" strokeDasharray="154 220" transform="rotate(-90 202 112)" />
      <rect x="156" y="172" width="92" height="12" rx="6" fill="#4b277a" />
      <rect x="156" y="194" width="66" height="9" rx="4.5" fill="#cbb2ee" />
      <rect x="156" y="218" width="92" height="40" rx="8" fill="#fab900" />
      <path d="M300 94a24 24 0 0 1 24-24h96a24 24 0 0 1 24 24v156H300z" fill="#17121f" />
      <path d="M310 96a16 16 0 0 1 16-16h92a16 16 0 0 1 16 16v154H310z" fill="#fab900" />
      <rect x="354" y="88" width="36" height="7" rx="3.5" fill="#17121f" />
      <rect x="326" y="114" width="70" height="13" rx="3" fill="#17121f" />
      {[142, 180, 218].map((y) => (
        <g key={y}>
          <rect x="326" y={y} width="92" height="30" rx="6" fill="#ffffff" />
          <circle cx="342" cy={y + 15} r="8" fill="#4b277a" />
          <rect x="357" y={y + 11} width="48" height="8" rx="4" fill="#cbb2ee" />
        </g>
      ))}
    </svg>
  );
}

function Store() {
  const card = (x: number, ground: string, product: React.ReactNode) => (
    <g key={x}>
      <rect x={x} y="34" width="140" height="182" rx="12" fill="#ffffff" />
      <rect x={x + 10} y="44" width="120" height="104" rx="7" fill={ground} />
      <g transform={`translate(${x + 70} 96)`}>{product}</g>
      <rect x={x + 12} y="162" width="84" height="9" rx="4.5" fill="#cbb2ee" />
      <rect x={x + 12} y="182" width="52" height="18" rx="4" fill="#4b277a" />
    </g>
  );
  return (
    <svg viewBox="0 0 560 250" aria-hidden="true" className={FRAME}>
      {card(48, "#4b277a", <path d="M-16-34-40-20l9 18 9-4v40h44V-6l9 4 9-18-24-14c-3 8-29 8-32 0z" fill="#fab900" />)}
      {card(210, "#fab900", <path d="M-14-14v-6a14 14 0 0 1 28 0v6h17l6 50h-74l6-50zm7 0H7v-6a7 7 0 0 0-14 0z" fill="#4b277a" />)}
      {card(372, "#17121f", <path d="M-30-26h46v12h8a16 16 0 0 1 0 32h-9a22 22 0 0 1-22 16h-5a18 18 0 0 1-18-18zm46 22v12h7a6 6 0 0 0 0-12z" fill="#ffffff" />)}
      <circle cx="350" cy="216" r="25" fill="#17121f" />
      <path d="M339 216h22M350 205v22" stroke="#fab900" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}

function Dashboard() {
  return (
    <svg viewBox="0 0 560 250" aria-hidden="true" className={FRAME}>
      <path d="M50 42a14 14 0 0 1 14-14h432a14 14 0 0 1 14 14v208H50z" fill="#ffffff" />
      <path d="M50 42a14 14 0 0 1 14-14h70v222H50z" fill="#6b41a3" />
      <circle cx="92" cy="58" r="13" fill="#fab900" />
      {[92, 118, 144, 170, 196].map((y, i) => (
        <rect key={y} x="68" y={y} width="48" height="10" rx="5" fill={i === 1 ? "#fab900" : "#cbb2ee"} />
      ))}
      {[158, 272, 386].map((x, i) => (
        <g key={x}>
          <rect x={x} y="50" width="100" height="48" rx="7" fill="#efeaf5" />
          <rect x={x + 12} y="62" width="38" height="12" rx="3" fill={["#4b277a", "#97288e", "#17121f"][i]} />
          <rect x={x + 12} y="81" width="62" height="6" rx="3" fill="#cbb2ee" />
        </g>
      ))}
      {[34, 58, 46, 78, 64, 96, 112].map((h, i) => (
        <rect key={i} x={162 + i * 29} y={250 - h} width="19" height={h} fill={i === 6 ? "#fab900" : "#4b277a"} />
      ))}
      {[122, 150, 178, 206].map((y, i) => (
        <g key={y}>
          <circle cx="393" cy={y + 6} r="7" fill={i % 2 ? "#97288e" : "#6b41a3"} />
          <rect x="408" y={y} width={[78, 62, 72, 54][i]} height="11" rx="5.5" fill="#dcdce5" />
        </g>
      ))}
    </svg>
  );
}

export const SERVICE_ART = { website: Website, app: MobileApp, store: Store, dashboard: Dashboard };
