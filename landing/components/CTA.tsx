export function CTA() {
  return (
    <section id="contacto" className="py-20 px-4 bg-fixo-primary text-white">
      <div className="max-w-2xl mx-auto text-center">
        <h2 className="text-3xl sm:text-4xl font-bold mb-4">
          ¿Listo para sumarte a la revolución?
        </h2>
        <p className="text-teal-100 mb-8">
          Pre-seed $500M COP · 8 meses runway Manizales · 1K usuarios + product-market fit. 
          Buscamos inversión y partners estratégicos.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
          <a
            href="mailto:victormanuelgutierrezmarin@gmail.com"
            className="inline-flex items-center justify-center bg-white text-fixo-primary px-6 py-3 rounded-xl font-semibold hover:bg-teal-50 transition"
          >
            📧 Email
          </a>
          <a
            href="https://wa.me/573004363728"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center bg-teal-700 text-white px-6 py-3 rounded-xl font-semibold hover:bg-teal-600 transition border border-teal-400"
          >
            📱 WhatsApp
          </a>
        </div>
        <p className="text-sm text-teal-200">
          Manizales, Colombia · FIXO — Simply Smart Car Care
        </p>
        <p className="mt-4 text-xs text-teal-300">
          El próximo unicornio nace hoy. ¿Estás dentro? 🦄
        </p>
      </div>
    </section>
  );
}
