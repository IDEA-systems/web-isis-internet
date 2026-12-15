import { 
  TriangleAlert 
} from "lucide-react";

export default function Payments() {
  return (
    <section className="bg-white lg:py-20 py-10 lg:px-0 px-5">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-5 rounded-[1.75rem] border border-yellow/50 bg-yellow/10 p-6 sm:p-8 lg:p-10">
          <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-yellow text-primary">
            <TriangleAlert aria-hidden="true" size={24} />
          </span>
          <div className="grid grid-cols-1 gap-5">
            <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.2em] text-primary/55">
              PAGOS Y SEGURIDAD
            </p>
            <h2 className="lg:text-5xl text-3xl font-extrabold tracking-[-0.05em] text-primary">
              Confirma antes de pagar la instalación
            </h2>
            <p className="text-base leading-relaxed text-primary/70">
              Recuerda no entregar pagos a promotores o técnicos sin previo aviso del personal de nuestras oficinas, asegúrate de que el promotor con el que realizas la contratación porte una identificación oficial de ISIS Internet y, de ser necesario, confirma con personal de oficina. Evita entregar datos personales o financieros a cualquier persona.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}