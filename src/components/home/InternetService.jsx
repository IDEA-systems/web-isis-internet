import client_internet from "@/assets/images/client_internet.png";

export default function InternetService() {
  return (
    <div>
      <div className="grid lg:grid-cols-2 grid-cols-1 gap-0 border-t-4 border-black">
        <div className="grid grid-cols-1 items-center gap-5 lg:px-10 px-5 lg:py-10 py-10">
          <div className="grid grid-cols-1 gap-5">
            <h1 className="family-unbounded lg:text-5xl text-4xl font-bold lg:leading-20 leading-10">
              INTERNET <span className="text-blue-500">ILIMITADO</span>
            </h1>
            <p className="lg:text-xl text-md">
              Disfruta de una conexión a internet rápida, estable y sin límites, diseñada para que siempre estés conectado y puedas navegar, trabajar, estudiar o disfrutar de tu entretenimiento favorito sin interrupciones ni cortes inesperados. Además, pensamos en tu economía: <strong>no cobramos recargos ni penalizaciones por retrasos en tus pagos</strong>. Con nosotros tienes internet de calidad, libertad para navegar y la tranquilidad de contar con un servicio que se adapta a ti.
            </p>
          </div>
        </div>
        <div className="lg:border-l-4 lg:border-t-0 border-l-0 border-t-4 border-black">
          <img
            src={client_internet}
            className="w-full object-cover mx-auto"
            alt="ISIS_Internet"
          />
        </div>
      </div>
    </div>
  )
}