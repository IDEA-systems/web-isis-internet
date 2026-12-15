import { 
  MapPin 
} from "lucide-react";

import { 
  zones 
} from "@/lib/constants";

export default function Zones() {
  return (
    <section id="zonas" className="bg-gray-50 lg:py-20 py-10 lg:px-0 px-5">
      <div className="mx-auto max-w-7xl">
        <div className="mb-9 max-w-2xl">
          <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.2em] text-blue">ZONAS DISPONIBLES</p>
          <h2 className="text-balance lg:text-5xl text-3xl font-extrabold tracking-[-0.055em] text-primary">
            Encuentra tu zona
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-primary/65">
            Estas son las zonas donde contamos con cobertura. La disponibilidad final puede confirmarse al proporcionar tu ubicación exacta.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {zones.map((zone) => (
            <article
              key={zone}
              className="flex min-h-20 items-center gap-3 rounded-2xl border border-primary/10 bg-white px-4 py-4 transition-transform hover:-translate-y-1"
            >
              <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-blue/10 text-blue">
                <MapPin aria-hidden="true" size={17} />
              </span>
              <h3 className="text-sm font-extrabold leading-tight text-primary">{zone}</h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}