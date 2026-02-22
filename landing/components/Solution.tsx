export function Solution() {
  const features = [
    {
      icon: "🤖",
      title: "IA Predictiva",
      desc: "Anticipa fallas 6-12 meses con alta precisión. Algoritmos entrenados para condiciones tropicales de Colombia.",
    },
    {
      icon: "📱",
      title: "Chat mecánico 24/7",
      desc: "Doctor digital en tu bolsillo. Describe el síntoma y en segundos obtén un diagnóstico orientativo.",
    },
    {
      icon: "📸",
      title: "Diagnóstico multimedia",
      desc: "Foto-diagnóstico, audio-análisis de ruidos, video-consulta con mecánicos certificados on-demand.",
    },
    {
      icon: "🔧",
      title: "Red talleres certificados",
      desc: "Talleres verificados y precios en tiempo real. Agenda y paga desde la app.",
    },
    {
      icon: "💰",
      title: "40% ahorro",
      desc: "Mantenimiento preventivo inteligente vs reactivo. Simulador: \"Si no cambias X hoy, en 2 meses pagas 3x más\".",
    },
  ];

  return (
    <section id="solucion" className="py-20 px-4 bg-gradient-to-b from-slate-50 to-teal-50/30">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
          La solución disruptiva: <span className="text-fixo-primary">FIXO</span>
        </h2>
        <p className="text-lg text-slate-600 mb-12 max-w-2xl">
          Tecnología y datos al servicio del conductor. Menos sorpresas, más control y ahorro.
        </p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <div
              key={i}
              className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-md hover:border-teal-200 transition"
            >
              <span className="text-3xl mb-3 block">{f.icon}</span>
              <h3 className="font-bold text-slate-900 mb-2">{f.title}</h3>
              <p className="text-slate-600 text-sm">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
