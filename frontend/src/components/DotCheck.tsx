type Point = [number, number];
const path: Point[] = [[30, 170], [120, 260], [330, 40]];

function distance([px, py]: Point, [ax, ay]: Point, [bx, by]: Point) {
    const dx = bx - ax, dy = by - ay;
    const t = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy)));
    return Math.hypot(px - ax - t * dx, py - ay - t * dy);
}

const dots = Array.from({ length: 37 * 31 }, (_, i) => {
    const x = (i % 37) * 10, y = Math.floor(i / 37) * 10;
    const d = Math.min(distance([x, y], path[0], path[1]), distance([x, y], path[1], path[2]));
    return { x, y, r: Math.max(0, 3.8 * (1 - d / 65)) };
}).filter((dot) => dot.r > 0.4);

export default function DotCheck({ className = "" }: { className?: string }) {
    return (
        <svg viewBox="0 0 360 300" aria-hidden="true" className={`fill-black ${className}`}>
            {dots.map((d) => <circle key={`${d.x}-${d.y}`} cx={d.x} cy={d.y} r={d.r} />)}
        </svg>
    );
}