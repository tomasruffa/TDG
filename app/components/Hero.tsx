"use client";
import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-[92vh] flex flex-col justify-center px-8 md:px-16 lg:px-24 overflow-hidden texture-bg"
      style={{ background: "var(--cream)" }}
    >
      {/* Brand badge */}
      <div className="mb-8 inline-flex">
        <span
          className="px-5 py-2 rounded-full text-xs font-bold tracking-widest uppercase border-2"
          style={{
            fontFamily: "'Anton', sans-serif",
            background: "var(--cream)",
            borderColor: "var(--dark)",
            color: "var(--dark)",
          }}
        >
          <span
            className="inline-block w-2 h-2 rounded-full mr-2"
            style={{ background: "var(--red)" }}
          />
          Gang Book · Edición 01
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        {/* Text */}
        <div>
          <h1
            className="text-[clamp(4rem,12vw,9rem)] leading-[0.88] mb-6"
            style={{ fontFamily: "'Alfa Slab One', serif" }}
          >
            <span style={{ color: "var(--dark)" }}>The</span>
            <br />
            <span style={{ color: "var(--red)" }}>Dimple</span>
            <br />
            <span style={{ color: "var(--olive)" }}>Gang</span>
          </h1>

          <p
            className="text-base md:text-lg mb-10 max-w-md leading-relaxed"
            style={{ fontFamily: "'Special Elite', serif", color: "var(--ink)" }}
          >
            Una focacceria con alma de cartoon. Identidad visual estilo{" "}
            <span style={{ color: "var(--red)", fontWeight: "bold" }}>
              rubber hose
            </span>
            , inspirada en los animados de los años 20. Cálida, juguetona y
            deliciosamente artesanal.
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="#menu"
              className="inline-flex items-center gap-2 px-7 py-3.5 text-sm uppercase tracking-widest text-white rounded-full transition-transform hover:scale-105"
              style={{
                fontFamily: "'Anton', sans-serif",
                background: "var(--red)",
                letterSpacing: "0.15em",
              }}
            >
              Ver Los Buscados →
            </a>
            <a
              href="#about"
              className="inline-flex items-center gap-2 px-7 py-3.5 text-sm uppercase tracking-widest rounded-full border-2 transition-transform hover:scale-105"
              style={{
                fontFamily: "'Anton', sans-serif",
                borderColor: "var(--dark)",
                color: "var(--dark)",
                letterSpacing: "0.15em",
              }}
            >
              La Banda
            </a>
          </div>
        </div>

        {/* Mascot */}
        <div className="flex justify-center items-center">
          <div className="relative">
            {/* Dashed circle backdrop */}
            <div
              className="absolute inset-[-20px] rounded-full border-4 border-dashed opacity-40"
              style={{ borderColor: "var(--tan)" }}
            />
            <Image
              src="/logo.png"
              alt="The Dimple Gang mascot — focaccia rubber hose"
              width={380}
              height={380}
              className="relative z-10 drop-shadow-2xl"
              priority
            />
          </div>
        </div>
      </div>

      {/* Decorative bottom stripe */}
      <div
        className="absolute bottom-0 left-0 right-0 h-2"
        style={{ background: "var(--dark)" }}
      />
    </section>
  );
}
