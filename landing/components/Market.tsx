const rows = [
  { country: "Brasil", flag: "🇧🇷", vehicles: "45M", market: "$2.8B" },
  { country: "México", flag: "🇲🇽", vehicles: "28M", market: "$1.8B" },
  { country: "Colombia", flag: "🇨🇴", vehicles: "15M", market: "$500M" },
  { country: "Argentina", flag: "🇦🇷", vehicles: "12M", market: "$400M" },
];

export function Market() {
  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
          Mercado y oportunidad
        </h2>
        <p className="text-lg text-slate-600 mb-8">
          TAM LatAm: <strong className="text-fixo-primary">$8B USD</strong>. Cero competencia real en mantenimiento predictivo.
        </p>
        <div className="overflow-x-auto rounded-xl border border-slate-200 shadow-sm">
          <table className="w-full min-w-[320px] text-left">
            <thead>
              <tr className="bg-slate-100 border-b border-slate-200">
                <th className="px-4 py-3 font-semibold text-slate-700">País</th>
                <th className="px-4 py-3 font-semibold text-slate-700">Vehículos</th>
                <th className="px-4 py-3 font-semibold text-slate-700">Market size</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={i} className="border-b border-slate-100 last:border-0 hover:bg-slate-50">
                  <td className="px-4 py-3">
                    <span className="mr-2">{r.flag}</span>
                    {r.country}
                  </td>
                  <td className="px-4 py-3 font-mono text-slate-700">{r.vehicles}</td>
                  <td className="px-4 py-3 font-mono text-fixo-primary font-medium">{r.market}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-6 text-slate-600 text-sm">
          Total: 100M+ vehículos · Crecimiento vehicular Colombia 27.6% anual (2024) · Manizales +109% ventas H1 2025.
        </p>
      </div>
    </section>
  );
}
