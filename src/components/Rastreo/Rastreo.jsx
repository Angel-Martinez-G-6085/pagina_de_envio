import { useState } from "react";

export default function Rastreo() {
    const [guide, setGuide] = useState("");
  return (
    <section id="rastreo" className="bg-[#F8FAFC]">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 py-24">
        <div className="text-center">
          <h2 className="text-3xl sm:text-4xl font-semibold text-slate-900">Rastreo</h2>
          <p className="mt-3 text-slate-600">
            Ingresa tu número de guía para consultar el estado del envío.
          </p>
        </div>

        <form
          className="mt-10 max-w-2xl mx-auto"
          onSubmit={(e) => {
            e.preventDefault();
            alert("Rastreo de muestra — integra tu API aquí.");
          }}
        >
          <label htmlFor="guide" className="sr-only">Número de guía</label>
          <div className="flex flex-col sm:flex-row items-stretch gap-3">
            <input
              id="guide"
              placeholder="Ej. MX1234-ABCD"
              value={guide}
              onChange={(e) => setGuide(e.target.value)}
              className="flex-1 rounded-lg border border-slate-300 bg-white
                         px-4 py-3 text-slate-900 placeholder-slate-400
                         focus:outline-none focus:ring-2 focus:ring-[#F97316]"
            />
            <button
              type="submit"
              disabled={!guide.trim()}
              className={`rounded-lg px-5 py-3 text-sm font-semibold text-white
                         ${guide.trim()
                           ? "bg-[#F97316] hover:bg-[#EA580C] focus:outline-none focus:ring-2 focus:ring-[#F97316]"
                           : "bg-slate-300 cursor-not-allowed"}`}
            >
              Rastrear
            </button>
          </div>
          <p className="mt-2 text-sm text-slate-500">Demo visual. Acepta letras, números y guiones.</p>
        </form>
      </div>
    </section>
  )
}