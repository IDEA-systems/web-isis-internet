import {
  Check,
  X
} from "lucide-react";

export default function PackageSection() {
  return (
    <div className="grid grid-cols-1 gap-5 lg:px-10 lg:py-10 px-5 py-10 border-t-4 border-black">
      <div>
        <h1 className="lg:text-5xl text-3xl family-unbounded">
          PAQUETES RESIDENCIALES
        </h1>
      </div>
      <div className="grid lg:grid-cols-4 grid-cols-1 gap-5">
        <div className="border-4 hover:shadow-[-10px_10px_0px_black] hover:-translate-y-1 hover:translate-x-1 transition-all duration-300">
          <div className="grid grid-cols-1 gap-5 p-5 border-b-4">
            <span className="bg-green-500 w-fit border-4 border-black px-3 py-1 text-black text-xs font-bold">
              BASICO
            </span>
            <div className="space-y-3">
              <h1 className="text-4xl font-bold">
                $300.00
              </h1>
              <h4 className="text-neutral-400 font-medium text-xl">
                Mensuales
              </h4>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-5 p-5">
            <p className="flex items-center justify-start gap-2">
              <Check height={25} className="border-4 bg-green-500 p-1" /> 20Mbps de velocidad.
            </p>
            <p className="flex items-center justify-start gap-2">
              <Check height={25} className="border-4 bg-green-500 p-1" /> 1er mes de servicio gratis.
            </p>
            <p className="flex items-center justify-start line-through gap-2">
              <X height={25} className="border-4 bg-red-500 p-1" /> 1 cuenta IPTV incluida.
            </p>
            <p className="flex items-center justify-start line-through gap-2">
              <X height={25} className="border-4 bg-red-500 p-1" /> 1 prorroga por mes.
            </p>
            <p className="flex items-center justify-start line-through gap-2">
              <X height={25} className="border-4 bg-red-500 p-1" /> Soporte técnico 100% gratis.
            </p>
          </div>
        </div>
        <div className="border-4 hover:shadow-[-10px_10px_0px_black] hover:-translate-y-1 hover:translate-x-1 transition-all duration-300">
          <div className="grid grid-cols-1 gap-5 p-5 border-b-4">
            <span className="bg-blue-500 w-fit border-4 border-black px-3 py-1 text-white text-xs font-bold">
              DOBLE
            </span>
            <div className="space-y-3">
              <h1 className="text-4xl font-bold">
                $350.00
              </h1>
              <h4 className="text-neutral-400 font-medium text-xl">
                Mensuales
              </h4>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-5 p-5">
            <p className="flex items-center justify-start gap-2">
              <Check height={25} className="border-4 bg-green-500 p-1" /> 60Mbps de velocidad.
            </p>
            <p className="flex items-center justify-start gap-2">
              <Check height={25} className="border-4 bg-green-500 p-1" /> 1 cuenta IPTV incluida.
            </p>
            <p className="flex items-center justify-start gap-2">
              <Check height={25} className="border-4 bg-green-500 p-1" /> 1er mes de servicio gratis.
            </p>
            <p className="flex items-center justify-start line-through gap-2">
              <X height={25} className="border-4 bg-red-500 p-1" /> 1 prorroga por mes.
            </p>
            <p className="flex items-center justify-start line-through gap-2">
              <X height={25} className="border-4 bg-red-500 p-1" /> Soporte técnico 100% gratis.
            </p>
          </div>
        </div>
        <div className="border-4 hover:shadow-[-10px_10px_0px_black] hover:-translate-y-1 hover:translate-x-1 transition-all duration-300">
          <div className="grid grid-cols-1 gap-5 p-5 border-b-4">
            <span className="bg-red-500 w-fit border-4 border-black px-3 py-1 text-white text-xs font-bold">
              PREMIUM
            </span>
            <div className="space-y-3">
              <h1 className="text-4xl font-bold">
                $450.00
              </h1>
              <h4 className="text-neutral-400 font-medium text-xl">
                Mensuales
              </h4>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-5 p-5">
            <p className="flex items-center justify-start gap-2">
              <Check height={25} className="border-4 bg-green-500 p-1" /> 80Mbps de velocidad.
            </p>
            <p className="flex items-center justify-start gap-2">
              <Check height={25} className="border-4 bg-green-500 p-1" /> 2 cuenta IPTV incluida.
            </p>
            <p className="flex items-center justify-start gap-2">
              <Check height={25} className="border-4 bg-green-500 p-1" /> 1er mes de servicio gratis.
            </p>
            <p className="flex items-center justify-start gap-2">
              <Check height={25} className="border-4 bg-green-500 p-1" /> 1 prorroga por mes.
            </p>
            <p className="flex items-center justify-start line-through gap-2">
              <Check height={25} className="border-4 bg-red-500 p-1" /> Soporte técnico 100% gratis.
            </p>
          </div>
        </div>
        <div className="border-4 hover:shadow-[-10px_10px_0px_black] hover:-translate-y-1 hover:translate-x-1 transition-all duration-300">
          <div className="grid grid-cols-1 gap-5 p-5 border-b-4">
            <span className="bg-yellow-500 w-fit border-4 border-black px-3 py-1 text-yellow-950 text-xs font-bold">
              LIBRE
            </span>
            <div className="space-y-3">
              <h1 className="text-4xl font-bold">
                $500.00
              </h1>
              <h4 className="text-neutral-400 font-medium text-xl">
                Mensuales
              </h4>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-5 p-5">
            <p className="flex items-center justify-start gap-2">
              <Check height={25} className="border-4 bg-green-500 p-1" /> 150Mbps de velocidad.
            </p>
            <p className="flex items-center justify-start gap-2">
              <Check height={25} className="border-4 bg-green-500 p-1" /> 3 cuenta IPTV incluida.
            </p>
            <p className="flex items-center justify-start gap-2">
              <Check height={25} className="border-4 bg-green-500 p-1" /> 1er mes de servicio gratis.
            </p>
            <p className="flex items-center justify-start gap-2">
              <Check height={25} className="border-4 bg-green-500 p-1" /> 1 prorroga por mes.
            </p>
            <p className="flex items-center justify-start gap-2">
              <Check height={25} className="border-4 bg-green-500 p-1" /> Soporte técnico 100% gratis.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}