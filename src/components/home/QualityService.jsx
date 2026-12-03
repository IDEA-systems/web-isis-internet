export default function QualityService() {
  return (
    <div>
      <div className="grid grid-cols-1 gap-15 lg:px-15 lg:py-20 px-5 py-10 border-t-4 border-black">
        <div>
          <h1 className="lg:text-5xl text-3xl family-unbounded">
            UN PRODUCTO <span className="text-yellow-500">EXCELENTE</span> 
          </h1>
        </div>
        <div className="grid lg:grid-cols-4 grid-cols-1 gap-10">
          <div className="border-4 shadow-[-10px_10px_0px_black]">
            <div className="grid grid-cols-1 gap-5 py-20 px-10">
              <h1 className="text-2xl font-bold family-unbounded">
                SOPORTE TECNICO
              </h1>
              <p className="text-xl font-regular">
                Nuestro equipo de soporte técnico está disponible para ayudarte en cualquier momento.
              </p>
            </div>
          </div>
          <div className="border-4 shadow-[-10px_10px_0px_black]">
            <div className="grid grid-cols-1 gap-5 py-20 px-10">
              <h1 className="text-2xl font-bold family-unbounded">
                ATENCION DE PRIMERA
              </h1>
              <p className="text-xl font-regular">
                Nos enorgullece ofrecer un servicio de atención al cliente excepcional, asegurando que cada interacción sea positiva y satisfactoria.
              </p>
            </div>
          </div>
          <div className="border-4 shadow-[-10px_10px_0px_black]">
            <div className="grid grid-cols-1 gap-5 py-20 px-10">
              <h1 className="text-2xl font-bold family-unbounded">
                CONFIANZA Y SEGURIDAD
              </h1>
              <p className="text-xl font-regular">
                Nos comprometemos a proteger tu información y garantizar la seguridad de tus datos, brindándote tranquilidad y confianza en nuestro servicio.
              </p>
            </div>
          </div>
          <div className="border-4 shadow-[-10px_10px_0px_black]">
            <div className="grid grid-cols-1 gap-5 py-20 px-10">
              <h1 className="text-2xl font-bold family-unbounded">
                COMPROMISO
              </h1>
              <p className="text-xl font-regular">
                Estamos comprometidos a ofrecer un servicio de calidad y a superar tus expectativas, asegurando que cada experiencia con nosotros sea positiva y satisfactoria.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}