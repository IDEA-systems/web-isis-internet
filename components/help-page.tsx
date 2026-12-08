import { ArrowRight, CircleAlert, IdCard, Mail, MapPin, Phone, Tv, Wifi } from 'lucide-react'
import { Footer, Header } from '@/components/landing-page'

const requirements = [
  { icon: IdCard, title: 'Identificación oficial', detail: 'INE' },
  { icon: Mail, title: 'Correo electrónico' },
  { icon: Phone, title: 'Número de teléfono' },
  { icon: MapPin, title: 'Ubicación del domicilio' },
]

export function HelpPage() {
  return (
    <>
      <Header />
      <main>
        <section className="bg-white">
          <div className="mx-auto max-w-7xl px-5 py-14 sm:py-20 lg:px-8">
            <p className="mb-4 text-xs font-extrabold uppercase tracking-[0.2em] text-blue">AYUDA Y CONTRATACIÓN</p>
            <h1 className="max-w-3xl text-balance text-4xl font-extrabold leading-15 tracking-[-0.06em] text-primary sm:text-5xl lg:text-6xl">
              Todo lo que necesitas saber para contratar.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-primary/65 sm:text-lg">
              Consulta la cobertura, los costos de televisión y los requisitos antes de solicitar tu servicio.
            </p>
          </div>
        </section>

        <section aria-labelledby="cobertura-title" className="bg-[#f6f9fc] py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="mb-8 max-w-2xl">
              <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.2em] text-blue">INTERNET DE FIBRA</p>
              <h2 id="cobertura-title" className="text-balance text-3xl font-extrabold tracking-[-0.055em] text-primary sm:text-4xl">Cobertura y distancia de instalación</h2>
              <p className="mt-3 text-base leading-relaxed text-primary/65">La contratación depende de la distancia entre tu domicilio y la terminal de fibra más cercana.</p>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <article className="rounded-[1.75rem] bg-primary p-7 text-white sm:p-9">
                <div className="mb-8 grid size-12 place-items-center rounded-2xl bg-white/10 text-white"><Wifi aria-hidden="true" size={24} /></div>
                <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-white/65">Límite regular desde la terminal</p>
                <p className="mt-2 text-5xl font-extrabold tracking-[-0.07em] sm:text-6xl">125 <span className="text-2xl tracking-normal">metros</span></p>
                <p className="mt-4 max-w-lg text-sm leading-relaxed text-white/75">La contratación de internet está sujeta a que tu hogar se encuentre dentro de esta distancia de la terminal más cercana.</p>
              </article>
              <article className="rounded-[1.75rem] border border-primary/10 bg-white p-7 sm:p-9">
                <div className="mb-8 grid size-12 place-items-center rounded-2xl bg-blue/10 text-blue"><MapPin aria-hidden="true" size={24} /></div>
                <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-blue">Distancia máxima permitida</p>
                <p className="mt-2 text-5xl font-extrabold tracking-[-0.07em] text-primary sm:text-6xl">500 <span className="text-2xl tracking-normal">metros</span></p>
                <p className="mt-4 text-sm leading-relaxed text-primary/65">Si tu domicilio está a más de 125 metros, deberás cubrir el costo de los metros extra de fibra óptica necesarios. La distancia total no puede superar los 500 metros.</p>
              </article>
            </div>
          </div>
        </section>

        <section aria-labelledby="television-title" className="bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="mb-8 max-w-2xl">
              <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.2em] text-red">INTERNET + TELEVISIÓN</p>
              <h2 id="television-title" className="text-balance text-3xl font-extrabold tracking-[-0.055em] text-primary sm:text-4xl">Costos y condiciones de televisión</h2>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <article className="rounded-[1.75rem] border border-primary/10 p-6 sm:p-8">
                <div className="mb-6 grid size-12 place-items-center rounded-2xl bg-blue/10 text-blue"><Tv aria-hidden="true" size={24} /></div>
                <h3 className="text-xl font-extrabold text-primary">Licencia de la aplicación</h3>
                <p className="mt-3 text-sm leading-relaxed text-primary/65">La televisión se integra mediante aplicaciones de listas de reproducción que requieren una licencia para funcionar.</p>
                <p className="mt-6 text-3xl font-extrabold tracking-[-0.05em] text-blue">MXN $100.00–$300.00</p>
                <p className="mt-2 text-sm leading-relaxed text-primary/60">Por licencia. Tiene vigencia de 1 año y funciona en un solo dispositivo.</p>
              </article>
              <article className="rounded-[1.75rem] border border-primary/10 p-6 sm:p-8">
                <div className="mb-6 grid size-12 place-items-center rounded-2xl bg-red/10 text-red"><CircleAlert aria-hidden="true" size={24} /></div>
                <h3 className="text-xl font-extrabold text-primary">Televisión adicional</h3>
                <p className="mt-3 text-sm leading-relaxed text-primary/65">El servicio de televisión extra cuesta por dispositivo:</p>
                <p className="mt-2 text-3xl font-extrabold tracking-[-0.05em] text-primary">MXN $50.00 <span className="text-base font-semibold tracking-normal text-primary/60">al mes</span></p>
                <p className="mt-4 text-sm leading-relaxed text-primary/65">Si tu paquete ya incluye televisión, el precio mensual de tu paquete no cambia. El cargo solo aplica cuando contratas dispositivos de televisión extra.</p>
              </article>
            </div>
            <div className="mt-5 flex items-start gap-4 rounded-2xl bg-[#f6f9fc] p-5 sm:p-6">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-blue/10 text-blue"><Wifi aria-hidden="true" size={22} /></span>
              <div>
                <h3 className="font-extrabold text-primary">La televisión requiere internet</h3>
                <p className="mt-1 text-sm leading-relaxed text-primary/65">La televisión no se puede contratar por separado: necesitas contar con un servicio de internet. El internet sí puede contratarse por sí solo.</p>
              </div>
            </div>
          </div>
        </section>

        <section aria-labelledby="requisitos-title" className="bg-[#f6f9fc] py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="mb-8 max-w-2xl">
              <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.2em] text-green">LISTA PARA CONTRATAR</p>
              <h2 id="requisitos-title" className="text-balance text-3xl font-extrabold tracking-[-0.055em] text-primary sm:text-4xl">Prepara estos cuatro requisitos</h2>
            </div>
            <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {requirements.map(({ icon: Icon, title, detail }, index) => (
                <li key={title} className="rounded-2xl border border-primary/10 bg-white p-5 sm:p-6">
                  <div className="flex items-center justify-between">
                    <span className="grid size-11 place-items-center rounded-xl bg-blue/10 text-blue"><Icon aria-hidden="true" size={21} /></span>
                    <span className="font-mono text-sm font-bold text-primary/35">0{index + 1}</span>
                  </div>
                  <h3 className="mt-6 font-extrabold text-primary">{title}</h3>
                  {detail && <p className="mt-1 text-sm text-primary/60">{detail}</p>}
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section aria-labelledby="pagos-title" className="bg-white py-14 sm:py-16">
          <div className="mx-auto grid max-w-7xl gap-4 border-y border-primary/10 px-5 py-8 sm:grid-cols-[0.8fr_1.2fr] sm:items-center lg:px-8">
            <div>
              <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.2em] text-red">PAGOS Y SEGURIDAD</p>
              <h2 id="pagos-title" className="text-2xl font-extrabold tracking-[-0.05em] text-primary sm:text-3xl">Confirma antes de pagar</h2>
            </div>
            <p className="text-base leading-relaxed text-primary/70">Recuerda no entregar pagos a promotores o técnicos sin previo aviso del personal de nuestras oficinas.</p>
          </div>
        </section>

        <section className="px-5 pb-16 lg:px-8">
          <div className="mx-auto flex max-w-7xl flex-col gap-6 rounded-[2rem] bg-blue px-7 py-9 text-white sm:px-10 sm:py-11 lg:flex-row lg:items-center lg:justify-between lg:px-14">
            <div className="max-w-2xl">
              <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.2em] text-white/70">¿TIENES DUDAS?</p>
              <h2 className="text-balance text-3xl font-extrabold tracking-[-0.055em] sm:text-4xl">Estamos para ayudarte.</h2>
              <p className="mt-3 text-sm leading-relaxed text-white/75">Comunícate con nuestro equipo para resolver cualquier pregunta sobre tu servicio.</p>
            </div>
            <a href="/contacto" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-white px-6 py-4 text-sm font-bold text-primary transition-transform hover:-translate-y-0.5">
              Ir a contacto <ArrowRight aria-hidden="true" size={17} />
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
