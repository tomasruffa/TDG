export default function About() {
  const stats = [
    { value: "48hs", label: "Fermentación mínima" },
    { value: "100%", label: "Lievito madre" },
    { value: "1920", label: "Inspiración de época" },
    { value: "∞", label: "Amor por el pan" },
  ];

  return (
    <section
      id="about"
      className="py-24 px-8 md:px-16 texture-bg"
      style={{ background: "var(--cream)" }}
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: text */}
          <div>
            <p
              className="text-xs tracking-[0.4em] uppercase mb-4"
              style={{ fontFamily: "'Anton', sans-serif", color: "var(--red)" }}
            >
              La Banda
            </p>
            <h2
              className="text-[clamp(2.5rem,6vw,5rem)] leading-none mb-8"
              style={{ fontFamily: "'Alfa Slab One', serif", color: "var(--dark)" }}
            >
              Una pandilla
              <br />
              <span style={{ color: "var(--olive)" }}>con harina</span>
              <br />
              en las manos
            </h2>
            <div
              className="space-y-5 text-base leading-relaxed"
              style={{ fontFamily: "'Special Elite', serif", color: "var(--ink)" }}
            >
              <p>
                The Dimple Gang nació en una cocina pequeña con un sueño grande:
                hacer la focaccia más honesta del barrio. Sin atajos, sin
                levaduras industriales, sin rendirse ante las prisas.
              </p>
              <p>
                Nuestra masa madre lleva más de tres años activa. La alimentamos,
                la cuidamos y la mimamos como a un miembro más de la banda. Cada
                focaccia descansa 48 horas antes de entrar al horno. Así,
                literalmente, no hay prisa que valga.
              </p>
              <p>
                El estilo visual habla de los años 20 — rubber hose, animados de
                Fleischer, pandillas de cartoon con corbatas de colores. Porque el
                pan, cuando está bien hecho, también es arte.
              </p>
            </div>
          </div>

          {/* Right: stats + decorative */}
          <div className="flex flex-col gap-8">
            {/* Big decorative quote */}
            <div
              className="deco-border p-8 text-center"
              style={{ background: "var(--paper)" }}
            >
              <p
                className="text-5xl mb-4"
                style={{ fontFamily: "'Alfa Slab One', serif", color: "var(--red)" }}
              >
                &ldquo;
              </p>
              <p
                className="text-xl leading-relaxed"
                style={{ fontFamily: "'Special Elite', serif", color: "var(--ink)" }}
              >
                La focaccia no espera.{" "}
                <em>La focaccia se gana.</em>
              </p>
              <p
                className="mt-4 text-xs tracking-widest uppercase"
                style={{ fontFamily: "'Anton', sans-serif", color: "var(--tan)" }}
              >
                — El Rosmarino, 1922
              </p>
            </div>

            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="text-center p-6 border-2"
                  style={{ borderColor: "var(--dark)", background: "var(--cream)" }}
                >
                  <p
                    className="text-4xl mb-1"
                    style={{ fontFamily: "'Alfa Slab One', serif", color: "var(--red)" }}
                  >
                    {s.value}
                  </p>
                  <p
                    className="text-xs uppercase tracking-widest"
                    style={{ fontFamily: "'Anton', sans-serif", color: "var(--dark)", opacity: 0.7 }}
                  >
                    {s.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
