import { useState, useMemo } from "react";

export default function Cobertura() {
  const [q, setQ] = useState("");

  return (
    <section id="cobertura" className="bg-[#123B66]">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 py-24">
        <div className="text-center">
          <h2 className="text-3xl sm:text-4xl font-semibold text-white">Cobertura</h2>
          <p className="mt-3 text-white/80">
            Envíos a todo México con tiempos y tarifas según zona. Consulta disponibilidad por estado.
          </p>
        </div>

        {/* Top: “mapa” de muestra + bullets */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <div className="aspect-[16/9] w-full rounded-xl bg-white/10 flex items-center justify-center">
              <span className="text-white/70">Mapa de cobertura (muestra)</span>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <h3 className="text-white font-semibold">Información rápida</h3>
            <ul className="mt-3 space-y-2 text-white/90">
              <li>• Recolecciones programadas y bajo demanda en zonas disponibles.</li>
              <li>• Ventanas de entrega y seguimiento en tiempo real.</li>
              <li>• Zonas extendidas disponibles (consulta tiempos y costos).</li>
            </ul>

            <div className="mt-6">
              <label htmlFor="buscar" className="sr-only">Buscar estado</label>
              <input
                id="buscar"
                placeholder="Buscar estado…"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                className="w-full rounded-lg bg-white text-slate-900 placeholder-slate-400
                           border border-white/10 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#F97316]"
              />
              <p className="mt-2 text-sm text-white/70">
                Escribe para filtrar. Ej.: “nuevo”, “veracruz”, “baja”.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}