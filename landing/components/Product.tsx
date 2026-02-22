export function Product() {
  const items = [
    { title: "FallasPredictor IA", desc: "Anticipa averías 6-12 meses con alta precisión. Algoritmos para condiciones tropicales. Integra kilometraje, tiempo, clima y combustible." },
    { title: "Doctor Digital", desc: "Chat IA especializado. Ej: \"Mi carro vibra al frenar\" → en ~30 segundos diagnóstico orientativo (ej. discos empeñados)." },
    { title: "Diagnóstico multimedia", desc: "Foto-diagnóstico, audio-análisis entre 10K+ sonidos, video-consulta con mecánicos certificados on-demand." },
    { title: "Simulador financiero", desc: "\"Si no cambias pastillas hoy ($65K), en 2 meses: discos dañados +$180K = 380% más caro.\" Ahorro visible y claro." },
  ];

  return (
    <section id="producto" className="py-20 px-4 bg-slate-50">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
          Producto y tecnología
        </h2>
        <p className="text-lg text-slate-600 mb-10">
          Core features que diferencian a FIXO de talleres tradicionales y apps genéricas.
        </p>
        <div className="grid sm:grid-cols-2 gap-6">
          {items.map((item, i) => (
            <div key={i} className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm">
              <h3 className="font-bold text-fixo-primary mb-2">{item.title}</h3>
              <p className="text-slate-600 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
