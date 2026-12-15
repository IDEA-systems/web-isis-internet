import { planColorClasses, plans } from "@/lib/constants";
import { ArrowRight, Check } from "lucide-react";
import { 
  NavLink 
} from "react-router-dom";

export default function Plans() {
  return (
    <section id="internet-plans" className="bg-gray-50 lg:py-20 py-10 lg:px-0 px-5">
      <div className="mx-auto max-w-7xl">
        <div className="mb-11 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div className="grid grid-cols-1 gap-2">
            <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.2em] text-blue">
              INTERNET + TELEVISIÓN
            </p>
            <h2 className="text-balance lg:text-5xl text-3xl font-extrabold tracking-[-0.055em] text-primary">
              Elige cómo quieres conectarte.
            </h2>
            <p className="text-md leading-relaxed text-primary/65">
              Planes pensados para tu ritmo, con velocidad para todos los momentos que compartes.
            </p>
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {plans.map((plan) => <article key={plan.name} className="plan-card flex flex-col rounded-[1.5rem] border border-primary/10 bg-white p-6 shadow-sm sm:p-8">
            <h3 className={`text-lg font-bold ${planColorClasses[plan.color]}`}>
              {plan.name}
            </h3>
            <p className="mt-1 min-h-12 text-sm leading-relaxed text-primary/55">
              {plan.detail}
            </p>
            <div className="mt-7 flex items-end gap-2">
              <span className={`text-6xl font-extrabold leading-none tracking-[-0.075em] ${planColorClasses[plan.color]}`}>
                {plan.speed}
              </span>
              <span className="pb-1 text-sm font-bold text-primary/60">
                Mbps
              </span>
            </div>
            <div className="my-6 h-px bg-primary/10" />
            <ul className="flex flex-col gap-3 text-sm font-medium text-primary/75">
              {plan.features.map((feature) => (
                <li key={feature.label} className="flex items-start gap-2">
                  <Check
                    aria-hidden="true"
                    className={`mt-0.5 shrink-0 ${feature.included ? planColorClasses[plan.color] : 'text-primary/30'}`}
                    size={16}
                  />
                  <span className={feature.included ? '' : 'text-primary/45 line-through'}>
                    {!feature.included && <span className="sr-only">No incluido: </span>}
                    {feature.label}
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-auto flex flex-col gap-4 pt-8">
              <p>
                <span className="text-3xl font-extrabold tracking-[-0.06em] text-primary">
                  ${plan.price}
                </span>
                <span className="mt-1 block text-xs text-primary/55">MXN · Mensuales</span>
              </p>
              <NavLink to="/contratar" aria-label={`Contratar ${plan.name}`} className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-bold text-white transition-transform hover:-translate-y-0.5">
                ¡Contratar ahora! <ArrowRight aria-hidden="true" size={15} />
              </NavLink>
            </div>
          </article>
          )}
        </div>
      </div>
    </section>
  )
}