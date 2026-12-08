import { ArrowRight, Code2, Headphones, Network, Router, ShieldCheck } from 'lucide-react'
import { Footer, Header } from '@/components/landing-page'

const commitments = [
  {
    icon: ShieldCheck,
    title: 'Conexiones confiables',
    description: 'Tecnología de fibra óptica pensada para mantener hogares y redes conectados.',
  },
  {
    icon: Headphones,
    title: 'Acompañamiento cercano',
    description: 'Atención y asesoría para ayudarte a encontrar la solución adecuada.',
  },
  {
    icon: Network,
    title: 'Soluciones que crecen contigo',
    description: 'Desarrollo de software para empresas de cualquier giro y experiencia técnica para proveedores de internet.'
  },
]

export function AboutPage() {
  return (
    <>
      <Header />
      <main>
        <section className="bg-white">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-14 sm:py-20 lg:grid-cols-[0.95fr_1.05fr] lg:px-8">
            <div className="max-w-xl">
              <p className="mb-4 text-xs font-extrabold uppercase tracking-[0.2em] text-green">QUIÉNES SOMOS</p>
              <h1 className="text-balance text-4xl font-extrabold leading-15 tracking-[-0.06em] text-primary sm:text-5xl lg:text-6xl">
                Tecnología para acercar lo que importa.
              </h1>
              <p className="mt-5 max-w-lg text-base leading-relaxed text-primary/65 sm:text-lg">
                En ISIS Internet conectamos hogares con internet de fibra y televisión, desarrollamos software a la medida y acompañamos a proveedores de internet con soluciones para sus redes.
              </p>
              <a href="/contacto" className="mt-7 inline-flex items-center gap-2 rounded-full bg-blue px-6 py-4 text-sm font-bold text-white transition-transform hover:-translate-y-0.5">
                Hablemos <ArrowRight aria-hidden="true" size={17} />
              </a>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-[#f6f9fc]">
              <img
                src="/technician-install.png"
                alt="Familia disfrutando televisión e internet en casa"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute bottom-4 left-4 rounded-xl bg-white/95 px-4 py-3 text-sm font-bold text-primary shadow-sm sm:bottom-6 sm:left-6">
                Conectamos lo que más importa.
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#f6f9fc] py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="max-w-2xl">
              <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.2em] text-blue">LO QUE HACEMOS</p>
              <h2 className="text-balance text-3xl font-extrabold tracking-[-0.055em] text-primary sm:text-4xl">
                Soluciones para hogares, empresas y proveedores.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-primary/65">
                Adaptamos cada servicio a las necesidades de hogares, empresas de cualquier sector y proveedores que llevan conectividad a sus comunidades.
              </p>
            </div>
            <div className="mt-9 grid gap-5 md:grid-cols-3">
              <article className="rounded-2xl border border-primary/10 bg-white p-6 sm:p-8">
                <div className="mb-5 grid size-12 place-items-center rounded-2xl bg-blue/10 text-blue"><Router aria-hidden="true" size={23} /></div>
                <h3 className="text-xl font-extrabold text-primary">Para hogares</h3>
                <p className="mt-3 text-sm leading-relaxed text-primary/65">Internet de fibra y televisión para estudiar, trabajar y disfrutar en casa, con atención cercana cuando la necesitas.</p>
              </article>
              <article className="rounded-2xl border border-primary/10 bg-white p-6 sm:p-8">
                <div className="mb-5 grid size-12 place-items-center rounded-2xl bg-green/10 text-green"><Code2 aria-hidden="true" size={23} /></div>
                <h3 className="text-xl font-extrabold text-primary">Para empresas</h3>
                <p className="mt-3 text-sm leading-relaxed text-primary/65">Desarrollo de sistemas, plataformas y software a la medida para negocios de cualquier tipo o sector.</p>
              </article>
              <article className="rounded-2xl border border-primary/10 bg-white p-6 sm:p-8">
                <div className="mb-5 grid size-12 place-items-center rounded-2xl bg-green/10 text-green"><Network aria-hidden="true" size={23} /></div>
                <h3 className="text-xl font-extrabold text-primary">Para proveedores de internet</h3>
                <p className="mt-3 text-sm leading-relaxed text-primary/65">Construcción y expansión de redes, asesoría técnica y equipamiento especializado para ISPs.</p>
              </article>
            </div>
          </div>
        </section>

        <section className="bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="max-w-2xl">
              <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.2em] text-red">NUESTRO COMPROMISO</p>
              <h2 className="text-balance text-3xl font-extrabold tracking-[-0.055em] text-primary sm:text-4xl">Una conexión que va más allá de la red.</h2>
            </div>
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {commitments.map(({ icon: Icon, title, description }) => (
                <article key={title} className="rounded-2xl border border-primary/10 p-6">
                  <Icon aria-hidden="true" className="mb-5 text-blue" size={24} />
                  <h3 className="font-extrabold text-primary">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-primary/65">{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="px-5 pb-16 lg:px-8">
          <div className="mx-auto flex max-w-7xl flex-col gap-6 rounded-[2rem] bg-primary px-7 py-10 sm:px-10 sm:py-12 lg:flex-row lg:items-center lg:justify-between lg:px-14">
            <div className="max-w-2xl"><p className="mb-3 text-xs font-extrabold uppercase tracking-[0.2em] text-yellow">CONECTEMOS</p><h2 className="text-balance text-3xl font-extrabold tracking-[-0.055em] text-white sm:text-4xl">¿Cómo podemos ayudarte?</h2><p className="mt-3 text-sm leading-relaxed text-white/70">Conoce nuestras opciones para tu hogar, tu empresa o tu proyecto de conectividad.</p></div>
            <a href="/contacto" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-white px-6 py-4 text-sm font-bold text-primary transition-transform hover:-translate-y-0.5">Contáctanos <ArrowRight aria-hidden="true" size={17} /></a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
