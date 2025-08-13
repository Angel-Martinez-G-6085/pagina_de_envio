export default function CTA() {
  return (
    <section id="cta" className="bg-[#123B66]">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 py-16 text-center">
        <h3 className="text-2xl sm:text-3xl font-semibold text-white">
          ¿Listo para optimizar tus envíos?
        </h3>
        <p className="mt-3 text-white/80">
          Cobertura nacional, seguridad y seguimiento en tiempo real.
        </p>
        <div className="mt-6 flex items-center justify-center gap-3">
          <a
            href="#contacto"
            className="rounded-lg bg-[#F97316] hover:bg-[#EA580C] px-5 py-3 text-sm font-semibold text-white
                       focus:outline-none focus:ring-2 focus:ring-[#F97316]"
          >
            Cotiza ahora
          </a>
          <a href="#rastreo" className="text-sm font-semibold text-white">
            Rastrea tu guía →
          </a>
        </div>
      </div>
    </section>
  );
}