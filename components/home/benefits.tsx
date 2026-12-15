import { 
  DollarSign, 
  Network, 
  Wifi, 
  Wrench 
} from "lucide-react";

export default function Benefits() {
  return (
    <section id="nosotros" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid grid-cols-1 gap-5">
          <div>
            <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.2em] text-red">MÁS QUE INTERNET</p>
            <h2 className="text-balance text-4xl font-extrabold tracking-[-0.055em] text-primary sm:text-5xl">Conexiones hechas para durar.</h2>
          </div>
          <p className="text-base leading-relaxed text-primary/65">
            Creemos que una buena conexión abre puertas. Por eso combinamos atención cercana, experiencia técnica y tecnología confiable para acompañarte en cada etapa. Además nos precoupamos por tu economía es por ello que no cobramos recargos por no realizar pagos a tiempo, ademas ofrecemos prorrogas a nuestros clientes, para evitar que se queden sin conexión.
          </p>
        </div>
        <div className="mt-10 grid sm:grid-cols-4">
          <div className="flex items-center gap-4 py-6 sm:pr-6">
            <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-blue/10 text-blue">
              <Wifi aria-hidden="true" size={22} />
            </span>
            <span>
              <strong className="block text-sm font-extrabold text-primary">Conexión estable</strong>
              <span className="mt-1 block text-xs text-primary/55">Rendimiento que acompaña.</span>
            </span>
          </div>
          <div className="flex items-center gap-4 py-6 sm:px-6">
            <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-yellow/25 text-primary">
              <Wrench aria-hidden="true" size={22} />
            </span>
            <span>
              <strong className="block text-sm font-extrabold text-primary">Soporte cercano</strong>
              <span className="mt-1 block text-xs text-primary/55">Personas listas para ayudarte.</span>
            </span>
          </div>
          <div className="flex items-center gap-4 py-6 sm:pl-6">
            <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-green/15 text-green">
              <Network aria-hidden="true" size={22} />
            </span>
            <span>
              <strong className="block text-sm font-extrabold text-primary">Tecnología confiable</strong>
              <span className="mt-1 block text-xs text-primary/55">Diseñada para seguir creciendo.</span>
            </span>
          </div>
          <div className="flex items-center gap-4 py-6 sm:pl-6">
            <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-red/15 text-red">
              <DollarSign aria-hidden="true" size={22} />
            </span>
            <span>
              <strong className="block text-sm font-extrabold text-primary">Sin cargos adicionales</strong>
              <span className="mt-1 block text-xs text-primary/55">Pagas solo si lo usas</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}