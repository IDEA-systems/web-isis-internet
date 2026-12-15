import {
  MapPin,
  Wifi
} from "lucide-react";

export default function Distance() {
  return (
    <section className="bg-gray-50 lg:py-20 py-10 lg:px-0 px-5">
      <div className="mx-auto max-w-7xl">
        <div className="mb-9">
          <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.2em] text-blue">INTERNET DE FIBRA</p>
          <h2 className="text-balance lg:text-5xl text-3xl font-extrabold tracking-[-0.055em] text-primary">Cobertura y distancia de instalación</h2>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <article className="rounded-[1.75rem] bg-primary p-7 text-white sm:p-9">
            <div className="mb-8 grid size-12 place-items-center rounded-2xl bg-white/10 text-white">
              <Wifi aria-hidden="true" size={24} />
            </div>
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-white/65">
              Límite regular desde la terminal
            </p>
            <p className="mt-2 lg:text-6xl text-3xl font-extrabold tracking-[-0.07em]">
              125 <span className="text-2xl tracking-normal">metros</span>
            </p>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-white/75">
              La contratación de internet está sujeta a que tu hogar se encuentre dentro de esta distancia de la terminal más cercana.
            </p>
          </article>
          <article className="rounded-[1.75rem] border border-primary/10 bg-white p-7 sm:p-9">
            <div className="mb-8 grid size-12 place-items-center rounded-2xl bg-blue/10 text-blue">
              <MapPin aria-hidden="true" size={24} />
            </div>
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-blue">
              Distancia máxima permitida
            </p>
            <p className="mt-2 lg:text-6xl text-3xl font-extrabold tracking-[-0.07em] text-primary">
              500 <span className="text-2xl tracking-normal">metros</span>
            </p>
            <p className="mt-4 text-sm leading-relaxed text-primary/65">
              Si tu domicilio está a más de 125 metros, deberás cubrir el costo de los metros extra de fibra óptica necesarios. La distancia total no puede superar los 500 metros.
            </p>
          </article>
        </div>
      </div>
    </section>
  )
}