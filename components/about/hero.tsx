import IMAGE_HERO from "@/public/imagen_0005.jpg"

export default function Hero() {
  return (
    <section className="bg-white lg:py-20 py-10 lg:px-0 px-5">
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[0.95fr_1.05fr]">
        <div>
          <p className="mb-4 text-xs font-extrabold uppercase tracking-[0.2em] text-green">QUIÉNES SOMOS</p>
          <h1 className="text-[clamp(3.35rem,5.5vw,4.75rem)] leading-[0.98] tracking-[-0.075em] font-extrabold leading-20 tracking-[-0.075em]text-primary">
            Tecnología para acercar lo que importa.
          </h1>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-primary/65 sm:text-lg">
            En ISIS Internet conectamos hogares con internet de fibra óptica y televisión, ofreciendo la mejor conexión al mejor precio. Más de 1,000 clientes nos respaldan, unete a nosotros.
          </p>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-[#f6f9fc]">
          <img
            src={IMAGE_HERO}
            alt="Familia disfrutando televisión e internet en casa"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute bottom-4 left-4 rounded-xl bg-white/95 px-4 py-3 text-sm font-bold text-primary shadow-sm sm:bottom-6 sm:left-6">
            Conectamos lo que más importa.
          </div>
        </div>
      </div>
    </section>
  )
}