export default function Footer() {
  return (
    <footer className="bg-white flex align-center justify-center border-t-4">
      <div className="lg:w-[80vw] w-[100vw] grid lg:grid-cols-3 grid-cols-1 gap-10 align-start justify-between px-5 lg:px-10 py-8">
        <div className="grid grid-cols-1 gap-5">
          <div className="grid grid-cols-1 gap-5">
            <a href="#" className="font-bold lg:text-4xl text-2xl family-unbounded">
              <span className="text-green-500">I</span><span className="text-blue-500">S</span><span className="text-red-500">I</span><span className="text-yellow-400">S</span> <span className="text-neutral-950">INTERNET</span>
            </a>
            <p className="text-neutral-500 font-normal">
              Conectando a familias y empresas con el mundo digital, brindando servicios de internet y televisión de alta calidad en Cárdenas, Tabasco, México.
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-5">
          <p className="font-normal">
            Desarrollado por IDEA DevCode, Septiembre 2026
          </p>
          <p className="font-normal">
            <a href="https://maps.app.goo.gl/W53zkbbzjLsXpg2M7" target="_blank" rel="noopener noreferrer" className="underline">
              Avenida Lázaro Cárdenas del Río, Colonia Centro, C.P. 86500, Cárdenas Tabasco, México.
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}