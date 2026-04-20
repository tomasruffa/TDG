"use client";

type Gangster = {
  alias: string;
  realName: string;
  crime: string;
  reward: string;
  description: string;
  ingredients: string[];
  emoji: string;
  rotation: string;
  stampRotation: string;
};

const gangsters: Gangster[] = [
  {
    alias: "El Rosmarino",
    realName: "Giuseppe «Dimples» Farina",
    crime: "Robo de corazones con hierbas ilegales",
    reward: "$2.400",
    description: "La clásica de la banda. Aceite de oliva, rosmarino fresco y sal gruesa de los mares del sur. Simple, implacable. No deja sobrevivientes.",
    ingredients: ["Masa madre 48hs", "Aceite de oliva extra virgen", "Rosmarino fresco", "Sal gruesa de mar", "Flor de sal"],
    emoji: "🌿",
    rotation: "-1deg",
    stampRotation: "-4deg",
  },
  {
    alias: "La Mozzarella Molly",
    realName: "Maria «Fingers» Conti",
    crime: "Tráfico internacional de quesos frescos",
    reward: "$3.100",
    description: "La joya de la corona. Fior di latte importado, tomates cherry del cartel siciliano y albahaca de contrabando. Peligrosa en cada mordida.",
    ingredients: ["Fior di latte fresco", "Tomates cherry confitados", "Albahaca fresca", "Aceite de oliva", "Pimienta negra"],
    emoji: "🍅",
    rotation: "1.5deg",
    stampRotation: "3deg",
  },
  {
    alias: "El Gorgonzola",
    realName: "Bruno «The Blue» Cattaneo",
    crime: "Distribución de queso azul sin licencia",
    reward: "$3.800",
    description: "El más buscado de la banda. Gorgonzola piccante que quema la garganta de los delatores. Con nueces y miel negra del mercado clandestino.",
    ingredients: ["Gorgonzola piccante D.O.P.", "Nueces tostadas", "Miel de trufa negra", "Peras en almíbar", "Rúcula salvaje"],
    emoji: "🧀",
    rotation: "-2deg",
    stampRotation: "5deg",
  },
  {
    alias: "La Nduja Roja",
    realName: "Rosa «Fuego» Mancini",
    crime: "Contrabando de embutidos calabreses ardientes",
    reward: "$4.200",
    description: "La más temida. Nduja de Calabria directamente del sur, stracciatella cremosa para apagar el incendio y peperoncino que hace llorar a los detectives.",
    ingredients: ["Nduja di Spilinga", "Stracciatella di bufala", "Peperoncino fresco", "Aceite de ajo", "Pecorino rallado"],
    emoji: "🌶️",
    rotation: "2deg",
    stampRotation: "-3deg",
  },
  {
    alias: "El Fungi",
    realName: "Enzo «Mushroom» Ferrara",
    crime: "Operación hongos del bosque prohibida",
    reward: "$2.900",
    description: "Silencioso como la niebla del bosque. Porcini secos reconstituidos con vino blanco, trufa de temporada y fontina valdostana. Nadie lo ve venir.",
    ingredients: ["Porcini secos & frescos", "Trufa negra de temporada", "Fontina valdostana", "Vino blanco seco", "Tomillo salvaje"],
    emoji: "🍄",
    rotation: "-1.5deg",
    stampRotation: "4deg",
  },
  {
    alias: "La Dolce Vita",
    realName: "Sophia «Sweet» Romano",
    crime: "Seducción ilegal con azúcar en masa salada",
    reward: "$2.100",
    description: "La más inesperada. Focaccia dulce con uva negra, romero y azúcar turbinado. Confunde a los agentes desde 1922. Nadie la puede resistir.",
    ingredients: ["Uvas negras moscatel", "Rosmarino fresco", "Azúcar turbinado", "Aceite de oliva", "Sal escamas"],
    emoji: "🍇",
    rotation: "1deg",
    stampRotation: "-2deg",
  },
];

