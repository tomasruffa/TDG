"use client";
import { useState } from "react";

const links = [
  { label: "Los Buscados", href: "#menu" },
  { label: "La Banda", href: "#about" },
  { label: "Contacto", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav
      className="sticky top-0 z-50 flex items-center justify-between px-6 py-4 border-b-2"
      style={{
        background: "var(--cream)",
        borderColor: "var(--dark)",
        fontFamily: "'Anton', sans-serif",
      }}
    >
      {/* Logo */}
      <a
        href="#top"
        className="text-xl tracking-widest uppercase"
        style={{ color: "var(--dark)", letterSpacing: "0.18em" }}
      >
        <span style={{ color: "var(--red)" }}>The</span> Dimple Gang
      </a>

      {/* Desktop links */}
      <ul className="hidden md:flex gap-8 text-sm tracking-widest">
        {links.map((l) => (
          <li key={l.href}>
            <a
              href={l.href}
              className="uppercase hover:opacity-60 transition-opacity"
              style={{ color: "var(--dark)" }}
            >
              {l.label}
            </a>
          </li>
        ))}
      </ul>

      {/* CTA */}
      <a
        href="#menu"
        className="hidden md:inline-block px-5 py-2 text-sm uppercase tracking-widest text-white transition-opacity hover:opacity-80"
        style={{ background: "var(--red)", fontFamily: "'Anton', sans-serif" }}
      >
        Ver Menú
      </a>

      {/* Mobile hamburger */}
      <button
        className="md:hidden flex flex-col gap-1.5"
        onClick={() => setOpen(!open)}
        aria-label="Menú"
      >
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="block w-6 h-0.5"
            style={{ background: "var(--dark)" }}
          />
        ))}
      </button>

      {/* Mobile menu */}
      {open && (
        <div
          className="absolute top-full left-0 right-0 flex flex-col items-center gap-6 py-8 border-t-2 md:hidden"
          style={{
            background: "var(--cream)",
            borderColor: "var(--dark)",
          }}
        >
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-lg uppercase tracking-widest"
              style={{ fontFamily: "'Anton', sans-serif", color: "var(--dark)" }}
              onClick={() => setOpen(false)}
            >
              {l.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
