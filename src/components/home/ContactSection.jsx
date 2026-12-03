import { Map } from "lucide-react";
import { Clock } from "lucide-react";
import { Mail } from "lucide-react";
import { Phone } from "lucide-react";

export default function ContactSection() {
  return (
    <div>
      <div className="grid grid-cols-1 gap-10 lg:px-10 px-5 py-20 border-t-4 border-black">
        <div>
          <h1 className="font-bold lg:text-5xl text-3xl family-unbounded">
            CONTACTO
          </h1>
        </div>
        <div>
          <div className="flex items-center gap-2">
            <Phone size={20}/> <a href="tel:9372286860" className="underline">+52 1 937 228 6860</a>
          </div>
          <br />
          <div className="flex items-center gap-2">
            <Mail size={20}/> <a href="mailto:contact@isisinternet.com" className="underline">contact@isisinternet.com</a>
          </div>
          <br />
          <div className="flex items-center gap-2">
            <Map size={20}/> <a href="https://maps.app.goo.gl/W53zkbbzjLsXpg2M7" target="_blank" className="underline">
              Avenida Lázaro Cárdenas del Río, Colonia Centro, C.P. 86500, Cárdenas, Tabasco, México
            </a>
          </div>
          <br />
          <div className="flex items-center gap-2">
            <Clock size={20}/> 
              <p>De Lunes a Viernes de 9:00 AM a 6:00 PM y Sábados de 9:00 AM a 1:00 PM</p>
          </div>
        </div>
        {/* <div>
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
      </div> */}
      </div>
    </div>
  )
}