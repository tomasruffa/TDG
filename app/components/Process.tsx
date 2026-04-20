const steps = [
  {
    number: "01",
    title: "La Masa",
    description: "Harina tipo 1 molida en piedra, agua filtrada y nuestra masa madre de tres años. Sin levaduras comerciales. Nunca.",
    icon: "🫙",
  },
  {
    number: "02",
    title: "El Reposo",
    description: "48 horas mínimo de fermentación en frío. La paciencia no se negocia en esta banda. El tiempo hace el trabajo.",
    icon: "❄️",
  },
  {
    number: "03",
    title: "El Armado",
    description: "Aceite de oliva extra virgen en bandeja. La masa se estira con las manos, nunca con rodillo. El contacto importa.",
    icon: "🫒",
  },
  {
    number: "04",
    title: "El Golpe",
    description: "Horno a 240°C. Dorada por fuera, esponjosa por dentro. Crujiente donde debe, tierna donde tiene que ser.",
    icon: "🔥",
  },
];

export default function Process() {
  return (
    <section
      className="py-24 px-8 md:px-16"
      style={{ background: "var(--olive)" }}
    >
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <p
            className="text-xs tracking-[0.4em] uppercase mb-4"
            style={{ fontFamily: "'Anton', sans-serif", color: "var(--gold)" }}
          >
            El Método
          </p>
          <h2
            className="text-[clamp(2.5rem,6vw,5rem)] leading-none"
            style={{ fontFamily: "'Alfa Slab One', serif", color: "var(--cream)" }}
          >
            El Plan <span style={{ color: "var(--gold)" }}>Perfecto</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step) => (
            <div
              key={step.number}
              className="flex flex-col gap-4 p-6 border-2"
              style={{
                borderColor: "rgba(237,224,200,0.3)",
                background: "rgba(237,224,200,0.08)",
              }}
            >
              <div className="flex items-center gap-3">
                <span
                  className="text-4xl"
                  style={{ fontFamily: "'Alfa Slab One', serif", color: "var(--gold)", opacity: 0.5 }}
                >
                  {step.number}
                </span>
                <span className="text-3xl">{step.icon}</span>
              </div>
              <h3
                className="text-xl"
                style={{ fontFamily: "'Alfa Slab One', serif", color: "var(--cream)" }}
              >
                {step.title}
              </h3>
              <p
                className="text-sm leading-relaxed"
                style={{ fontFamily: "'Special Elite', serif", color: "var(--cream)", opacity: 0.8 }}
              >
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
