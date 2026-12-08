import { ArrowRight, Clock3, Mail, MapPin, Phone } from 'lucide-react'
import { Footer, Header } from '@/components/landing-page'

const contactDetails = [
  { icon: Mail, label: 'Correo', value: 'contacto@isisinternet.com', href: 'mailto:contacto@isisinternet.com', color: 'text-blue' },
  { icon: Phone, label: 'Teléfono', value: '+52 1 937 228 6860', href: 'tel:+5219372286860', color: 'text-green' },
  { icon: MapPin, label: 'Dirección', value: 'Avenida Lázaro Cárdenas, Colonia Centro, Frente a Bodega Aurrera, Cárdenas Tabasco México.', href: undefined, color: 'text-red' },
]

export function ContactPage() {
  return (
    <>
      <Header />
      <main>
        <section className="bg-white">
          <div className="mx-auto max-w-7xl px-5 py-14 sm:py-20 lg:px-8">
            <div className="max-w-3xl">
              <p className="mb-4 text-xs font-extrabold uppercase tracking-[0.2em] text-green">CONTACTO</p>
              <h1 className="text-balance text-4xl font-extrabold leading-[1.02] tracking-[-0.07em] text-primary sm:text-5xl lg:text-6xl">
                Conectemos con lo que sigue.
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-primary/65 sm:text-lg">
                Cuéntanos si buscas internet para tu hogar, software para tu empresa o soluciones para tu red. Aquí encontrarás nuestros datos y horarios de atención.
              </p>
            </div>

            <div className="mt-10 grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
              <section aria-labelledby="contact-details-title" className="rounded-[2rem] bg-[#f6f9fc] p-6 sm:p-9">
                <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.2em] text-blue">ESTAMOS PARA AYUDARTE</p>
                <h2 id="contact-details-title" className="text-3xl font-extrabold tracking-[-0.055em] text-primary sm:text-4xl">
                  Información de contacto
                </h2>
                <dl className="mt-7 flex flex-col gap-3">
                  {contactDetails.map(({ icon: Icon, label, value, href, color }) => (
                    <div key={label} className="flex items-center gap-4 rounded-2xl bg-white p-4 sm:p-5">
                      <Icon aria-hidden="true" className={`shrink-0 ${color}`} size={20} />
                      <div>
                        <dt className="text-xs font-semibold text-primary/55">{label}</dt>
                        <dd className="mt-1 break-words font-bold text-primary">
                          {href ? (
                            <a className="rounded-sm hover:text-blue focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring" href={href}>
                              {value}
                            </a>
                          ) : value}
                        </dd>
                      </div>
                    </div>
                  ))}
                </dl>
              </section>

              <aside aria-labelledby="hours-title" className="flex flex-col justify-between gap-8 rounded-[2rem] bg-primary p-6 text-white sm:p-9">
                <div>
                  <span className="mb-6 grid size-12 place-items-center rounded-2xl bg-yellow text-primary">
                    <Clock3 aria-hidden="true" size={22} />
                  </span>
                  <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.2em] text-yellow">HORARIO DE ATENCIÓN</p>
                  <h2 id="hours-title" className="text-3xl font-extrabold tracking-[-0.055em] sm:text-4xl">Estamos para ayudarte.</h2>
                  <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/70">
                    Estos son nuestros horarios de atención para consultas y orientación.
                  </p>
                </div>
                <dl className="flex flex-col gap-5 border-t border-white/15 pt-6 text-sm sm:flex-row sm:justify-between">
                  <div>
                    <dt className="font-bold">Lunes a viernes</dt>
                    <dd className="mt-1 text-white/70">8:00 a. m. – 6:00 p. m.</dd>
                  </div>
                  <div>
                    <dt className="font-bold">Sábados</dt>
                    <dd className="mt-1 text-white/70">9:00 a. m. – 1:00 p. m.</dd>
                  </div>
                </dl>
              </aside>
            </div>

            <a href="/#internet" className="mt-8 inline-flex items-center gap-2 rounded-full bg-blue px-6 py-4 text-sm font-bold text-white transition-transform hover:-translate-y-0.5">
              Ver planes de internet <ArrowRight aria-hidden="true" size={17} />
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
