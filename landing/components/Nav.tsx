"use client";

import { useState } from "react";
import Link from "next/link";

export function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-50/90 backdrop-blur-md border-b border-slate-200/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
        <Link href="#" className="flex items-center gap-2">
          <span className="text-2xl font-bold text-fixo-primary">FIXO</span>
          <span className="text-xs text-slate-500 hidden sm:inline">Simply Smart Car Care</span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <a href="#problema" className="text-slate-600 hover:text-fixo-primary transition">El problema</a>
          <a href="#solucion" className="text-slate-600 hover:text-fixo-primary transition">La solución</a>
          <a href="#producto" className="text-slate-600 hover:text-fixo-primary transition">Producto</a>
          <a href="#contacto" className="text-slate-600 hover:text-fixo-primary transition">Contacto</a>
          <a
            href="#contacto"
            className="bg-fixo-primary text-white px-4 py-2 rounded-lg font-medium hover:bg-teal-800 transition"
          >
            Unirse / Invertir
          </a>
        </div>

        <button
          type="button"
          className="md:hidden p-2"
          onClick={() => setOpen(!open)}
          aria-label="Menú"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {open ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 py-4 flex flex-col gap-3">
          <a href="#problema" onClick={() => setOpen(false)} className="text-slate-600 hover:text-fixo-primary">El problema</a>
          <a href="#solucion" onClick={() => setOpen(false)} className="text-slate-600 hover:text-fixo-primary">La solución</a>
          <a href="#producto" onClick={() => setOpen(false)} className="text-slate-600 hover:text-fixo-primary">Producto</a>
          <a href="#contacto" onClick={() => setOpen(false)} className="text-slate-600 hover:text-fixo-primary">Contacto</a>
          <a href="#contacto" onClick={() => setOpen(false)} className="bg-fixo-primary text-white px-4 py-2 rounded-lg text-center font-medium">
            Unirse / Invertir
          </a>
        </div>
      )}
    </nav>
  );
}
