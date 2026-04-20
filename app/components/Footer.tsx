export default function Footer() {
  return (
    <footer
      id="contact"
      className="py-20 px-8 md:px-16"
      style={{ background: "var(--dark)" }}
    >
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          {/* Brand */}
          <div className="md:col-span-1">
            <h2
              className="text-4xl mb-4"
              style={{ fontFamily: "'Alfa Slab One', serif", color: "var(--cream)" }}
            >
              The
              <br />
              <span style={{ color: "var(--red)" }}>Dimple</span>
              <br />
              Gang
            </h2>
            <p
              className="text-sm leading-relaxed"
              style={{ fontFamily: "'Special Elite', serif", color: "var(--cream)", opacity: 0.6 }}
            >
              Focacceria artesanal.
              <br />
              Lievito madre · 48hs de fermentación.
              <br />
              Horneado fresco cada día.
            </p>
          </div>

          {/* Horarios */}
          <div>
            <h3
              className="text-xs tracking-[0.3em] uppercase mb-6"
              style={{ fontFamily: "'Anton', sans-serif", color: "var(--gold)" }}
            >
              Horarios de operación
            </h3>
            <div
              className="space-y-3 text-sm"
              style={{ fontFamily: "'Special Elite', serif", color: "var(--cream)", opacity: 0.8 }}
            >
              {[
                ["Lunes – Viernes", "09:00 – 20:00"],
                ["Sábado", "09:00 – 21:00"],
                ["Domingo", "10:00 – 18:00"],
              ].map(([day, hours]) => (
                <div key={day} className="flex justify-between gap-4">
                  <span style={{ opacity: 0.6 }}>{day}</span>
                  <span style={{ color: "var(--gold)" }}>{hours}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Contacto */}
          <div>
            <h3
              className="text-xs tracking-[0.3em] uppercase mb-6"
              style={{ fontFamily: "'Anton', sans-serif", color: "var(--gold)" }}
            >
              Contacto
            </h3>
            <div
              className="space-y-3 text-sm"
              style={{ fontFamily: "'Special Elite', serif", color: "var(--cream)", opacity: 0.8 }}
            >
              <p>📍 Calle de la Focaccia 1922, Ciudad del Pan</p>
              <p>📞 +54 11 2345-6789</p>
              <p>✉️ hola@thedimplegang.com</p>
              <p>📸 @thedimplegang</p>
            </div>

            <div className="mt-6 flex gap-3">
              {["Instagram", "WhatsApp"].map((s) => (
                <a
                  key={s}
                  href="#"
                  className="px-4 py-2 text-xs uppercase tracking-widest border transition-opacity hover:opacity-70"
                  style={{
                    fontFamily: "'Anton', sans-serif",
                    borderColor: "var(--cream)",
                    color: "var(--cream)",
                    opacity: 0.7,
                  }}
                >
                  {s}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-dashed mb-8" style={{ borderColor: "rgba(237,224,200,0.2)" }} />

        {/* Bottom */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p
            className="text-xs tracking-widest"
            style={{ fontFamily: "'Special Elite', serif", color: "var(--cream)", opacity: 0.4 }}
          >
            © 2024 The Dimple Gang. Todos los delitos reservados.
          </p>
          <p
            className="text-xs tracking-widest"
            style={{ fontFamily: "'Anton', sans-serif", color: "var(--red)", opacity: 0.6 }}
          >
            LIEVITO MADRE · 48HS DE FERMENTACIÓN
          </p>
        </div>
      </div>
    </footer>
  );
}
