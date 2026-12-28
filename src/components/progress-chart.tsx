const TONE_COLOR = {
  calm: "#16594a",
  watch: "#d99355",
  alert: "#a94d36",
  neutral: "#9a86c2",
} as const;

export function ProgressChart({
  points,
  tone = "calm",
}: {
  points: { label: string; percent: number }[];
  tone?: keyof typeof TONE_COLOR;
}) {
  const width = 340;
  const height = 128;
  const padX = 14;
  const padY = 16;
  const color = TONE_COLOR[tone];
  const usableWidth = width - padX * 2;
  const usableHeight = height - padY * 2;

  const coordinates = points.map((point, index) => {
    const x =
      points.length === 1
        ? width / 2
        : padX + (index / (points.length - 1)) * usableWidth;
    const y = padY + (1 - Math.max(0, Math.min(100, point.percent)) / 100) * usableHeight;
    return { x, y };
  });

  const line = coordinates.map((point) => `${point.x},${point.y}`).join(" ");
  const area =
    coordinates.length > 1
      ? `M ${coordinates[0].x} ${height - padY} L ${coordinates
          .map((point) => `${point.x} ${point.y}`)
          .join(" L ")} L ${coordinates[coordinates.length - 1].x} ${height - padY} Z`
      : "";

  return (
    <div>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-label={`Perkembangan skor: ${points
          .map((point) => `${point.percent}% (${point.label})`)
          .join(", ")}`}
        className="h-32 w-full"
        preserveAspectRatio="none"
      >
        {[25, 50, 75].map((value) => {
          const y = padY + (1 - value / 100) * usableHeight;
          return (
            <line
              key={value}
              x1={padX}
              x2={width - padX}
              y1={y}
              y2={y}
              stroke="#e2dac9"
              strokeWidth="1"
              strokeDasharray="3 5"
            />
          );
        })}

        {area && <path d={area} fill={color} opacity="0.1" />}
        {coordinates.length > 1 && (
          <polyline
            points={line}
            fill="none"
            stroke={color}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
          />
        )}
        {coordinates.map((point, index) => (
          <circle
            key={index}
            cx={point.x}
            cy={point.y}
            r={index === coordinates.length - 1 ? 4.5 : 3}
            fill={index === coordinates.length - 1 ? color : "#fffdf8"}
            stroke={color}
            strokeWidth="2"
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </svg>
      <div className="mt-1 flex justify-between text-[0.62rem] font-medium text-muted">
        <span>{points[0]?.label}</span>
        {points.length > 1 && <span>{points[points.length - 1]?.label}</span>}
      </div>
    </div>
  );
}
