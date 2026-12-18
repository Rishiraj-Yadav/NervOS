const shapes = {
  overview: "M3 3h7v7H3z M14 3h7v4h-7z M3 14h7v7H3z M14 11h7v10h-7z",
  agents: "M5 8h14v11H5z M12 8V4m-2 0h4 M8 12h1m6 0h1 M9 16h6 M2 11v5m20-5v5",
  conversations: "M3 4h18v13H9l-5 4v-4H3z M7 9h10m-10 4h6",
  memory: "M7 5c-5 0-5 6-3 7-2 3 0 7 4 7 1 3 4 2 4 0V5c0-3-4-4-5 0z M17 5c5 0 5 6 3 7 2 3 0 7-4 7-1 3-4 2-4 0V5c0-3 4-4 5 0z M5 11l3 1m11-1-3 1",
  workflows: "M2 3h7v6H2z M15 15h7v6h-7z M5 9v9h10 M9 6h9v9",
  runtime: "M2 12h5l3-8 4 16 3-8h5",
  automations: "M13 2 4 14h7l-1 8 10-13h-7z",
  marketplace: "M3 9l2-6h14l2 6 M3 9c0 4 4 4 5 1 1 3 6 3 8 0 1 3 5 3 5-1 M4 12v9h16v-9m-12 9v-6h5v6",
  packages: "m3 7 9-5 9 5v11l-9 5-9-5z m0 0 9 5 9-5m-9 5v11m-5-19 9 5",
  connections: "m9 15 6-6m-5-2 2-2a5 5 0 0 1 7 7l-2 2m-3 3-2 2a5 5 0 0 1-7-7l2-2",
  security: "m12 2 8 4v6c0 5-5 8-8 10-3-2-8-5-8-10V6z m-4 10 3 3 5-6",
  menu: "M3 6h18M3 12h18M3 18h18",
  arrow: "M5 12h14m-6-6 6 6-6 6",
} as const;

export type GlyphName = keyof typeof shapes;
export function Glyph({ name }: { name: GlyphName }) {
  return <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" className="glyph" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={shapes[name]} /></svg>;
}
