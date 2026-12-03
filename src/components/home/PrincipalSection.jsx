import technician_install from "@/assets/images/technician_install.png";

export default function PrincipalSecction() {
  return (
    <div className="grid lg:grid-cols-2 grid-cols-1 gap-5">
      <div className="grid grid-cols-1 items-center justify-center gap-0">
        <div className="grid grid-cols-1 gap-5 lg:px-10 lg:py-10 px-5 py-8">
          <h1 className="family-unbounded lg:text-7xl text-4xl font-bold lg:leading-20 leading-10">
            TENEMOS LA <span className="text-green-500">FIBRA</span> PARA <span className="text-yellow-500">CONECTARTE</span>
          </h1>
          <p className="lg:text-xl text-md">
            Todas tus redes sociales favoritas y las nuevas tecnologías del mundo en una sola conexión, contacta ahora con un asesor, instalamos su servicio en menos de 24hrs.
          </p>
          {/* <div className="flex items-center justify-start gap-5">
            <button className="border-4 border-black text-white bg-blue-500 font-medium cursor-pointer hover:shadow-[-4px_4px_0px_black] hover:-translate-y-1 hover:translate-x-1 transition-all duration-300 w-fit px-5 py-3">
              CONTRATAR SERVICIO
            </button>
            <button className="border-4 border-black text-white bg-green-500 font-medium cursor-pointer hover:shadow-[-4px_4px_0px_black] hover:-translate-y-1 hover:translate-x-1 transition-all duration-300 w-fit px-5 py-3">
              RECIBIR ASESORIA
            </button>
          </div> */}
        </div>
      </div>
      <div className="flex items-center justify-center gap-0 border-t-4 border-l-0 lg:border-t-0 lg:border-l-4 border-black">
        <img
          src={technician_install}
          className="w-full object-cover mx-auto"
          alt="ISIS_Internet_Logo"
        />
      </div>
    </div>
  );
}