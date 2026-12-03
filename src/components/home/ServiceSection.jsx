import { Headset } from "lucide-react";
import { Store } from "lucide-react";
import { Code } from "lucide-react";
import { Globe } from "lucide-react";

export default function ServiceSection() {
  return (
    <div className="grid grid-cols-1 gap-15 lg:px-15 lg:py-20 px-5 py-10 border-t-4 border-black">
      <div className="grid lg:grid-cols-4 grid-cols-1 gap-10">
        <div className="grid grid-cols-1 gap-5">
          <Globe size={50} />
          <div className="grid grid-cols-1 gap-3">
            <h1 className="font-bold lg:text-3xl text-2xl">
              CONECTIVIDAD
            </h1>
            <p className="lg:text-xl text-md">
              Para hogares y empresas, con velocidades de 20Mbps hasta 1Gbps. Desde $300.00MXN al mes.
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-5">
          <Code size={50} />
          <div className="grid grid-cols-1 gap-3">
            <h1 className="font-bold lg:text-3xl text-2xl">
              INNOVACION
            </h1>
            <p className="lg:text-xl text-md">
              Software a la medida para tu empresa o negocio, con alojamiento en la nube desde 300.00MXN al mes.
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-5">
          <Headset size={50} />
          <div className="grid grid-cols-1 gap-3">
            <h1 className="font-bold lg:text-3xl text-2xl">
              ASESORIAS
            </h1>
            <p className="lg:text-xl text-md">
              Asesoría técnica, estratégica y construccion de redes para el desarrollo de tu negocio.
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-5">
          <Store size={50} />
          <div className="grid grid-cols-1 gap-3">
            <h1 className="font-bold lg:text-3xl text-2xl">
              EQUIPAMIENTO
            </h1>
            <p className="lg:text-xl text-md">
              Venta de equipos de cómputo, redes y telecomunicaciones, con garantía y soporte técnico.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}