import {
  NavLink
} from "react-router-dom"

import {
  ArrowRight,
  Code2,
  Construction,
  Headphones,
  ShieldCheck,
  Router
} from "lucide-react"

export default function Enterprices() {
  return (
    <section id="empresas" className="overflow-hidden bg-blue py-20 text-white sm:py-24">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-20 lg:px-8">
        <div>
          <p className="mb-4 text-xs font-extrabold uppercase tracking-[0.22em] text-yellow">
            SOLUCIONES PARA EMPRESAS
          </p>
          <h2 className="text-balance text-4xl font-extrabold leading-[1.05] tracking-[-0.06em] sm:text-5xl">
            Tecnología para que tu negocio avance.
          </h2>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-white/75">
            Desarrollamos software a la medida para empresas de cualquier giro y ofrecemos redes, asesoría y equipamiento especializado para ISPs.
          </p>
          <NavLink to="/contacto" className="mt-8 inline-flex items-center gap-2 rounded-full bg-yellow px-6 py-4 text-sm font-extrabold text-primary transition-transform hover:-translate-y-0.5">
            Hablemos de tu proyecto <ArrowRight aria-hidden="true" size={17} />
          </NavLink>
          <div className="mt-12 flex items-center gap-3 text-sm font-semibold text-white/75">
            <ShieldCheck aria-hidden="true" className="text-green" size={20} /> Un solo equipo, de principio a operación.
          </div>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <article className="provider-card rounded-2xl border border-white/15 bg-white/[0.07] p-5 transition-colors hover:bg-white/[0.12] sm:p-6">
            <span className={`mb-7 grid size-11 place-items-center rounded-xl bg-yellow text-primary`}>
              <Code2 aria-hidden="true" size={21} />
            </span>
            <h3 className="text-lg font-bold">
              Desarrollo de software
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-white/65">
              Sistemas, plataformas y soluciones digitales a la medida para negocios de cualquier giro.
            </p>
          </article>
          
          <article className="provider-card rounded-2xl border border-white/15 bg-white/[0.07] p-5 transition-colors hover:bg-white/[0.12] sm:p-6">
            <span className={`mb-7 grid size-11 place-items-center rounded-xl bg-green text-primary'`}>
              <Construction aria-hidden="true" size={21} />
            </span>
            <h3 className="text-lg font-bold">
              Construcción de red
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-white/65">
              Diseño, despliegue y expansión de infraestructura de fibra óptica para ISPs.
            </p>
          </article>

          <article className="provider-card rounded-2xl border border-white/15 bg-white/[0.07] p-5 transition-colors hover:bg-white/[0.12] sm:p-6">
            <span className={`mb-7 grid size-11 place-items-center rounded-xl bg-white text-blue`}>
              <Headphones aria-hidden="true" size={21} />
            </span>
            <h3 className="text-lg font-bold">
              Asesoría especializada
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-white/65">
              Acompañamiento técnico y estratégico para empresas y proveedores de internet
            </p>
          </article>

          <article className="provider-card rounded-2xl border border-white/15 bg-white/[0.07] p-5 transition-colors hover:bg-white/[0.12] sm:p-6">
            <span className={`mb-7 grid size-11 place-items-center rounded-xl bg-red text-white`}>
              <Router aria-hidden="true" size={21} />
            </span>
            <h3 className="text-lg font-bold">
              Equipamiento ISP
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-white/65">
              Routers, OLT, ONT, accesorios y tecnología lista para conectar.
            </p>
          </article>
        </div>
      </div>
    </section>
  )
}