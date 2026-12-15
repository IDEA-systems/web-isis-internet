import {
  Code2,
  Network,
  Router
} from "lucide-react";

export default function Solutions() {
  return (
    <section className="bg-gray-50 py-10 lg:py-20 lg:px-0 px-5">
      <div className="mx-auto max-w-7xl">
        <div>
          <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.2em] text-blue">LO QUE HACEMOS</p>
          <h2 className="text-balance lg:text-5xl text-3xl font-extrabold tracking-[-0.055em] text-primary">
            Soluciones para hogares, empresas y proveedores.
          </h2>
        </div>
        <div className="mt-9 grid gap-5 md:grid-cols-3">
          <article className="rounded-2xl border border-primary/10 bg-white p-6 sm:p-8">
            <div className="mb-5 grid size-12 place-items-center rounded-2xl bg-blue/10 text-blue">
              <Router aria-hidden="true" size={23} />
            </div>
            <h3 className="text-xl font-extrabold text-primary">Para hogares</h3>
            <p className="mt-3 text-sm leading-relaxed text-primary/65">
              Internet de fibra y televisión para estudiar, trabajar y disfrutar en casa, con atención cercana cuando la necesitas.
            </p>
          </article>
          <article className="rounded-2xl border border-primary/10 bg-white p-6 sm:p-8">
            <div className="mb-5 grid size-12 place-items-center rounded-2xl bg-green/10 text-green">
              <Code2 aria-hidden="true" size={23} />
            </div>
            <h3 className="text-xl font-extrabold text-primary">Para empresas</h3>
            <p className="mt-3 text-sm leading-relaxed text-primary/65">
              Internet dedicado para empresas que necesitan más con soporte y atencion especializada.
            </p>
          </article>
          <article className="rounded-2xl border border-primary/10 bg-white p-6 sm:p-8">
            <div className="mb-5 grid size-12 place-items-center rounded-2xl bg-green/10 text-green">
              <Network aria-hidden="true" size={23} />
            </div>
            <h3 className="text-xl font-extrabold text-primary">Para proveedores de internet</h3>
            <p className="mt-3 text-sm leading-relaxed text-primary/65">
              Construcción y expansión de redes, asesoría técnica y equipamiento especializado para ISPs.
            </p>
          </article>
        </div>
      </div>
    </section>
  )
}