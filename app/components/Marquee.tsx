"use client";

const items = [
  "HORNEADO FRESCO CADA DÍA",
  "LIEVITO MADRE · 48HS DE FERMENTACIÓN",
  "SIN ADITIVOS NI CONSERVANTES",
  "THE DIMPLE GANG NO PERDONA",
  "FOCACCIA ARTESANAL",
  "MASA MADRE DE PRIMERA",
];

export default function Marquee() {
  const doubled = [...items, ...items];

  return (
    <div
      className="overflow-hidden py-2"
      style={{ background: "var(--dark)" }}
    >
      <div className="marquee-track">
        {doubled.map((item, i) => (
          <span
            key={i}
            className="flex items-center gap-4 px-6 text-xs font-bold tracking-widest whitespace-nowrap"
            style={{
              fontFamily: "'Anton', sans-serif",
              color: i % 2 === 0 ? "var(--cream)" : "var(--gold)",
            }}
          >
            {item}
            <span style={{ color: "var(--red)" }}>•</span>
          </span>
        ))}
      </div>
    </div>
  );
}
