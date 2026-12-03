import {
    BLUE_BUTTON_CLASS
} from "@/lib/constants";

import { 
    Check 
} from "lucide-react";

export default function PlanSection() {
    return (
        <div>
            <div className="border-t w-full p-5">
                <h1 className="text-4xl font-medium">
                    Tenemos la fibra para conectarte.
                </h1>
            </div>
            <div className="grid grid-cols-4 gap-0 w-full border-t">
                <div className="bg-green-100">
                    <div className="border-b px-4 py-2 bg-green-500">
                        <h1 className="text-white text-xs font-medium">PLAN BASICO</h1>
                    </div>
                    <div className="grid grid-cols-1 border-b gap-2 px-4 py-5">
                        <h1 className="text-3xl font-bold">MXN$300.00</h1>
                        <p className="text-neutral-500">Mensuales</p>
                        <p className="text-neutral-500">
                            Ideal para hogares con menos de 10 dispositivos.
                        </p>
                    </div>
                    <div className="grid grid-cols-1 gap-3 px-4 py-5">
                        <p className="flex items-center justify-start gap-2">
                            <Check height={25} /> 20Mbps de velocidad.
                        </p>
                        <p className="flex items-center justify-start gap-2">
                            <Check height={25} /> 1er mes de servicio gratis.
                        </p>
                        <p className="flex items-center justify-start line-through gap-2">
                            <Check height={25} /> 1 cuenta IPTV incluida.
                        </p>
                        <p className="flex items-center justify-start line-through gap-2">
                            <Check height={25} /> 1 prorroga por mes.
                        </p>
                        <p className="flex items-center justify-start line-through gap-2">
                            <Check height={25} /> Soporte técnico 100% gratis.
                        </p>
                        <button className={BLUE_BUTTON_CLASS}>
                            ¡Contratar ahora!
                        </button>
                    </div>
                </div>
                <div className="border-s">
                    <div className="border-b px-4 py-2">
                        <h1 className="text-blue-500 text-xs font-medium">PLAN PROFESIONAL</h1>
                    </div>
                    <div className="grid grid-cols-1 border-b gap-2 px-4 py-5">
                        <h1 className="text-3xl font-bold">MXN$350.00</h1>
                        <p className="text-neutral-500">Mensuales</p>
                        <p className="text-neutral-500">
                            Ideal para estudiantes de nivel básico, primaria, secundaria, etc.
                        </p>
                    </div>
                    <div className="grid grid-cols-1 gap-3 px-4 py-5">
                        <p className="flex items-center justify-start gap-2">
                            <Check height={25} /> 60Mbps de velocidad.
                        </p>
                        <p className="flex items-center justify-start gap-2">
                            <Check height={25} /> 1 cuenta IPTV incluida.
                        </p>
                        <p className="flex items-center justify-start gap-2">
                            <Check height={25} /> 1er mes de servicio gratis.
                        </p>
                        <p className="flex items-center justify-start line-through gap-2">
                            <Check height={25} /> 1 prorroga por mes.
                        </p>
                        <p className="flex items-center justify-start line-through gap-2">
                            <Check height={25} /> Soporte técnico 100% gratis.
                        </p>
                        <button className={BLUE_BUTTON_CLASS}>
                            ¡Contratar ahora!
                        </button>
                    </div>
                </div>
                <div className="border-s">
                    <div className="border-b px-4 py-2">
                        <h1 className="text-red-500 text-xs font-medium">PLAN PREMIUM</h1>
                    </div>
                    <div className="grid grid-cols-1 border-b gap-2 px-4 py-5">
                        <h1 className="text-3xl font-bold">MXN$450.00</h1>
                        <p className="text-neutral-500">Mensuales</p>
                        <p className="text-neutral-500">
                            Ideal para hogares con más de 10 dispositivos en el hogar.
                        </p>
                    </div>
                    <div className="grid grid-cols-1 gap-3 px-4 py-5">
                        <p className="flex items-center justify-start gap-2">
                            <Check height={25} /> 80Mbps de velocidad.
                        </p>
                        <p className="flex items-center justify-start gap-2">
                            <Check height={25} /> 2 cuenta IPTV incluida.
                        </p>
                        <p className="flex items-center justify-start gap-2">
                            <Check height={25} /> 1er mes de servicio gratis.
                        </p>
                        <p className="flex items-center justify-start gap-2">
                            <Check height={25} /> 1 prorroga por mes.
                        </p>
                        <p className="flex items-center justify-start line-through gap-2">
                            <Check height={25} /> Soporte técnico 100% gratis.
                        </p>
                        <button className={BLUE_BUTTON_CLASS}>
                            ¡Contratar ahora!
                        </button>
                    </div>
                </div>
                <div className="border-s">
                    <div className="border-b px-4 py-2">
                        <h1 className="text-yellow-500 text-xs font-medium">PLAN LIBRE</h1>
                    </div>
                    <div className="grid grid-cols-1 border-b gap-2 px-4 py-5">
                        <h1 className="text-3xl font-bold">MXN$500.00</h1>
                        <p className="text-neutral-500">Mensuales</p>
                        <p className="text-neutral-500">
                            Para profesionales que necesitan una conexión que rinda.
                        </p>
                    </div>
                    <div className="grid grid-cols-1 gap-3 px-4 py-5">
                        <p className="flex items-center justify-start gap-2">
                            <Check height={25} /> 150Mbps de velocidad.
                        </p>
                        <p className="flex items-center justify-start gap-2">
                            <Check height={25} /> 3 cuenta IPTV incluida.
                        </p>
                        <p className="flex items-center justify-start gap-2">
                            <Check height={25} /> 1er mes de servicio gratis.
                        </p>
                        <p className="flex items-center justify-start gap-2">
                            <Check height={25} /> 1 prorroga por mes.
                        </p>
                        <p className="flex items-center justify-start gap-2">
                            <Check height={25} /> Soporte técnico 100% gratis.
                        </p>
                        <button className={BLUE_BUTTON_CLASS}>
                            ¡Contratar ahora!
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}