import { MapPinIcon, PhoneIcon, EnvelopeIcon } from "@heroicons/react/24/outline";

export default function Footer() {
  return (
    <footer className="bg-[#0B1220]">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          <div>
            <h4 className="text-white font-semibold">Logística MX</h4>
            <p className="mt-2 text-white/70 text-sm">
              Envíos confiables en todo México para tu negocio.
            </p>
            <div className="mt-4 space-y-2 text-white/80 text-sm">
              <p className="flex items-center gap-2">
                <MapPinIcon className="h-4 w-4" /> CDMX, México
              </p>
              <p className="flex items-center gap-2">
                <PhoneIcon className="h-4 w-4" /> +52 (55) 0000 0000
              </p>
              <p className="flex items-center gap-2">
                <EnvelopeIcon className="h-4 w-4" /> hola@logisticamx.com
              </p>
            </div>
          </div>

          <div>
            <h5 className="text-white font-semibold">Navegación</h5>
            <ul className="mt-3 space-y-2 text-sm">
              {[
                { n: "Servicios", h: "#servicios" },
                { n: "Cobertura", h: "#cobertura" },
                { n: "Rastreo", h: "#rastreo" },
                { n: "Contacto", h: "#contacto" },
              ].map((i) => (
                <li key={i.n}>
                  <a className="text-white/80 hover:text-white" href={i.h}>
                    {i.n}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h5 className="text-white font-semibold">Legal</h5>
            <ul className="mt-3 space-y-2 text-sm">
              <li><a href="#" className="text-white/80 hover:text-white">Términos y condiciones</a></li>
              <li><a href="#" className="text-white/80 hover:text-white">Privacidad</a></li>
              <li><a href="#" className="text-white/80 hover:text-white">Facturación</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-center text-xs text-white/60">
          © {new Date().getFullYear()} Logística MX. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  );
}