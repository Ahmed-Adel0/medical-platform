'use client';

import type { ChartDataPoint } from '@/types/dashboard';

interface SimpleBarChartProps {
  data: ChartDataPoint[];
  title: string;
  color?: string;
  height?: number;
}

export function SimpleBarChart({
  data,
  title,
  color = 'var(--color-primary)',
  height = 160,
}: SimpleBarChartProps) {
  const max = Math.max(...data.map((d) => d.value), 1);

  return (
    <div className="rounded-xl bg-card border border-border p-5">
      <p className="text-sm font-semibold text-foreground mb-4">{title}</p>
      <div className="flex items-end gap-2" style={{ height }}>
        {data.map((d, i) => {
          const barH = Math.max((d.value / max) * 100, 4);
          return (
            <div key={i} className="flex-1 flex flex-col items-center gap-1 group">
              {/* Tooltip */}
              <span className="text-[10px] font-semibold text-foreground opacity-0 group-hover:opacity-100 transition-opacity">
                {d.value}
              </span>
              {/* Bar */}
              <div className="w-full rounded-t-md transition-all duration-500 ease-out" style={{
                height: `${barH}%`,
                background: color,
                opacity: 0.7 + (i / data.length) * 0.3,
              }} />
              {/* Label */}
              <span className="text-[10px] text-muted-foreground mt-1">{d.label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

interface SimpleLineChartProps {
  data: ChartDataPoint[];
  title: string;
  color?: string;
}

export function SimpleLineChart({
  data,
  title,
  color = '#0B63E5',
}: SimpleLineChartProps) {
  const W = 300;
  const H = 120;
  const max = Math.max(...data.map((d) => d.value), 1);
  const min = Math.min(...data.map((d) => d.value));

  const points = data.map((d, i) => ({
    x: (i / (data.length - 1)) * W,
    y: H - ((d.value - min) / (max - min || 1)) * (H - 20) - 10,
  }));

  const pathD = points
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`)
    .join(' ');

  const areaD = `${pathD} L ${W} ${H} L 0 ${H} Z`;

  return (
    <div className="rounded-xl bg-card border border-border p-5">
      <p className="text-sm font-semibold text-foreground mb-4">{title}</p>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full" style={{ height: 120 }}>
        <defs>
          <linearGradient id={`grad-${title}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.2" />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </linearGradient>
        </defs>
        {/* Area */}
        <path d={areaD} fill={`url(#grad-${title})`} />
        {/* Line */}
        <path d={pathD} fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        {/* Dots */}
        {points.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r="3.5" fill={color} stroke="white" strokeWidth="1.5" />
        ))}
      </svg>
      {/* X Labels */}
      <div className="flex justify-between mt-1">
        {data.map((d, i) => (
          <span key={i} className="text-[10px] text-muted-foreground">{d.label}</span>
        ))}
      </div>
    </div>
  );
}
