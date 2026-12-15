import { 
  DollarSign, 
  Headphones, 
  ShieldCheck 
} from "lucide-react"

export default function Compromise() {
  return (
    <section className="bg-white lg:py-20 py-10 lg:px-0 px-5">
      <div className="mx-auto max-w-7xl">
        <div>
          <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.2em] text-red">NUESTRO COMPROMISO</p>
          <h2 className="text-balance lg:text-5xl text-3xl font-extrabold tracking-[-0.055em] text-primary">
            Una conexión que va más allá de la red.
          </h2>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          <article className="rounded-2xl border border-primary/10 p-6">
            <ShieldCheck aria-hidden="true" className="mb-5 text-blue" size={24} />
            <h3 className="font-extrabold text-primary">
              Conexiones confiables
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-primary/65">
              Tecnología de fibra óptica pensada para mantener hogares y redes conectados.
            </p>
          </article>

          <article className="rounded-2xl border border-primary/10 p-6">
            <Headphones aria-hidden="true" className="mb-5 text-blue" size={24} />
            <h3 className="font-extrabold text-primary">
              Acompañamiento cercano
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-primary/65">
              Atención y asesoría para ayudarte a encontrar la solución adecuada.
            </p>
          </article>

          <article className="rounded-2xl border border-primary/10 p-6">
            <DollarSign aria-hidden="true" className="mb-5 text-blue" size={24} />
            <h3 className="font-extrabold text-primary">
              Sin recargos excesivos
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-primary/65">
              No cobramos recargos por falta de pago, si necesitas seguir conectado podemos llegar a un acuerdo.
            </p>
          </article>
        </div>
      </div>
    </section>
  )
}