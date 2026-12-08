import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  Code2,
  Construction,
  Headphones,
  Network,
  Router,
  ShieldCheck,
  Sparkles,
  Wifi,
  Wrench,
} from 'lucide-react'

import isis_logo from '../public/isis-internet-logo.png'
import telecom_hero from '../public/telecom-hero.png'

const plans = [
  {
    name: 'Plan Básico',
    speed: '20',
    price: '300.00',
    detail: 'Ideal para hogares con menos de 10 dispositivos.',
    color: 'green',
    features: [
      { label: '1er mes de servicio gratis', included: true },
      { label: '1 cuenta IPTV incluida', included: false },
      { label: '1 prórroga por mes', included: false },
      { label: 'Soporte técnico 100% gratis', included: false },
    ],
  },
  {
    name: 'Plan Profesional',
    speed: '60',
    price: '350.00',
    detail: 'Ideal para estudiantes de nivel básico, primaria, secundaria, etc.',
    color: 'blue',
    features: [
      { label: '1 cuenta IPTV incluida', included: true },
      { label: '1er mes de servicio gratis', included: true },
      { label: '1 prórroga por mes', included: false },
      { label: 'Soporte técnico 100% gratis', included: false },
    ],
  },
  {
    name: 'Plan Premium',
    speed: '80',
    price: '450.00',
    detail: 'Ideal para hogares con más de 10 dispositivos en el hogar.',
    color: 'red',
    features: [
      { label: '2 cuentas IPTV incluidas', included: true },
      { label: '1er mes de servicio gratis', included: true },
      { label: '1 prórroga por mes', included: true },
      { label: 'Soporte técnico 100% gratis', included: false },
    ],
  },
  {
    name: 'Plan Libre',
    speed: '150',
    price: '500.00',
    detail: 'Para profesionales que necesitan una conexión que rinda.',
    color: 'blue',
    features: [
      { label: '3 cuentas IPTV incluidas', included: true },
      { label: '1er mes de servicio gratis', included: true },
      { label: '1 prórroga por mes', included: true },
      { label: 'Soporte técnico 100% gratis', included: true },
    ],
  },
]

const planColorClasses: Record<string, string> = {
  blue: 'text-blue',
  green: 'text-green',
  red: 'text-red',
}

const capabilities = [
  { icon: Code2, title: 'Desarrollo de software', text: 'Sistemas, plataformas y soluciones digitales a la medida para negocios de cualquier giro.' },
  { icon: Construction, title: 'Construcción de red', text: 'Diseño, despliegue y expansión de infraestructura de fibra óptica para ISPs.' },
  { icon: Headphones, title: 'Asesoría especializada', text: 'Acompañamiento técnico y estratégico para empresas y proveedores de internet.' },
  { icon: Router, title: 'Equipamiento ISP', text: 'Routers, OLT, ONT, accesorios y tecnología lista para conectar.' },
]

export function BrandMark() {
  return (
    <a href="/" className="flex shrink-0 items-center">
      <img src={isis_logo} alt="ISIS Internet + Televisión" className="h-14 w-20 object-contain" />
    </a>
  )
}

