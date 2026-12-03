export default function ContactMeSeccion() {
  return (
    <div className="grid grid-cols-1 gap-5 px-10 py-20 border-t-3">
      <div>
        <h1 className="font-bold lg:text-5xl text-3xl family-unbounded">
          NOSOTROS TE LLAMAMOS
        </h1>
      </div>
      <div>
        <p className="text-xl">
          Dejanos tu número de teléfono o tu correo electrónico y nos pondremos en contacto contigo para brindarte más información sobre nuestros servicios y paquetes. O si lo prefieres, escribenos un mensaje a nuestro <a href="mailto:contact@isisinternet.com" className="text-blue-500 underline">correo electrónico</a> y con gusto te atenderemos.
        </p>
      </div>
      <div>
        <form className="flex items-center justify-between gap-5">
          <input type="text" name="contact" id="contact" className="border-3 w-full px-4 py-3" placeholder="example@example.com ó 937 127 3423" />
          <button className="border-black border-3 bg-blue-500 text-white font-medium cursor-pointer hover:shadow-[-4px_4px_0px_black] hover:-translate-y-1 hover:translate-x-1 transition-all duration-300 w-fit px-4 py-3">
            CONTACTARME
          </button>
        </form>
      </div>
    </div>
  )
}