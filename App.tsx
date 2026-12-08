import { useEffect } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { Analytics } from '@vercel/analytics/react'
import { LandingPage } from '@/components/landing-page'
import { AboutPage } from '@/components/about-page'
import { ContactPage } from '@/components/contact-page'
import { HelpPage } from '@/components/help-page'

function RouteMetadata() {
  const { pathname } = useLocation()

  useEffect(() => {
    const isAboutPage = pathname === '/nosotros'
    const isContactPage = pathname === '/contacto'
    const isHelpPage = pathname === '/ayuda'

    document.title = isAboutPage
      ? 'Nosotros | ISIS Internet'
      : isContactPage
        ? 'Contacto | ISIS Internet'
        : isHelpPage
          ? 'Ayuda | ISIS Internet'
          : 'Inicio | ISIS Internet'

    const description = isAboutPage
      ? 'Conoce a ISIS Internet: internet para hogares, desarrollo de software para empresas de cualquier giro y soluciones de red especializadas para ISPs.'
      : isContactPage
        ? 'Consulta la información y los horarios de contacto de ISIS Internet.'
        : isHelpPage
          ? 'Consulta los límites de cobertura, costos de televisión y requisitos para contratar servicios de internet y televisión.'
          : 'Internet de fibra y televisión para hogares, desarrollo de software para empresas de cualquier giro y soluciones specializadas para proveedores de internet.'
    document.querySelector('meta[name="description"]')?.setAttribute('content', description)
  }, [pathname])

  return null
}

export default function App() {
  return (
    <BrowserRouter>
      <RouteMetadata />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/nosotros" element={<AboutPage />} />
        <Route path="/contacto" element={<ContactPage />} />
        <Route path="/ayuda" element={<HelpPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      {import.meta.env.PROD && <Analytics />}
    </BrowserRouter>
  )
}
