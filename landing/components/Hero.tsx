export function Hero() {
  return (
    <section className="pt-28 pb-20 sm:pt-36 sm:pb-28 px-4 bg-gradient-to-b from-teal-50 to-slate-50">
      <div className="max-w-4xl mx-auto text-center">
        <p className="text-fixo-primary font-semibold text-sm uppercase tracking-wider mb-4">
          El Uber del Mantenimiento Vehicular
        </p>
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-slate-900 tracking-tight mb-6">
          Tu mecánico digital{" "}
          <span className="text-fixo-primary">24/7</span>
        </h1>
        <p className="text-xl text-slate-600 max-w-2xl mx-auto mb-4">
          IA predictiva que anticipa fallas. Chat experto en tu bolsillo. Diagnóstico por foto y audio. 
          Red de talleres certificados. <strong className="text-slate-800">40% ahorro</strong> vs mantenimiento reactivo.
        </p>
        <p className="text-slate-500 text-sm mb-10">
          El próximo unicornio LatAm · Manizales → Colombia → LatAm
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#contacto"
            className="inline-flex items-center justify-center bg-fixo-primary text-white px-8 py-4 rounded-xl font-semibold hover:bg-teal-800 transition shadow-lg shadow-teal-900/20"
          >
            Quiero probar FIXO
          </a>
          <a
            href="#solucion"
            className="inline-flex items-center justify-center border-2 border-slate-300 text-slate-700 px-8 py-4 rounded-xl font-semibold hover:border-fixo-primary hover:text-fixo-primary transition"
          >
            Ver cómo funciona
          </a>
        </div>
        <p className="mt-8 text-sm text-amber-700 bg-amber-50 border border-amber-200 rounded-lg inline-block px-4 py-2">
          Oportunidad: mercado de <strong>$8B USD</strong> en LatAm sin explotar
        </p>
      </div>
    </section>
  );
}