export function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-primary/10 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 lg:px-8">
        <BrandMark />
        <nav aria-label="Navegación principal" className="flex items-center gap-3 text-sm font-semibold text-primary/75 md:gap-8">
          <a className="hidden transition-colors hover:text-primary md:inline" href="/nosotros">Nosotros</a>
          <a className="transition-colors hover:text-primary" href="/ayuda">Ayuda</a>
          <a className="transition-colors hover:text-primary" href="/contacto">Contacto</a>
        </nav>
        <div className="flex items-center gap-3">
          <a className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-bold text-white transition-transform hover:-translate-y-0.5" href="/contacto">
            Hablemos <ArrowUpRight aria-hidden="true" size={16} />
          </a>
        </div>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden bg-white">
      <div className="mx-auto grid min-h-[620px] max-w-7xl items-center gap-8 px-5 py-14 lg:grid-cols-[0.96fr_1.04fr] lg:px-8 lg:py-16">
        <div className="relative z-10 max-w-xl py-5">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-green/25 bg-green/10 px-3.5 py-2 text-xs font-bold tracking-wide text-green">
            <span className="size-2 rounded-full bg-green" /> CONECTAMOS LO QUE MÁS IMPORTA
          </div>
          <h1 className="text-balance text-[clamp(3.35rem,5.5vw,4.75rem)] font-extrabold leading-[0.98] tracking-[-0.075em] text-primary">
            Tenemos la <span className="relative inline-block">fibra<span className="absolute -bottom-1 left-0 h-2 w-full rounded-full bg-yellow" /></span> para conectarte.
          </h1>
          <p className="mt-7 max-w-[440px] text-lg leading-relaxed text-primary/70">Internet rápido y televisión para tu hogar, desarrollo de software para empresas y soluciones especializadas para proveedores de internet.</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a className="rounded-full bg-blue px-6 py-4 text-sm font-bold text-white shadow-sm transition-transform hover:-translate-y-0.5" href="#internet">Encuentra tu plan <ArrowRight aria-hidden="true" className="ml-2 inline" size={16} /></a>
            <a className="rounded-full px-5 py-4 text-sm font-bold text-primary transition-colors hover:bg-blue/5" href="#empresas">Soluciones para empresas</a>
          </div>
          <div className="mt-11 flex items-center gap-3 text-sm font-medium text-primary/65">
            <span className="flex -space-x-2" aria-hidden="true"><span className="size-8 rounded-full border-2 border-white bg-yellow" /><span className="size-8 rounded-full border-2 border-white bg-green" /><span className="size-8 rounded-full border-2 border-white bg-red" /></span>
            <span>Personas y proveedores, mejor conectados.</span>
          </div>
        </div>
        <div className="relative min-h-[330px] overflow-hidden rounded-[2rem] bg-blue/10 sm:min-h-[440px] lg:min-h-[510px]">
          <img src={telecom_hero} alt="Familia disfrutando televisión e internet en casa" className="absolute inset-0 h-full w-full object-cover object-center" />
          <div className="absolute bottom-5 left-5 flex items-center gap-3 rounded-2xl bg-white/95 px-4 py-3 shadow-lg sm:bottom-7 sm:left-7 sm:px-5 sm:py-4">
            <span className="grid size-11 place-items-center rounded-xl bg-green/10 text-green"><Wifi aria-hidden="true" size={22} /></span>
            <span><span className="block text-sm font-extrabold text-primary">Fibra que sí se siente</span><span className="mt-0.5 block text-xs text-primary/60">Estabilidad para todo tu hogar</span></span>
          </div>
          <span className="absolute right-5 top-5 grid size-12 place-items-center rounded-full bg-yellow text-primary shadow-sm sm:right-7 sm:top-7"><Sparkles aria-hidden="true" size={21} /></span>
        </div>
      </div>
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-5 pb-8 text-xs font-semibold uppercase tracking-[0.18em] text-primary/45 lg:px-8">
        <span className="h-px w-8 bg-blue/35" /> INTERNET <span className="text-yellow">·</span> ENTRETENIMIENTO <span className="text-green">·</span> TECNOLOGÍA
      </div>
    </section>
  )
}

