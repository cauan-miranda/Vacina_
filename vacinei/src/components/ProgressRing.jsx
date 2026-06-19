export default function ProgressRing({ done, total, size = 56 }) {
  const pct = total > 0 ? done / total : 0;
  const radius = (size - 8) / 2;
  const circ = 2 * Math.PI * radius;
  const dash = circ * pct;

  return (
    <svg width={size} height={size} style={{ flexShrink: 0 }}>
      <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="#e8e0d6" strokeWidth={6} />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke="#ABC270"
        strokeWidth={6}
        strokeDasharray={`${dash} ${circ}`}
        strokeLinecap="round"
        transform={`rotate(-90 ${size / 2} ${size / 2})`}
      />
      <text
        x={size / 2}
        y={size / 2 + 1}
        textAnchor="middle"
        dominantBaseline="middle"
        fontSize={size * 0.22}
        fontWeight="700"
        fill="#473C33"
      >
        {done}/{total}
      </text>
    </svg>
  );
}
