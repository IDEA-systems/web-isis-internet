import React from "react";

import { 
  NavLink, 
  Outlet 
} from "react-router-dom";

import LOGOTIPO from '@/public/logotipo_0001.png'
import Preloader from "@/components/preloader";

export default function WebLayout() {
  return (
    <main>
      <header className="sticky top-0 z-20 border-b border-primary/10 bg-white/95 backdrop-blur-100">
        <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 lg:px-8">
          <NavLink to="/" className="lg:flex hidden shrink-0 items-center">
            <img src={LOGOTIPO} alt="ISIS Internet + Televisión" className="h-14 w-20 object-contain" />
          </NavLink>
          <nav aria-label="Navegación principal" className="flex items-center gap-3 text-sm text-primary/75 md:gap-8">
            <NavLink className="transition-colors font-semibold hover:text-blue-500" to="/nosotros">Nosotros</NavLink>
            <NavLink className="transition-colors font-semibold hover:text-blue-500" to="/cobertura">Cobertura</NavLink>
            <NavLink className="transition-colors font-semibold hover:text-blue-500" to="/ayuda">Ayuda</NavLink>
            <NavLink className="transition-colors font-semibold hover:text-blue-500" to="/contratar">Contratar</NavLink>
            <NavLink className="transition-colors font-semibold hover:text-blue-500" to="/galeria">Galería</NavLink>
          </nav>
        </div>
      </header>
      <section className="bg-white">
        <React.Suspense fallback={<Preloader/>}>
          <Outlet />
        </React.Suspense>
      </section>
      <footer className="border-t border-primary/10 bg-white">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-4 items-start gap-10 px-5 py-7 lg:px-8">
          <div className="grid grid-cols-1 gap-5 text-xs text-primary/60">
            <p>Desarrollado por IDEA DevCode, Diciembre 2026</p>
            <p>Telefono: +52 1 937 228 6860</p>
            <p>Correo: contacto@isisinternet.com</p>
            <p>Oficinas: Avenida Lázaro Cárdenas del Río, Colonia Centro, Cardenas, Tabasco, Mexico.</p>
            <p>Horarios: De lunes a viernes de 8:00AM a 18:00PM y sábados de 9:00AM a 13:00PM</p>
          </div>
          <div className="grid grid-cols-1 gap-5 text-xs text-primary/60">
            <NavLink to="/nosotros" className="hover:text-blue-500">Nosotros</NavLink>
            <NavLink to="/cobertura" className="hover:text-blue-500">Cobertura</NavLink>
            <NavLink to="/ayuda" className="hover:text-blue-500">Ayuda</NavLink>
            <NavLink to="/contratar" className="hover:text-blue-500">Contratar</NavLink>
            <NavLink to="/galeria" className="hover:text-blue-500">Galería</NavLink>
          </div>
        </div>
      </footer>
    </main>
  )
}