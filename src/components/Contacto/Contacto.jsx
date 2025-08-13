// src/components/ContactSection.jsx
export default function Contacto() {
  return (
    <section id="contacto" className="bg-[#0B1220]">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 py-24">
        <div className="text-center">
          <h2 className="text-3xl sm:text-4xl font-semibold text-white">Contacto</h2>
          <p className="mt-3 text-white/80">
            Cuéntanos tu necesidad de envío y te respondemos pronto.
          </p>
        </div>

        <form
          className="mt-10 mx-auto max-w-2xl space-y-4"
          onSubmit={(e) => {
            e.preventDefault()
            alert("Mensaje enviado (demo). Integra tu backend o servicio de correo.")
          }}
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              required
              placeholder="Nombre"
              className="rounded-lg bg-white/5 text-white placeholder-white/60
                         border border-white/10 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#F97316]"
            />
            <input
              required
              type="email"
              placeholder="Email"
              className="rounded-lg bg-white/5 text-white placeholder-white/60
                         border border-white/10 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#F97316]"
            />
          </div>

          <input
            placeholder="Teléfono (opcional)"
            className="w-full rounded-lg bg-white/5 text-white placeholder-white/60
                       border border-white/10 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#F97316]"
          />

          <textarea
            required
            rows={5}
            placeholder="Mensaje"
            className="w-full rounded-lg bg-white/5 text-white placeholder-white/60
                       border border-white/10 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#F97316]"
          />

          <div className="flex items-center justify-between gap-3">
            <button
              type="submit"
              className="rounded-lg bg-[#F97316] hover:bg-[#EA580C]
                         px-5 py-3 text-sm font-semibold text-white
                         focus:outline-none focus:ring-2 focus:ring-[#F97316]"
            >
              Enviar
            </button>

            <div className="text-sm text-white/70">
              ¿Prefieres WhatsApp? <a href="#" className="underline text-white">Escríbenos</a>
            </div>
          </div>
        </form>
      </div>
    </section>
  )
}