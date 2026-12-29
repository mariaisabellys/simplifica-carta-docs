/* The five circles: place, size and font size of the text. */
const positions = {
  center: { x: 101, y: 117, radius: 46, fontSize: 42 },
  topRight: { x: 160, y: 48, radius: 30, fontSize: 24 },
  topLeft: { x: 52, y: 58, radius: 20, fontSize: 15 },
  bottomLeft: { x: 39, y: 160, radius: 23, fontSize: 20 },
  bottomRight: { x: 157, y: 160, radius: 16.5, fontSize: 14 },
} as const;
const dots = [[160, 86, 3], [33, 126, 2.5], [190, 139, 3.5], [125, 183, 2.5]] as const;

export type HeroBubble = {
  position: keyof typeof positions;
  /* Colours of the circle and of its text: .hero-bubbles__item--{tone} in appointment.css. */
  tone: "ciano" | "laranja" | "azul" | "azul-claro" | "creme";
  /* A short text such as "?". */
  content: string;
};

/* Decorative circles on the right of a gradient hero: a direct child of .explore-intro. Hidden on small screens,
   where there is no room beside the text. */
export function HeroBubbles({ items }: { items: readonly HeroBubble[] }) {
  return (
    <svg className="hero-bubbles" viewBox="14 16 182 172" aria-hidden="true" focusable="false">
      {dots.map(([x, y, radius]) => <circle className="hero-bubbles__dot" key={`${x}-${y}`} cx={x} cy={y} r={radius} />)}
      {items.map(({ position, tone, content }) => {
        const { x, y, radius, fontSize } = positions[position];
        return (
          <g className={`hero-bubbles__item hero-bubbles__item--${tone}`} key={position}>
            <circle className="hero-bubbles__circle" cx={x} cy={y} r={radius} />
            <text x={x} y={y} dy=".36em" fontSize={fontSize} textAnchor="middle">{content}</text>
          </g>
        );
      })}
    </svg>
  );
}
