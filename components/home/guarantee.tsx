import { 
  ShieldCheck 
} from "lucide-react";

export default function Guarantee() {
  return (
    <section aria-labelledby="service-guarantee-title" className="bg-white px-5 py-14 lg:py-16 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 rounded-[2rem] bg-primary px-7 py-10 text-white sm:px-10 sm:py-14 lg:flex-row lg:items-center lg:px-14">
        <div className="max-w-2xl">
          <p className="mb-4 flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.2em] text-yellow">
            <ShieldCheck aria-hidden="true" size={17} />Garantía de servicio
          </p>
          <h2 id="service-guarantee-title" className="text-balance text-3xl font-extrabold leading-tight tracking-[-0.055em] sm:text-4xl">
            Fallas resueltas en menos de 48 horas
          </h2>
          <p>
            Resolvemos las fallas por desconexión en menos de 48hrs o te reenvolsamos los días que permanezcas desconectado.
          </p>
        </div>
      </div>
    </section>
  )
}