function Plans() {
  return (
    <section id="internet" className="bg-[#f6f9fc] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mb-11 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div className="max-w-xl"><p className="mb-3 text-xs font-extrabold uppercase tracking-[0.2em] text-blue">INTERNET + TELEVISIÓN</p><h2 className="text-balance text-4xl font-extrabold tracking-[-0.055em] text-primary sm:text-5xl">Elige cómo quieres conectarte.</h2></div>
          <p className="max-w-sm text-sm leading-relaxed text-primary/65">Planes pensados para tu ritmo, con velocidad para todos los momentos que compartes.</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {plans.map((plan) => <article key={plan.name} className="plan-card flex flex-col rounded-[1.5rem] border border-primary/10 bg-white p-6 shadow-sm sm:p-8">
            <h3 className={`text-lg font-bold ${planColorClasses[plan.color]}`}>{plan.name}</h3>
            <p className="mt-1 min-h-12 text-sm leading-relaxed text-primary/55">{plan.detail}</p>
            <div className="mt-7 flex items-end gap-2"><span className={`text-6xl font-extrabold leading-none tracking-[-0.075em] ${planColorClasses[plan.color]}`}>{plan.speed}</span><span className="pb-1 text-sm font-bold text-primary/60">Mbps</span></div>
            <div className="my-6 h-px bg-primary/10" />
            <ul className="flex flex-col gap-3 text-sm font-medium text-primary/75">
              {plan.features.map((feature) => (
                <li key={feature.label} className="flex items-start gap-2">
                  <Check aria-hidden="true" className={`mt-0.5 shrink-0 ${feature.included ? planColorClasses[plan.color] : 'text-primary/30'}`} size={16} />
                  <span className={feature.included ? '' : 'text-primary/45 line-through'}>
                    {!feature.included && <span className="sr-only">No incluido: </span>}
                    {feature.label}
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-auto flex flex-col gap-4 pt-8">
              <p><span className="text-3xl font-extrabold tracking-[-0.06em] text-primary">${plan.price}</span><span className="mt-1 block text-xs text-primary/55">MXN · Mensuales</span></p>
              <a href="/contacto" aria-label={`Contratar ${plan.name}`} className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-bold text-white transition-transform hover:-translate-y-0.5">¡Contratar ahora! <ArrowRight aria-hidden="true" size={15} /></a>
            </div>
          </article>)}
        </div>
      </div>
    </section>
  )
}

function ForProviders() {
  return (
    <section id="empresas" className="overflow-hidden bg-blue py-20 text-white sm:py-24">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-20 lg:px-8">
        <div>
          <p className="mb-4 text-xs font-extrabold uppercase tracking-[0.22em] text-yellow">SOLUCIONES PARA EMPRESAS</p>
          <h2 className="text-balance text-4xl font-extrabold leading-[1.05] tracking-[-0.06em] sm:text-5xl">Tecnología para que tu negocio avance.</h2>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-white/75">Desarrollamos software a la medida para empresas de cualquier giro y ofrecemos redes, asesoría y equipamiento especializado para ISPs.</p>
          <a href="/contacto" className="mt-8 inline-flex items-center gap-2 rounded-full bg-yellow px-6 py-4 text-sm font-extrabold text-primary transition-transform hover:-translate-y-0.5">Hablemos de tu proyecto <ArrowRight aria-hidden="true" size={17} /></a>
          <div className="mt-12 flex items-center gap-3 text-sm font-semibold text-white/75"><ShieldCheck aria-hidden="true" className="text-green" size={20} /> Un solo equipo, de principio a operación.</div>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {capabilities.map(({ icon: Icon, title, text }, index) => <article key={title} className="provider-card rounded-2xl border border-white/15 bg-white/[0.07] p-5 transition-colors hover:bg-white/[0.12] sm:p-6">
            <span className={`mb-7 grid size-11 place-items-center rounded-xl ${index === 0 ? 'bg-yellow text-primary' : index === 1 ? 'bg-green text-primary' : index === 2 ? 'bg-white text-blue' : 'bg-red text-white'}`}><Icon aria-hidden="true" size={21} /></span>
            <h3 className="text-lg font-bold">{title}</h3><p className="mt-2 text-sm leading-relaxed text-white/65">{text}</p>
          </article>)}
        </div>
      </div>
    </section>
  )
}

function Benefits() {
  return (
    <section id="nosotros" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
          <div><p className="mb-3 text-xs font-extrabold uppercase tracking-[0.2em] text-red">MÁS QUE INTERNET</p><h2 className="text-balance text-4xl font-extrabold tracking-[-0.055em] text-primary sm:text-5xl">Conexiones hechas para durar.</h2></div>
          <p className="max-w-xl text-base leading-relaxed text-primary/65">Creemos que una buena conexión abre puertas. Por eso combinamos atención cercana, experiencia técnica y tecnología confiable para acompañarte en cada etapa.</p>
        </div>
        <div className="mt-10 grid border-y border-primary/10 sm:grid-cols-3">
          <div className="flex items-center gap-4 py-6 sm:pr-6"><span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-blue/10 text-blue"><Wifi aria-hidden="true" size={22} /></span><span><strong className="block text-sm font-extrabold text-primary">Conexión estable</strong><span className="mt-1 block text-xs text-primary/55">Rendimiento que acompaña.</span></span></div>
          <div className="flex items-center gap-4 border-primary/10 py-6 sm:border-x sm:px-6"><span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-yellow/25 text-primary"><Wrench aria-hidden="true" size={22} /></span><span><strong className="block text-sm font-extrabold text-primary">Soporte cercano</strong><span className="mt-1 block text-xs text-primary/55">Personas listas para ayudarte.</span></span></div>
          <div className="flex items-center gap-4 py-6 sm:pl-6"><span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-green/15 text-green"><Network aria-hidden="true" size={22} /></span><span><strong className="block text-sm font-extrabold text-primary">Tecnología confiable</strong><span className="mt-1 block text-xs text-primary/55">Diseñada para seguir creciendo.</span></span></div>
        </div>
      </div>
    </section>
  )
}

function ServiceGuarantee() {
  return (
    <section aria-labelledby="service-guarantee-title" className="bg-white px-5 pb-16 sm:pb-20 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 rounded-[2rem] bg-primary px-7 py-10 text-white sm:px-10 sm:py-14 lg:flex-row lg:items-center lg:px-14">
        <div className="max-w-2xl">
          <p className="mb-4 flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.2em] text-yellow"><ShieldCheck aria-hidden="true" size={17} />Garantía de servicio</p>
          <h2 id="service-guarantee-title" className="text-balance text-3xl font-extrabold leading-tight tracking-[-0.055em] sm:text-4xl">No tardamos más de 48 horas en resolver una falla.</h2>
        </div>
        <div aria-hidden="true" className="flex shrink-0 items-baseline gap-2 text-yellow lg:pl-8">
          <span className="text-7xl font-extrabold leading-none tracking-[-0.075em] sm:text-8xl">48</span>
          <span className="pb-2 text-sm font-extrabold tracking-[0.16em] sm:text-base">HORAS</span>
        </div>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section id="contacto" className="px-5 pb-12 lg:px-8">
      <div className="mx-auto max-w-7xl rounded-[2rem] bg-[#f6f9fc] px-7 py-10 sm:px-10 sm:py-14 lg:px-14">
        <div className="max-w-2xl"><p className="mb-3 text-xs font-extrabold uppercase tracking-[0.2em] text-blue">EMPECEMOS</p><h2 className="text-balance text-3xl font-extrabold tracking-[-0.055em] text-primary sm:text-4xl">¿Listo para conectar con lo que sigue?</h2><p className="mt-3 text-sm leading-relaxed text-primary/60">Cuéntanos qué necesitas. Nuestro equipo te ayuda a encontrar la solución indicada.</p><a href="/contacto" className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-4 text-sm font-bold text-white transition-transform hover:-translate-y-0.5">Ver datos de contacto <ArrowUpRight aria-hidden="true" size={16} /></a></div>
      </div>
    </section>
  )
}

export function Footer() {
  return <footer className="border-t border-primary/10 bg-white"><div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-7 sm:flex-row sm:items-center sm:justify-between lg:px-8"><BrandMark /><div className="flex gap-5 text-xs font-semibold text-primary/60"><a href="/#internet" className="hover:text-primary">Planes</a><a href="/nosotros" className="hover:text-primary">Nosotros</a><a href="/ayuda" className="hover:text-primary">Ayuda</a><a href="/contacto" className="hover:text-primary">Contacto</a></div></div></footer>
}

export function LandingPage() {
  return <><Header /><main><Hero /><Plans /><ForProviders /><Benefits /><ServiceGuarantee /><Contact /></main><Footer /><a href="#inicio" aria-label="Volver al inicio" className="fixed bottom-5 right-5 z-10 grid size-11 place-items-center rounded-full border border-primary/10 bg-white text-primary shadow-lg transition-transform hover:-translate-y-1"><ArrowDown aria-hidden="true" className="rotate-180" size={18} /></a></>
}
