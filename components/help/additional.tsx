import { 
  CircleAlert, 
  Tv, 
  Wifi 
} from "lucide-react";

export default function Additional() {
  return (
    <section className="bg-white lg:py-20 py-10 lg:px-0 px-5">
      <div className="mx-auto max-w-7xl">
        <div className="mb-9">
          <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.2em] text-red">
            INTERNET + TELEVISIÓN
          </p>
          <h2 className="text-balance text-3xl font-extrabold tracking-[-0.055em] text-primary sm:text-4xl">
            Costos y condiciones de televisión
          </h2>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <article className="rounded-[1.75rem] border border-primary/10 p-6 sm:p-8">
            <div className="mb-6 grid size-12 place-items-center rounded-2xl bg-blue/10 text-blue">
              <Tv aria-hidden="true" size={24} />
            </div>
            <h3 className="text-xl font-extrabold text-primary">
              Licencia de la aplicación
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-primary/65">
              La televisión se integra mediante aplicaciones de listas de reproducción que requieren una licencia para funcionar.
            </p>
            <p className="mt-6 text-3xl font-extrabold tracking-[-0.05em] text-blue">
              MXN $100.00–$300.00
            </p>
            <p className="mt-2 text-sm leading-relaxed text-primary/60">
              Por licencia. Tiene vigencia de 1 año y funciona en un solo dispositivo.
            </p>
          </article>
          <article className="rounded-[1.75rem] border border-primary/10 p-6 sm:p-8">
            <div className="mb-6 grid size-12 place-items-center rounded-2xl bg-red/10 text-red">
              <CircleAlert aria-hidden="true" size={24} />
            </div>
            <h3 className="text-xl font-extrabold text-primary">
              Televisión adicional
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-primary/65">
              El servicio de televisión extra cuesta por dispositivo:
            </p>
            <p className="mt-2 text-3xl font-extrabold tracking-[-0.05em] text-primary">
              MXN $50.00 <span className="text-base font-semibold tracking-normal text-primary/60">al mes</span>
            </p>
            <p className="mt-4 text-sm leading-relaxed text-primary/65">
              Si tu paquete ya incluye televisión, el precio mensual de tu paquete no cambia. El cargo solo aplica cuando contratas dispositivos de televisión extra.
            </p>
          </article>
        </div>
        <div className="mt-5 flex items-start gap-4 rounded-2xl bg-[#f6f9fc] p-5 sm:p-6">
          <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-blue/10 text-blue">
            <Wifi aria-hidden="true" size={22} />
          </span>
          <div>
            <h3 className="font-extrabold text-primary">
              La televisión requiere internet
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-primary/65">
              La televisión no se puede contratar por separado: necesitas contar con un servicio de internet. El internet sí puede contratarse por sí solo.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}