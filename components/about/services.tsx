import { 
  ArrowRight, 
  Check, 
  Tv, 
  Wifi
} from "lucide-react";

import { 
  NavLink 
} from "react-router-dom";

const internetFeatures = [
  "Fibra óptica para una conexión estable",
  "Planes para hogares y empresas",
  "Soporte cercano y prórrogas disponibles",
];

const televisionFeatures = [
  "Cuentas IPTV según el plan elegido",
  "Entretenimiento para toda la familia",
  "Internet y televisión en un solo servicio",
];

export default function Services() {
  return (
    <section className="bg-white lg:py-20 py-10 lg:px-0 px-5">
      <div className="mx-auto max-w-7xl">
        <div className="mb-9">
          <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.2em] text-blue">
            NUESTROS SERVICIOS
          </p>
          <h2 className="text-balance lg:text-5xl text-3xl font-extrabold leading-[1.05] tracking-[-0.055em] text-primary sm:text-5xl">
            Todo lo que necesitas para estar conectado.
          </h2>
        </div>

        <div className="grid gap-5 lg:grid-cols-2">
          <article className="relative overflow-hidden rounded-[2rem] bg-[#f6f9fc] p-7 sm:p-10">
            <div className="relative z-10 max-w-md">
              <span className="mb-7 grid size-12 place-items-center rounded-2xl bg-blue/10 text-blue">
                <Wifi aria-hidden="true" size={24} />
              </span>
              <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.2em] text-blue">
                INTERNET DE FIBRA ÓPTICA
              </p>
              <h3 className="text-3xl font-extrabold tracking-[-0.055em] text-primary sm:text-4xl">
                Conecta tu hogar o negocio.
              </h3>
              <p className="mt-4 text-base leading-relaxed text-primary/65">
                Velocidad y estabilidad para estudiar, trabajar, disfrutar contenido y mantener todos tus dispositivos conectados.
              </p>
              <ul className="mt-7 grid gap-3">
                {internetFeatures.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm font-semibold text-primary/75">
                    <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-green/15 text-green">
                      <Check aria-hidden="true" size={13} strokeWidth={3} />
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>
              <NavLink
                to="/contratar"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-extrabold text-white transition-transform hover:-translate-y-0.5"
              >
                Contratar servicios <ArrowRight aria-hidden="true" size={16} />
              </NavLink>
            </div>
          </article>

          <article className="relative overflow-hidden rounded-[2rem] bg-primary p-7 text-white sm:p-10">
            <div className="absolute -right-16 -top-16 size-52 rounded-full border-[28px] border-yellow/15" />
            <div className="relative z-10 max-w-md">
              <span className="mb-7 grid size-12 place-items-center rounded-2xl bg-yellow text-primary">
                <Tv aria-hidden="true" size={24} />
              </span>
              <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.2em] text-yellow">
                TELEVISIÓN IPTV
              </p>
              <h3 className="lg:text-4xl text-3xl font-extrabold tracking-[-0.055em]">
                Disfruta más entretenimiento.
              </h3>
              <p className="mt-4 text-base leading-relaxed text-white/70">
                Complementa tu conexión con cuentas IPTV incluidas según el plan que elijas y comparte momentos de entretenimiento en casa.
              </p>
              <ul className="mt-7 grid gap-3">
                {televisionFeatures.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm font-semibold text-white/80">
                    <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-white/10 text-yellow">
                      <Check aria-hidden="true" size={13} strokeWidth={3} />
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>
              <NavLink
                to="/contratar"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-yellow px-6 py-3.5 text-sm font-extrabold text-primary transition-transform hover:-translate-y-0.5"
              >
                Contratar servicios <ArrowRight aria-hidden="true" size={16} />
              </NavLink>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
