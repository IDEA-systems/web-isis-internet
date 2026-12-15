import {
  IdCard,
  Mail,
  MapPin,
  Phone
} from "lucide-react"

export default function Requirements() {
  return (
    <section className="bg-gray-50 lg:py-20 py-10 lg:px-0 px-5">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 max-w-2xl">
          <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.2em] text-green">
            LISTA PARA CONTRATAR
          </p>
          <h2 className="text-balance lg:text-5xl text-3xl font-extrabold tracking-[-0.055em] text-primary">
            Prepara estos cuatro requisitos
          </h2>
        </div>
        <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <li className="rounded-2xl border border-primary/10 bg-white p-5 sm:p-6">
            <div className="flex items-center justify-between">
              <span className="grid size-11 place-items-center rounded-xl bg-blue/10 text-blue">
                <IdCard aria-hidden="true" size={21} />
              </span>
              <span className="font-mono text-sm font-bold text-primary/35">01</span>
            </div>
            <h3 className="mt-6 font-extrabold text-primary">
              Identificación oficial
            </h3>
          </li>
          <li className="rounded-2xl border border-primary/10 bg-white p-5 sm:p-6">
            <div className="flex items-center justify-between">
              <span className="grid size-11 place-items-center rounded-xl bg-blue/10 text-blue">
                <Mail aria-hidden="true" size={21} />
              </span>
              <span className="font-mono text-sm font-bold text-primary/35">01</span>
            </div>
            <h3 className="mt-6 font-extrabold text-primary">
              Correo electrónico
            </h3>
          </li>
          <li className="rounded-2xl border border-primary/10 bg-white p-5 sm:p-6">
            <div className="flex items-center justify-between">
              <span className="grid size-11 place-items-center rounded-xl bg-blue/10 text-blue">
                <Phone aria-hidden="true" size={21} />
              </span>
              <span className="font-mono text-sm font-bold text-primary/35">01</span>
            </div>
            <h3 className="mt-6 font-extrabold text-primary">
              Número de teléfono (whatsapp)
            </h3>
          </li>
          <li className="rounded-2xl border border-primary/10 bg-white p-5 sm:p-6">
            <div className="flex items-center justify-between">
              <span className="grid size-11 place-items-center rounded-xl bg-blue/10 text-blue">
                <MapPin aria-hidden="true" size={21} />
              </span>
              <span className="font-mono text-sm font-bold text-primary/35">01</span>
            </div>
            <h3 className="mt-6 font-extrabold text-primary">
              Ubicación del domicilio
            </h3>
          </li>
        </ol>
      </div>
    </section>
  )
}