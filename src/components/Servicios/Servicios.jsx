export default function Servicios() {
  return (

    <section id="servicios" className="bg-gray-900">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 py-24">
            <div className="text-center">
                <h2 className="text-3xl sm:text-4xl font-semibold text-white">Servicios</h2>
            <   p className="mt-4 text-white/80">
                    Envíos confiables en todo México: recolección puntual, entregas seguras y seguimiento en tiempo real.
                </p>
            </div>

            <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
                { t: 'Paquetería nacional', d: 'Entregas terrestres a todo el país con SLA medido.' },
                { t: 'Última milla', d: 'Cobertura urbana y suburbana con ventanas de entrega.' },
                { t: 'E-commerce', d: 'Integración con tiendas y notificaciones al cliente final.' },
                { t: 'Recolecciones', d: 'Programadas o bajo demanda desde tu almacén u oficina.' },
                { t: 'Carga consolidada', d: 'Optimización de costos para múltiples destinos.' },
                { t: 'Seguridad y seguro', d: 'Cadena de custodia y pólizas para mercancía.' },
            ].map((s) => (
                <div key={s.t} className="rounded-xl border border-white/10 bg-white/5 p-6">
                <h3 className="text-xl font-semibold text-white">{s.t}</h3>
                <p className="mt-2 text-white/80">{s.d}</p>
                <a href="#contacto" className="mt-4 inline-flex items-center text-sm font-semibold text-white hover:text-white/90">
                    Saber más →
                </a>
                </div>
            ))}
            </div>
        </div>
    </section>
  )
}