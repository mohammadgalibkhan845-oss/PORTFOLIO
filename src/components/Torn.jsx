import { useMemo } from 'react';

function buildTornPolygon({ seed = 1, top = true, bottom = true, depth = 14, teeth = 160 }) {
  let state = seed;
  const rand = () => {
    state = (state * 9301 + 49297) % 233280;
    return state / 233280;
  };
  const points = [];
  if (top) {
    for (let i = 0; i <= teeth; i++) {
      points.push(`${((i / teeth) * 100).toFixed(2)}% ${(rand() * rand() * depth).toFixed(1)}px`);
    }
  } else {
    points.push('0% 0%', '100% 0%');
  }
  if (bottom) {
    for (let i = teeth; i >= 0; i--) {
      points.push(
        `${((i / teeth) * 100).toFixed(2)}% calc(100% - ${(rand() * rand() * depth).toFixed(1)}px)`,
      );
    }
  } else {
    points.push('100% 100%', '0% 100%');
  }
  return `polygon(${points.join(',')})`;
}

export default function Torn({
  seed,
  depth,
  top = true,
  bottom = true,
  className = '',
  style,
  children,
  ...rest
}) {
  const clipPath = useMemo(
    () => buildTornPolygon({ seed, depth, top, bottom }),
    [seed, depth, top, bottom],
  );
  return (
    <div className={className} style={{ ...style, clipPath }} {...rest}>
      {children}
    </div>
  );
}
