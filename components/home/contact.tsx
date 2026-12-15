import {
  Clock3,
  Mail,
  MapPin,
  Phone
} from "lucide-react";

import { 
  NavLink 
} from "react-router-dom";

export default function Contact() {
  return (
    <section className="bg-white lg:py-20 py-10 lg:px-0 px-5">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <p className="mb-4 text-xs font-extrabold uppercase tracking-[0.2em] text-green">CONTACTO</p>
          <h1 className="text-balance lg:text-5xl text-3xl font-extrabold leading-[1.02] tracking-[-0.07em] text-primary">
            Conectemos con lo que sigue.
          </h1>
          <p className="mt-5 text-base leading-relaxed text-primary/65 sm:text-lg">
            Cuéntanos que necesitas y adaptaremos un plan que se ajuste a tus necesidades o si lo prefieres ingresa al sección de <NavLink to="/contratar" className="text-blue-500 hover:text-blue-800">contratar</NavLink> para seleccionar directamente el plan de tu interés y realizar la contratación de manera gratuita.
          </p>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
          <section aria-labelledby="contact-details-title" className="rounded-[2rem] bg-[#f6f9fc] p-6 sm:p-9">
            <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.2em] text-blue">SERVICIOS DE INTERNET</p>
            <h2 id="contact-details-title" className="text-3xl font-extrabold tracking-[-0.055em] text-primary sm:text-4xl">
              Información de contacto
            </h2>
            <dl className="mt-7 flex flex-col gap-3">
              <div className="flex items-center gap-4 rounded-2xl bg-white p-4 sm:p-5">
                <Mail aria-hidden="true" className="shrink-0 text-blue" size={20} />
                <div>
                  <dt className="text-xs font-semibold text-primary/55">Correo</dt>
                  <dd className="mt-1 break-words font-bold text-primary">
                    <NavLink className="rounded-sm hover:text-blue focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring" to="mailto:contact@isisinternet.com">
                      contact@isisinternet.com
                    </NavLink>
                  </dd>
                </div>
              </div>

              <div className="flex items-center gap-4 rounded-2xl bg-white p-4 sm:p-5">
                <Phone aria-hidden="true" className="shrink-0 text-green" size={20} />
                <div>
                  <dt className="text-xs font-semibold text-primary/55">Teléfono</dt>
                  <dd className="mt-1 break-words font-bold text-primary">
                    <NavLink className="rounded-sm hover:text-blue focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring" to="tel:+5219372286860">
                      +52 1 937 228 6860
                    </NavLink>
                  </dd>
                </div>
              </div>

              <div className="flex items-center gap-4 rounded-2xl bg-white p-4 sm:p-5">
                <MapPin aria-hidden="true" className="shrink-0 text-red" size={20} />
                <div>
                  <dt className="text-xs font-semibold text-primary/55">Teléfono</dt>
                  <dd className="mt-1 break-words font-bold text-primary">
                    <a className="rounded-sm hover:text-blue focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring" href="https://maps.app.goo.gl/W53zkbbzjLsXpg2M7" target="_blank">
                      Avenida Lázaro Cárdenas, Colonia Centro, Frente a Bodega Aurrera, Cárdenas Tabasco México.
                    </a>
                  </dd>
                </div>
              </div>
            </dl>
          </section>

          <section aria-labelledby="hours-title" className="flex flex-col justify-between gap-8 rounded-[2rem] bg-primary p-6 text-white sm:p-9">
            <div>
              <span className="mb-6 grid size-12 place-items-center rounded-2xl bg-yellow text-primary">
                <Clock3 aria-hidden="true" size={22} />
              </span>
              <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.2em] text-yellow">HORARIO DE ATENCIÓN</p>
              <h2 id="hours-title" className="text-3xl font-extrabold tracking-[-0.055em] sm:text-4xl">Estamos para ayudarte.</h2>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/70">
                Estos son nuestros horarios de atención para consultas, orientación o contrataciones de servicio, te atenderemos con mucho gusto y trataremos de resolver todas tus dudas.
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
          </section>
        </div>
      </div>
      <br />
      <div className="mx-auto max-w-7xl">
        <section className="rounded-3 overflow-hidden">
          <iframe
            className="w-full h-200"
            src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d1612.5803777739206!2d-93.37935793095157!3d17.987340185651284!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85ec21a2beff3fd9%3A0xfa96bfc9f2eb3a63!2sISIS!5e1!3m2!1ses!2smx!4v1797351123178!5m2!1ses!2smx"
            loading="lazy"
          />
        </section>
      </div>
    </section>
  )
}