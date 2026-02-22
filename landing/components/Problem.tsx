export function Problem() {
  const points = [
    "5 horas/mes perdidas en talleres",
    "Reparaciones sorpresa evitables",
    "Estafas mecánicas por desconocimiento",
    "Cero predicción de fallas futuras",
  ];

  return (
    <section id="problema" className="py-20 px-4 bg-white">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
          El problema masivo
        </h2>
        <p className="text-lg text-slate-600 mb-10 max-w-2xl">
          <strong className="text-slate-800">15 millones de colombianos</strong> pierden en promedio{" "}
          <strong className="text-fixo-primary">$2.5 millones/año</strong> por:
        </p>
        <ul className="grid sm:grid-cols-2 gap-4">
          {points.map((text, i) => (
            <li
              key={i}
              className="flex items-start gap-3 p-4 rounded-xl bg-red-50 border border-red-100"
            >
              <span className="text-red-500 font-bold shrink-0">✕</span>
              <span className="text-slate-700">{text}</span>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-slate-600 text-center">
          Sin datos, sin predicción, sin confianza. <strong>FIXO cambia las reglas.</strong>
        </p>
      </div>
    </section>
  );
}
