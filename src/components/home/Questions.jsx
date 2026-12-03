import React from "react";

const questions = [
    {
        "question": "¿Cuál es el costo de contratación?",
        "response": "El costo de la contratación es de MXN$500.00 siempre y cuando la distancia entre el domicilio y la terminal sea hasta 125 metros, de no ser asi se cobra el exceso de cable y solo se permiten hasta 500 metros."
    },
    {
        "question": "¿En que zonas tienen cobertura?",
        "response": "Tenemos cobertura las colonias de Cárdenas y Huimanguillo: Centro, Bajio, Jacinto López, Fraccionamiento Pomoca, Poblado Mecatepec, Pino Suarez, Zamora, Rio Seco y muchas zonas más, consulta nuestros mapas de cobertura."
    },
]

export default function Questions() {
    return (
        <section>
            <div className="border-t w-full">
                <div className="p-5">
                    <h1 className="text-2xl font-medium">Preguntas frecuentes</h1>
                </div>
                <div className="grid grid-cols-1 items-center justify-start gap-0">
                    {questions.map((item) => (
                        <div className="flex items-end justify-between border-t p-5">
                            <div>
                                <h1 className="text-[20px] font-medium">{item.question}</h1>
                                <p className="text-neutral-500">{item.response}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}