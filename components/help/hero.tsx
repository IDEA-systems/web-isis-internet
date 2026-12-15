import { 
  Wifi 
} from "lucide-react";

import IMAGE_HERO from '@/public/imagen_0004.png'

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-white lg:py-20 py-10 lg:px-0 px-5">
      <div className="mx-auto grid min-h-[620px] max-w-7xl items-center gap-8 lg:grid-cols-[0.96fr_1.04fr]">
        <div className="relative z-10 max-w-xl py-5">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-green/25 bg-green/10 px-3.5 py-2 text-xs font-bold tracking-wide text-green">
            <span className="size-2 rounded-full bg-green" /> AYUDA Y CONTRATACION
          </div>
          <h1 className="text-balance text-[clamp(3.35rem,5.5vw,4.75rem)] font-extrabold leading-[0.98] tracking-[-0.075em] text-primary">
            Todo lo que necesitas saber para contratar
          </h1>
          <p className="mt-7 max-w-[440px] text-lg leading-relaxed text-primary/70">
            Si necesitas apoyo especializado no dudes en visitar la sección de contacto, en donde obtendrás información personalizada por parte de un asesor.
          </p>
        </div>
        <div className="relative min-h-[330px] overflow-hidden rounded-[2rem] bg-blue/10 sm:min-h-[440px] lg:min-h-[510px]">
          <img
            src={IMAGE_HERO}
            alt="Familia disfrutando televisión e internet en casa"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
          <div className="absolute bottom-5 left-5 flex items-center gap-3 rounded-2xl bg-white/95 px-4 py-3 shadow-lg sm:bottom-7 sm:left-7 sm:px-5 sm:py-4">
            <span className="grid size-11 place-items-center rounded-xl bg-green/10 text-green">
              <Wifi aria-hidden="true" size={22} />
            </span>
            <span>
              <span className="block text-sm font-extrabold text-primary">
                Fibra que sí se siente
              </span>
              <span className="mt-0.5 block text-xs text-primary/60">
                Estabilidad para todo tu hogar
              </span>
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}