function WantedPoster({ g }: { g: Gangster }) {
  return (
    <div
      className="wanted-poster deco-border p-5 flex flex-col gap-3 shadow-2xl hover:scale-[1.02] transition-transform duration-300 cursor-pointer"
      style={{ transform: `rotate(${g.rotation})`, fontFamily: "'Special Elite', serif" }}
    >
      {/* Header */}
      <div className="text-center border-b-2 border-double pb-3" style={{ borderColor: "var(--ink)" }}>
        <p
          className="text-[10px] tracking-[0.3em] uppercase mb-1"
          style={{ color: "var(--ink)", opacity: 0.7 }}
        >
          Departamento de Policía · Ciudad del Pan
        </p>
        <h2
          className="text-4xl tracking-widest"
          style={{ fontFamily: "'Anton', sans-serif", color: "var(--dark)" }}
        >
          WANTED
        </h2>
        <p className="text-[10px] tracking-[0.2em] uppercase" style={{ color: "var(--ink)", opacity: 0.7 }}>
          Vivo o frito
        </p>
      </div>

      {/* Mugshot area */}
      <div
        className="flex items-center justify-center py-6 rounded"
        style={{ background: "rgba(0,0,0,0.06)", minHeight: "120px" }}
      >
        <div className="text-center">
          <div className="text-7xl mb-2">{g.emoji}</div>
          <div
            className="stamp-wanted text-lg"
            style={{ transform: `rotate(${g.stampRotation})` }}
          >
            PELIGROSO
          </div>
        </div>
      </div>

      {/* Alias */}
      <div className="text-center border-y border-double py-2" style={{ borderColor: "var(--ink)" }}>
        <p className="text-[10px] tracking-widest uppercase" style={{ opacity: 0.6 }}>alias</p>
        <h3
          className="text-xl leading-tight"
          style={{ fontFamily: "'Alfa Slab One', serif", color: "var(--red)" }}
        >
          {g.alias}
        </h3>
        <p className="text-[10px] italic mt-0.5" style={{ opacity: 0.7 }}>{g.realName}</p>
      </div>

      {/* Crime */}
      <div className="text-center">
        <p className="text-[9px] tracking-[0.2em] uppercase mb-1" style={{ opacity: 0.6 }}>
          Crimen
        </p>
        <p className="text-xs leading-snug italic">{g.crime}</p>
      </div>

      {/* Description */}
      <p className="text-[11px] leading-relaxed text-center" style={{ opacity: 0.85 }}>
        {g.description}
      </p>

      {/* Ingredients */}
      <div
        className="border border-dashed p-3 rounded"
        style={{ borderColor: "var(--tan)" }}
      >
        <p className="text-[9px] tracking-[0.2em] uppercase mb-2 text-center" style={{ opacity: 0.6 }}>
          Evidencia encontrada
        </p>
        <ul className="flex flex-col gap-0.5">
          {g.ingredients.map((ing) => (
            <li key={ing} className="text-[10px] flex items-center gap-2">
              <span style={{ color: "var(--red)" }}>›</span> {ing}
            </li>
          ))}
        </ul>
      </div>

      {/* Reward */}
      <div
        className="flex items-center justify-between pt-2 border-t"
        style={{ borderColor: "var(--ink)" }}
      >
        <span className="text-[9px] tracking-widest uppercase" style={{ opacity: 0.6 }}>
          Recompensa
        </span>
        <span
          className="text-2xl"
          style={{ fontFamily: "'Alfa Slab One', serif", color: "var(--olive)" }}
        >
          {g.reward}
        </span>
      </div>
    </div>
  );
}

export default function Menu() {
  return (
    <section
      id="menu"
      className="py-24 px-8 md:px-16"
      style={{ background: "var(--dark)" }}
    >
      {/* Section header */}
      <div className="text-center mb-16">
        <p
          className="text-xs tracking-[0.4em] uppercase mb-4"
          style={{ fontFamily: "'Anton', sans-serif", color: "var(--gold)" }}
        >
          Departamento de Policía · Ciudad del Pan
        </p>
        <h2
          className="text-[clamp(3rem,8vw,7rem)] leading-none mb-4"
          style={{ fontFamily: "'Alfa Slab One', serif", color: "var(--cream)" }}
        >
          Los <span style={{ color: "var(--red)" }}>Buscados</span>
        </h2>
        <p
          className="text-base max-w-lg mx-auto leading-relaxed"
          style={{ fontFamily: "'Special Elite', serif", color: "var(--cream)", opacity: 0.7 }}
        >
          Cada focaccia es un criminal con historia. Estos malhechores culinarios
          son buscados por las autoridades del buen gusto. Proceda con cuidado.
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {gangsters.map((g) => (
          <WantedPoster key={g.alias} g={g} />
        ))}
      </div>

      {/* Bottom note */}
      <p
        className="text-center mt-16 text-xs tracking-widest uppercase"
        style={{ fontFamily: "'Special Elite', serif", color: "var(--cream)", opacity: 0.4 }}
      >
        * Los precios son aproximados y sujetos a disponibilidad de los cómplices
      </p>
    </section>
  );
}
