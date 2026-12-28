// Original drawing. Change the colours in globals.css (.truck …) or replace it with your own photo.
export function Truck({ label }: { label: string }) {
  const wheel = (x: number, y: number, r: number) => (
    <g key={x}><circle cx={x} cy={y} r={r} className="ink" /><circle cx={x} cy={y} r={r * 0.58} className="hub" /><circle cx={x} cy={y} r={r * 0.2} className="ink" /></g>
  );
  return (
    <svg className="truck" viewBox="0 0 760 330" role="img" aria-label={label}>
      <g className="beacon"><path d="M150 88a13 13 0 0 1 26 0v8h-26z" className="amber" /></g>
      <rect x="142" y="95" width="42" height="7" rx="2" className="ink" />
      {/* cab */}
      <path d="M92 102h122a10 10 0 0 1 10 10v148H62v-60l14-84a16 16 0 0 1 16-14Z" className="cab" />
      <path d="M96 118h46v72H73l11-62a12 12 0 0 1 12-10Z" className="glass" />
      <path d="M152 118h50a6 6 0 0 1 6 6v66h-56Z" className="glass" />
      <path d="M100 126 88 182M112 126l-12 56" className="shine" />
      <path d="M62 214h162v14H62z" className="red" />
      <path d="M147 118v134M208 196v56" className="seam" />
      <rect x="156" y="200" width="18" height="5" rx="2.5" className="ink" />
      <rect x="60" y="232" width="18" height="13" rx="3" className="lamp" />
      <path d="M52 134h9v34h-9a5 5 0 0 1-5-5v-24a5 5 0 0 1 5-5Z" className="ink" /><path d="M60 140h16" className="arm" />
      <rect x="50" y="252" width="66" height="17" rx="4" className="ink" />
      {/* bed */}
      <path d="M232 128h12v96h-12z" className="ink" /><path d="M244 134h22l10 90h-32z" className="frame" />
      <path d="M226 222h504l18 14v6H226z" className="ink" />
      <path d="M226 241h478v21H226z" className="chassis" />
      <g className="marks">{Array.from({ length: 11 }, (_, i) => <path key={i} d={`M${244 + i * 44} 229h22v6h-22z`} className={i % 2 ? "white" : "red"} />)}</g>
      <rect x="286" y="250" width="84" height="26" rx="4" className="ink" />
      <path d="M706 242h14v16h-14z" className="red" />
      {/* car, strapped to the bed */}
      <path d="M284 190c0-14 8-20 24-23l40-7 42-32c8-6 16-8 27-8h84c13 0 22 4 32 13l30 28 34 6c13 3 18 10 18 22v12c0 5-3 8-8 8H292c-5 0-8-3-8-8Z" className="car" />
      <path d="m366 160 33-25c5-4 10-5 17-5h30v30zM456 130h42c10 0 16 3 23 9l22 21h-87z" className="glass" />
      <path d="M451 132v74M392 172h14M476 172h14" className="seam dark" />
      <path d="M284 180h16v10h-16zM600 174h15v12h-13z" className="lamp" />
      {wheel(346, 202, 21)}{wheel(562, 202, 21)}
      <path d="m320 222 22-32M372 222l-22-32M536 222l22-32M588 222l-22-32" className="strap" />
      {wheel(128, 268, 33)}{wheel(588, 268, 33)}{wheel(664, 268, 33)}
    </svg>
  );
}
