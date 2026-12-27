import { useEffect, useRef, useState } from 'react';
import type { Row } from '../data/investingNotes';

interface LineChartProps {
  /** Describes the chart for screen readers. */
  label: string;
  names: [string, string];
  rows: Row[];
  yTicks: number[];
  xTicks: { date: string; label: string }[];
  format: (value: number) => string;
  /** Used in the tooltip. Falls back to `format`. */
  formatExact?: (value: number) => string;
}

const HEIGHT = 260;
const MARGIN = { top: 10, right: 50, bottom: 28, left: 44 };

const strokes = ['stroke-[#2563EB] dark:stroke-[#60A5FA]', 'stroke-[#8A919E] dark:stroke-[#9CA3AF]'];
const fills = ['fill-[#2563EB] dark:fill-[#60A5FA]', 'fill-[#8A919E] dark:fill-[#9CA3AF]'];
const keys = ['bg-[#2563EB] dark:bg-[#60A5FA]', 'bg-[#8A919E] dark:bg-[#9CA3AF]'];

const time = (date: string) => Date.parse(`${date}T00:00:00Z`);

const longDate = (date: string) =>
  new Date(time(date)).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });

export default function LineChart({
  label,
  names,
  rows,
  yTicks,
  xTicks,
  format,
  formatExact = format,
}: LineChartProps) {
  const box = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(640);
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    if (!box.current) return;
    const observer = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    observer.observe(box.current);
    return () => observer.disconnect();
  }, []);

  const start = time(rows[0][0]);
  const end = time(rows[rows.length - 1][0]);
  const low = yTicks[0];
  const high = yTicks[yTicks.length - 1];
  const right = width - MARGIN.right;
  const bottom = HEIGHT - MARGIN.bottom;

  const x = (date: string) =>
    MARGIN.left + ((time(date) - start) / (end - start)) * (right - MARGIN.left);
  const y = (value: number) =>
    bottom - ((value - low) / (high - low)) * (bottom - MARGIN.top);

  const line = (column: 1 | 2) =>
    rows.map((row, i) => `${i ? 'L' : 'M'}${x(row[0]).toFixed(1)},${y(row[column]).toFixed(1)}`).join('');

  const last = rows.length - 1;
  const point = rows[active ?? last];

  const showNearest = (event: React.PointerEvent<SVGSVGElement>) => {
    const pointer = event.clientX - event.currentTarget.getBoundingClientRect().left;
    let nearest = 0;
    rows.forEach((row, i) => {
      if (Math.abs(x(row[0]) - pointer) < Math.abs(x(rows[nearest][0]) - pointer)) nearest = i;
    });
    setActive(nearest);
  };

  const step = (event: React.KeyboardEvent) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    const next = (active ?? last) + (event.key === 'ArrowLeft' ? -1 : 1);
    setActive(Math.min(last, Math.max(0, next)));
  };

  return (
    <div>
      <div className="mb-3 flex flex-wrap gap-x-6 gap-y-1 text-sm text-gray-700 dark:text-[#E4E6EB]">
        {names.map((name, i) => (
          <span key={name} className="inline-flex items-center gap-2">
            <span className={`h-0.5 w-4 ${keys[i]}`} />
            {name}
          </span>
        ))}
      </div>

      <div ref={box} className="relative">
        <svg
          width={width}
          height={HEIGHT}
          role="img"
          aria-label={label}
          tabIndex={0}
          className="block touch-pan-y outline-none focus-visible:outline-2"
          onPointerMove={showNearest}
          onPointerDown={showNearest}
          onPointerLeave={event => event.pointerType === 'mouse' && setActive(null)}
          onFocus={event => event.currentTarget.matches(':focus-visible') && setActive(last)}
          onBlur={() => setActive(null)}
          onKeyDown={step}
        >
          {yTicks.map(tick => (
            <g key={tick}>
              <line
                x1={MARGIN.left}
                x2={right}
                y1={y(tick)}
                y2={y(tick)}
                className={
                  tick === 0
                    ? 'stroke-gray-400 dark:stroke-[#6B7280]'
                    : 'stroke-gray-200 dark:stroke-[#252A34]'
                }
              />
              <text
                x={MARGIN.left - 8}
                y={y(tick) + 4}
                textAnchor="end"
                className="fill-gray-500 dark:fill-[#9CA3AF] text-xs tabular-nums"
              >
                {format(tick)}
              </text>
            </g>
          ))}

          {xTicks.map(tick => (
            <text
              key={tick.date}
              x={x(tick.date)}
              y={HEIGHT - 8}
              textAnchor="middle"
              className="fill-gray-500 dark:fill-[#9CA3AF] text-xs"
            >
              {tick.label}
            </text>
          ))}

          {active !== null && (
            <line
              x1={x(point[0])}
              x2={x(point[0])}
              y1={MARGIN.top}
              y2={bottom}
              className="stroke-gray-400 dark:stroke-[#6B7280]"
            />
          )}

          {([2, 1] as const).map(column => (
            <g key={column}>
              <path
                d={line(column)}
                fill="none"
                strokeWidth={2}
                strokeLinejoin="round"
                strokeLinecap="round"
                className={strokes[column - 1]}
              />
              <circle
                cx={x(point[0])}
                cy={y(point[column])}
                r={5}
                strokeWidth={2}
                className={`stroke-white dark:stroke-black ${fills[column - 1]}`}
              />
              <text
                x={right + 10}
                y={y(rows[last][column]) + 5}
                className="fill-gray-900 dark:fill-[#E4E6EB] text-sm font-bold"
              >
                {format(rows[last][column])}
              </text>
            </g>
          ))}
        </svg>

        {active !== null && (
          <div
            className="pointer-events-none absolute top-0 w-48 rounded-lg border border-gray-300 bg-white p-3 text-sm shadow-lg dark:border-[#3A3F4B] dark:bg-[#252A34]"
            style={{ left: x(point[0]) > width / 2 ? x(point[0]) - 204 : x(point[0]) + 12 }}
          >
            <p className="mb-1 text-xs text-gray-500 dark:text-[#9CA3AF]">{longDate(point[0])}</p>
            {names.map((name, i) => (
              <p key={name} className="flex items-baseline gap-2">
                <span className="font-bold tabular-nums">{formatExact(point[i + 1] as number)}</span>
                <span className="text-xs text-gray-500 dark:text-[#9CA3AF]">{name}</span>
              </p>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
